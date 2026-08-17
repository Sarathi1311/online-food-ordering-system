import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import * as authService from "../services/authService";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("foodhub_user");
    const token = localStorage.getItem("foodhub_token");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (data) => {
    localStorage.setItem("foodhub_token", data.token);
    localStorage.setItem("foodhub_user", JSON.stringify(data));
    setUser(data);
  };

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    persistSession(data);
    return data;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    persistSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("foodhub_token");
    localStorage.removeItem("foodhub_user");
    setUser(null);
    toast.info("Logged out successfully");
  };

  const updateUser = (data) => {
    const merged = { ...user, ...data };
    localStorage.setItem("foodhub_user", JSON.stringify(merged));
    setUser(merged);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
