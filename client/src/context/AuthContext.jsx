// Stores the current account and exposes login, register, and logout actions.
// ProtectedRoute and navigation components consume this context.

import React, { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("pulsedesk_user");
    return saved ? JSON.parse(saved) : null;
  });

  async function login(input) {
    const { data } = await api.post("/auth/login", input);
    saveSession(data.data);
  }

  async function register(input) {
    const { data } = await api.post("/auth/register", input);
    saveSession(data.data);
  }

  function saveSession(result) {
    localStorage.setItem("pulsedesk_token", result.token);
    localStorage.setItem("pulsedesk_user", JSON.stringify(result.user));
    setUser(result.user);
  }

  function logout() {
    localStorage.removeItem("pulsedesk_token");
    localStorage.removeItem("pulsedesk_user");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
