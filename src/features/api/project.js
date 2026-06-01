import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BASEURL;

export const getProfileApi = async (token) => {
  const response = await axios.get(`${API_BASE_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
