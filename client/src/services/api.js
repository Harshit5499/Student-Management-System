import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || ""}/api`
});

// Student APIs
export const getStudents = async () => {
  const response = await API.get("/students");
  return response.data;
};

export const addStudent = async (studentData) => {
  const response = await API.post("/students", studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await API.put(`/students/${id}`, studentData);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await API.delete(`/students/${id}`);
  return response.data;
};

// Attendance APIs
export const getAttendance = async (filters = {}) => {
  const response = await API.get("/attendance", { params: filters });
  return response.data;
};

export const addAttendance = async (data) => {
  const response = await API.post("/attendance", data);
  return response.data;
};

export const updateAttendance = async (id, data) => {
  const response = await API.put(`/attendance/${id}`, data);
  return response.data;
};

export const deleteAttendance = async (id) => {
  const response = await API.delete(`/attendance/${id}`);
  return response.data;
};

// Results APIs
export const getResults = async (filters = {}) => {
  const response = await API.get("/results", { params: filters });
  return response.data;
};

export const addResult = async (data) => {
  const response = await API.post("/results", data);
  return response.data;
};

export const updateResult = async (id, data) => {
  const response = await API.put(`/results/${id}`, data);
  return response.data;
};

export const deleteResult = async (id) => {
  const response = await API.delete(`/results/${id}`);
  return response.data;
};


// Course Management APIs

export const getCourses = async () => {
  const response = await API.get("/courses");
  return response.data;
};

export const addCourse = async (courseData) => {
  const response = await API.post("/courses", courseData);
  return response.data;
};

export const updateCourse = async (id, courseData) => {
  const response = await API.put(`/courses/${id}`, courseData);
  return response.data;
};

export const deleteCourse = async (id) => {
  const response = await API.delete(`/courses/${id}`);
  return response.data;
};


// Settings Management APIs

export const getSettings = async () => {
  const response = await API.get("/settings");
  return response.data;
};

export const updateSettings = async (settingsData) => {
  const response = await API.put("/settings", settingsData);
  return response.data;
};

export default API;