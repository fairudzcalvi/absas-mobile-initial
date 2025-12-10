// contexts/DataContext.tsx - WITH STUDENT LOGIN
import React, { createContext, useContext, useEffect, useState } from 'react';
import { clearCurrentUser, getCurrentUser, saveCurrentUser } from '../utils/storage';

type DataContextType = {
  students: any[];
  attendance: any;
  grades: any;
  currentUser: any;
  login: (email: string, password: string, userType?: 'teacher' | 'student') => Promise<boolean>;
  logout: () => void;
  refreshData: () => Promise<void>;
};

const DataContext = createContext<DataContextType>({
  students: [],
  attendance: {},
  grades: {},
  currentUser: null,
  login: async () => false,
  logout: () => {},
  refreshData: async () => {},
});

// API Configuration
const API_BASE_URL = 'http://192.168.0.121:3001/api'; // CHANGE THIS TO YOUR COMPUTER'S IP

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [students, setStudents] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any>({});
  const [grades, setGrades] = useState<any>({});
  const [currentUser, setCurrentUser] = useState<any>(null);

  const refreshData = async () => {
    try {
      console.log('Refreshing data...');
      
      // Fetch students
      const studentsResponse = await fetch(`${API_BASE_URL}/students`);
      if (!studentsResponse.ok) throw new Error('Failed to fetch students');
      const studentsData = await studentsResponse.json();
      
      // Transform students data to match app format
      const transformedStudents = studentsData.map((s: any) => ({
        id: s.Student_ID,
        recordId: s.Student_Record_ID,
        lrn: s.LRN_ID,
        firstName: s.Student_First_Name,
        middleName: s.Student_Middle_Name,
        lastName: s.Student_Last_Name,
        fullName: `${s.Student_First_Name} ${s.Student_Last_Name}`,
        grade: s.Student_Grade_Level,
        sex: s.Student_Gender,
        age: s.Student_Age,
        email: s.Student_Email,
        phone: s.Student_Contact,
        address: s.Student_Home_Address,
        guardian: s.Student_Guardian_Name,
        guardianContact: s.Student_Guardian_Contact,
        enrollDate: s.Student_Enrollment_Date,
        password: s.Student_Password,
      }));
      
      setStudents(transformedStudents);
      console.log('Students loaded:', transformedStudents.length);

      // Fetch attendance (all records)
      const attendanceResponse = await fetch(`${API_BASE_URL}/attendance`);
      if (attendanceResponse.ok) {
        const attendanceData = await attendanceResponse.json();
        // Transform to key-value format
        const attendanceMap: any = {};
        attendanceData.forEach((record: any) => {
          const key = `${record.Date}_${record.Student_Record_ID}`;
          attendanceMap[key] = {
            status: record.Status,
            date: record.Date,
            studentId: record.Student_Record_ID,
            remarks: record.Remarks,
          };
        });
        setAttendance(attendanceMap);
      }

      // Fetch grades (all records)
      const gradesResponse = await fetch(`${API_BASE_URL}/grades`);
      if (gradesResponse.ok) {
        const gradesData = await gradesResponse.json();
        // Transform grades data
        const gradesMap: any = {};
        gradesData.forEach((record: any) => {
          const key = `${record.Student_Grade_Level}_${record.subject}`;
          if (!gradesMap[key]) {
            gradesMap[key] = {};
          }
          gradesMap[key][record.Student_Record_ID] = {
            q1: record.q1 || '',
            q2: record.q2 || '',
            q3: record.q3 || '',
            q4: record.q4 || '',
          };
        });
        setGrades(gradesMap);
      }

    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  const login = async (email: string, password: string, userType: 'teacher' | 'student' = 'teacher') => {
    try {
      console.log('Attempting login with:', email, 'as', userType);
      
      const endpoint = userType === 'teacher' ? 'faculty' : 'students';
      const response = await fetch(`${API_BASE_URL}/${endpoint}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        console.error('Login failed:', response.status);
        return false;
      }

      const result = await response.json();
      console.log('Login response:', result);

      if (result.user) {
        const user = {
          ...result.user,
          type: userType
        };
        
        await saveCurrentUser(user);
        setCurrentUser(user);
        await refreshData();
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = async () => {
    await clearCurrentUser();
    setCurrentUser(null);
    setStudents([]);
    setAttendance({});
    setGrades({});
  };

  // Load current user on mount
  useEffect(() => {
    const loadUser = async () => {
      const user = await getCurrentUser();
      if (user) {
        setCurrentUser(user);
        await refreshData();
      }
    };
    loadUser();
  }, []);

  return (
    <DataContext.Provider
      value={{
        students,
        attendance,
        grades,
        currentUser,
        login,
        logout,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);