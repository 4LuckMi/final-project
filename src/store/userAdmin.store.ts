import { create } from "zustand";
import { createAccountAdmin, deleteAccount, getAllUser, updateAccount } from "../services/accountUserService";
import type { ApiResponse, Paging } from "./types/api.types";
import type { AccountAdminRequest, AllDataUser } from "./types/allUser";
import type { role_admin } from "./types/userAdmin";

type DataUserState= {
    dataUsers: AllDataUser[] | null;
    dataUserReq: AccountAdminRequest | null;
    isLoading: boolean;
    error: string;
    fetchDataUser: (page: Paging) => Promise<ApiResponse<AllDataUser[]>>;
    createHandler: (dataUser: AccountAdminRequest) => Promise<void>;
    updateHandler: (id: number, dataUser: AccountAdminRequest)=> Promise<void>;
    deleteHandler: (id: number) => Promise<void>;
}

export const useDataUserStore = create<DataUserState>((set) => ({

    dataUsers: null,
    dataUserReq: null,
    isLoading: false,
    error: "",
    
    fetchDataUser: async (page) => {
        set({ isLoading: true, error: "" });
        try {
            const response = await getAllUser(page);
            const dataUsersArray = response?.data || [];
            console.log("✅ Data berhasil diambil dari API:", dataUsersArray);
            set({ 
                dataUsers: dataUsersArray,
                isLoading: false,
                error: ""
            });
            return response;
        } catch (error: any) {
            console.error("❌ Gagal Fetch Talent:", error);
            set({ isLoading: false, error: "Gagal mengambil data" });
            throw error;
        }
    },
    createHandler: async (dataUser: AccountAdminRequest) => {
        set({ isLoading: true, error: "" });
        try {
            const res = await createAccountAdmin(dataUser);
            set((state) => ({
                dataUsers: state.dataUsers
                    ? [res.data, ...state.dataUsers]
                    : [res.data],
                isLoading: false,
            }))
        } catch (error) {
            set({
                isLoading: false,
                error: "Create Akun Admin gagal"
            })
            throw error;
        }
    },
    updateHandler: async (id: number, dataUser: AccountAdminRequest) => {
        set({ isLoading: true, error: "" });
        try {
            const res = await updateAccount(id, dataUser);
            set((state) => ({
                dataUsers: state.dataUsers
                    ? state.dataUsers.map((t) =>
                        t.id === id ? res.data : t
                    )
                    : state.dataUsers,
                isLoading: false,
            }))
        } catch (error: any) {
            set({
                isLoading: false,
                error:
                    error?.response?.data?.message ||
                    "Ubah Akun Admin gagal",
            });
            throw error;
        }
    },
    deleteHandler: async (id: number) => {
        set({ isLoading: true, error: "" });
        try {
            await deleteAccount(id);

            set((state) => ({
                dataUsers: state.dataUsers
                    ? state.dataUsers.filter((t) => t.id !== id)
                    : state.dataUsers,
                isLoading: false,
            }));

        } catch (error: any) {
            set({
                isLoading: false,
                error:
                    error?.response?.data?.message ||
                    "Hapus Akun Admin gagal",
            })
            throw error;
        }
    },
}));