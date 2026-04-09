import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const updateProgress = async (payload) => {
  const res = await API.post("/progress/update", payload);
  return res.data;
};

export const getMyProgress = async () => {
  const res = await API.get("/progress/my-progress");
  return res.data;
};

export const getAllProgress = async () => {
  const res = await API.get("/progress/all");
  return res.data;
};

export const getStudentProgress = async (studentId) => {
  const res = await API.get(`/progress/student/${studentId}`);
  return res.data;
};

export default API;