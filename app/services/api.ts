// app/services/api.ts
import { Platform } from 'react-native';

// Use localhost for Android emulator, 10.0.2.2 for iOS simulator, or your machine's IP for physical devices
const API_BASE_URL = Platform.OS === 'android' 
  ? 'http://10.0.2.2:3001/api' 
  : 'http://localhost:3001/api';

export const api = {
  // Students
  getStudents: async () => {
    const response = await fetch(`${API_BASE_URL}/students`);
    return response.json();
  },
  
  getStudent: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/students/${id}`);
    return response.json();
  },
  
  createStudent: async (studentData: any) => {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    return response.json();
  },
  
  updateStudent: async (id: string, studentData: any) => {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });
    return response.json();
  },
  
  deleteStudent: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
  
  // Faculty
  getFaculty: async () => {
    const response = await fetch(`${API_BASE_URL}/faculty`);
    return response.json();
  },
  
  loginFaculty: async (credentials: { username: string; password: string }) => {
    const response = await fetch(`${API_BASE_URL}/faculty/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },
  
  // Attendance
  getAttendance: async (studentId?: string, date?: string) => {
    let url = `${API_BASE_URL}/attendance`;
    if (studentId) {
      url += `/student/${studentId}`;
    } else if (date) {
      url += `/date/${date}`;
    }
    const response = await fetch(url);
    return response.json();
  },
  
  markAttendance: async (attendanceData: any) => {
    const response = await fetch(`${API_BASE_URL}/attendance`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(attendanceData),
    });
    return response.json();
  },
  
  // Grades
  getGrades: async (studentId?: string) => {
    const url = studentId 
      ? `${API_BASE_URL}/grades/student/${studentId}`
      : `${API_BASE_URL}/grades`;
    const response = await fetch(url);
    return response.json();
  },
  
  updateGrade: async (id: string, gradeData: any) => {
    const response = await fetch(`${API_BASE_URL}/grades/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(gradeData),
    });
    return response.json();
  },
};