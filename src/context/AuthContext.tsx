import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type RoleAdmin = "ROLE_SUPERADMIN" | "ROLE_ADMIN";

export interface AuthUser {
    id: number;
    username: string;
    name: string;
    role: RoleAdmin;
    token: string;
}

export interface LoginRequest {
    usernameOrEmail: string;
    password: string;
}

// ─── Hardcoded Admin Accounts ─────────────────────────────────────────────────

const ADMIN_ACCOUNTS: (LoginRequest & AuthUser)[] = [
    {
        id: 1,
        usernameOrEmail: "superadmin",
        username: "superadmin",
        name: "Super Admin",
        password: "admin123",
        role: "ROLE_SUPERADMIN",
        token: "mock-token-superadmin-001",
    },
    {
        id: 2,
        usernameOrEmail: "admin",
        username: "admin",
        name: "Admin",
        password: "admin123",
        role: "ROLE_ADMIN",
        token: "mock-token-admin-002",
    },
];

const STORAGE_KEY = "auth_user";

// ─── Context Types ────────────────────────────────────────────────────────────

interface AuthContextType {
    user: AuthUser | null;
    isLogin: boolean;
    isLoading: boolean;
    error: string;
    login: (data: LoginRequest) => Promise<void>;
    logout: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // Hydrate dari localStorage saat mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed: AuthUser = JSON.parse(stored);
                // Validasi token masih valid (hardcoded: selalu valid jika ada)
                const valid = ADMIN_ACCOUNTS.find(
                    (a) => a.token === parsed.token && a.username === parsed.username
                );
                if (valid) {
                    setUser(parsed);
                } else {
                    localStorage.removeItem(STORAGE_KEY);
                }
            }
        } catch {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, []);

    const login = async (data: LoginRequest): Promise<void> => {
        setIsLoading(true);
        setError("");

        // Simulasi delay network kecil agar UX terasa natural
        await new Promise((res) => setTimeout(res, 500));

        const found = ADMIN_ACCOUNTS.find(
            (a) =>
                (a.username === data.usernameOrEmail ||
                    a.usernameOrEmail === data.usernameOrEmail) &&
                a.password === data.password
        );

        if (!found) {
            setIsLoading(false);
            setError("Username atau password salah.");
            throw new Error("Unauthorized");
        }

        const authUser: AuthUser = {
            id: found.id,
            username: found.username,
            name: found.name,
            role: found.role,
            token: found.token,
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
        setUser(authUser);
        setIsLoading(false);
        setError("");
    };

    const logout = () => {
        setUser(null);
        setError("");
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLogin: !!user,
                isLoading,
                error,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextType {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside <AuthProvider>");
    }
    return ctx;
}
