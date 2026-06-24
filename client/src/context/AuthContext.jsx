import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

const login = async (form) => {
  const res = await api.post("/auth/login", form);

  localStorage.setItem("token", res.data.accessToken);
  setUser(res.data.user);

  return res.data;
};

const signup = async (form) => {
  const res = await api.post("/auth/signup", form);
  localStorage.setItem("token", res.data.token);
  setUser(res.data.user);
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);