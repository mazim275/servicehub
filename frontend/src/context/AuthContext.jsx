import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("servicehubUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (userData, token) => {
    // clear provider session
    localStorage.removeItem("servicehubProvider");
    localStorage.removeItem("servicehubProviderToken");

    setUser(userData);
    localStorage.setItem("servicehubUser", JSON.stringify(userData));
    localStorage.setItem("servicehubToken", token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("servicehubUser");
    localStorage.removeItem("servicehubToken");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
