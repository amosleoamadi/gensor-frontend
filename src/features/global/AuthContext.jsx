import { useEffect, useState } from "react";
import { loginApi, registerApi } from "../api/auth";
import { AuthContext } from "./AuthProvider";
import { getProfileApi } from "../api/project";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("access_token") || null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const response = await getProfileApi(token);
        setUser(response.user); // adjust based on your API response shape
      } catch (err) {
        console.error("Failed to restore profile:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("access_token");
          setToken(null);
          setUser(null);
        }
      }
    };

    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginApi(email, password);
      const accessToken = response.token.access_token;
      const userData = response.token.user;

      localStorage.setItem("access_token", accessToken);
      setToken(accessToken);
      setUser(userData);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Login failed";
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await registerApi(username, email, password);
      console.log(response.data);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Registration failed";
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
