import type { User } from "../store/types/userAdmin";
import { type ReactNode, useState, useContext, createContext } from "react";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // LOGIN SIMULASI (bisa sambung ke API nanti)
  const login = async (username: string, password: string) => {
    if (username === "admin" && password === "123") {
      setUser({
        name: "Admin Utama",
        username: "admin",
        role: "super_admin",
      });
    } else {
      throw new Error("Username atau password salah");
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam <AuthProvider>");
  return ctx;
}