import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const loginUser = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  return res.data;
};

export const registerUser = async (name, email, password, role = "student") => {
  const res = await API.post("/auth/register", { name, email, password, role });
  return res.data;
};

export default API;