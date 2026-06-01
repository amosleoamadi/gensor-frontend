import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BASEURL;

export const loginApi = async (email, password) => {
  const response = await axios.post(`${API_BASE_URL}/login`, {
    email,
    password,
  });
  return response.data;
};

export const registerApi = async (username, email, password) => {
  const response = await axios.post(`${API_BASE_URL}/register`, {
    username,
    email,
    password,
  });
  return response.data;
};
