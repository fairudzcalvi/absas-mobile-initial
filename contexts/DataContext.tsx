// contexts/DataContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { getCurrentUser, saveCurrentUser } from '../utils/storage';

type DataContextType = {
  students: any[];
  attendance: any;
  grades: any;
  currentUser: any;
  login: (username: string, password: string) => Promise<boolean>;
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

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [students, setStudents] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any>({});
  const [grades, setGrades] = useState<any>({});
  const [currentUser, setCurrentUser] = useState<any>(null);

  const refreshData = async () => {
    try {
      if (currentUser) {
        const [studentsData, attendanceData, gradesData] = await Promise.all([
          api.getStudents(),
          api.getAttendance(currentUser.id),
          api.getGrades(currentUser.id),
        ]);
        
        setStudents(studentsData);
        setAttendance(attendanceData);
        setGrades(gradesData);
      }
    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  const login = async (username: string, password: string) => {
    try {
      const user = await api.loginFaculty({ username, password });
      if (user) {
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
    await saveCurrentUser(null);
    setCurrentUser(null);
    setStudents([]);
    setAttendance({});
    setGrades({});
  };

  // Load current user on initial render
  useEffect(() => {
    const loadUser = async () => {
      const user = await getCurrentUser();
      if (user) {
        setCurrentUser(user);
      }
    };
    loadUser();
  }, []);

  // Refresh data when current user changes
  useEffect(() => {
    if (currentUser) {
      refreshData();
    }
  }, [currentUser]);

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