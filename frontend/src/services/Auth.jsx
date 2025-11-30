import axios from "axios";

const API = "http://localhost:3000/api/auth";

// LOGIN API
export const loginUser = async (data) => {
  return await axios.post(`${API}/login`, data);
};

// REGISTER API
export const registerUser = async (data) => {
  return await axios.post(`${API}/register`, data);
};
