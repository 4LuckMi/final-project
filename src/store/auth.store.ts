import type { LoginPayload, LoginRequest } from "./types/userAdmin"
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { login } from "../services/authService";

type AuthState = {
    user: LoginPayload | null;
    isLogin: boolean;
    isLoading: boolean;
    error: string;
    login: (user: LoginRequest) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLogin: false,
            isLoading: false,
            error: "",
            login: async (users: LoginRequest) => {
                set({ isLoading: true});
                try {
                    const response = await login(users);
                    if(response.status === 202 && response.data) {
                        if(response.data.role === "ROLE_SUPERADMIN" || response.data.role === "ROLE_ADMIN") {
                            console.log("Login Success", response.data.token);
                            set({ user: response.data, isLogin: true, isLoading: false})
                        }
                    } else {
                        throw new Error("Login Failed");
                    }
                } catch (error: any) {
                    const errorMessage = error.response?.data?.message || "Login Failed";
                    set({ isLoading: false, isLogin: false, user: null, error: errorMessage });             
                    throw error;       
                }
            },
            logout: () => {
                set({ user: null, isLogin: false, isLoading: false})
            }
        }),
        {
            name: "auth-storage",
            storage: createJSONStorage(() => localStorage)
        }
    )
)

export const useIsHydrated = () => {
    const isHydrated =useAuthStore((state) => state.isLogin);
    return isHydrated;
}
    