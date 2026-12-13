import { createContext, useContext, useEffect, useState } from "react";
import { getUsers, login, logout, register } from "../api/api.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "photoSharingUser";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        await getUsers();
      } catch {
        setUser(null);
        sessionStorage.removeItem(STORAGE_KEY);
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, []);

  async function handleLogin(credentials) {
    const loggedUser = await login(credentials);
    setUser(loggedUser);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
  }

  async function handleLogout() {
    await logout();
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  async function handleRegister(body) {
    return register(body);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login: handleLogin,
        logout: handleLogout,
        register: handleRegister,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
