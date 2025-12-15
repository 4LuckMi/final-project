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
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLogin: false,
            isLoading: false,
            error: "",

            login: async (users: LoginRequest) => {
                set({ isLoading: true, error: "" });

                try {
                    const response = await login(users);

                    const isSuccess =
                        (response.status === 200 || response.status === 202) &&
                        response.data;

                    if (isSuccess) {
                        const role = response.data.role;

                        if (role === "ROLE_SUPERADMIN" || role === "ROLE_ADMIN") {
                            console.log("Login Success", response.data.token);

                            set({
                                user: response.data,
                                isLogin: true,
                                isLoading: false,
                                error: "",
                            });

                            return;
                        }
                    }

                    throw new Error("Unauthorized");
                } catch (error: any) {
                    const message =
                        error?.response?.data?.message ||
                        error?.message ||
                        "Login Failed";

                    set({
                        isLoading: false,
                        error: message,
                    });

                    throw error;
                }
            },

            logout: () => {
                set({
                    user: null,
                    isLogin: false,
                    isLoading: false,
                    error: "",
                });
                localStorage.removeItem("auth-storage");
            },
        }),
        {
            name: "auth-storage",
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                if(!state)return;
                const token = state.user?.token;
                if(!token){
                    state.logout?.();
                    console.log("No token found")
                }
            }
        }
    )
);

export const useIsHydrated = () => useAuthStore.persist.hasHydrated();