// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3002", // your backend
  withCredentials: true,            // allow cookies
});

// Signup
export const signupUser = (data) => API.post("/auth/signup", data);

// Login
export const loginUser = (data) => API.post("/auth/login", data);

// Verify (for protected routes)
export const verifyUser = () => API.get("/auth/verify");

export default API;
