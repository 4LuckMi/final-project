import { create } from "zustand";
import { getAllUser } from "../services/accountUserService";
import type { Paging } from "./types/api.types";
import type { AllDataUser } from "./types/allUser";

type DataUserState= {
    dataUsers: AllDataUser[] | null;
    isLoading: boolean;
    error: string;
    fetchDataUser: (page: Paging) => Promise<void>;
}

export const useDataUserStore = create<DataUserState>((set) => ({

    dataUsers: null,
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
        } catch (error: any) {
            console.error("❌ Gagal Fetch Talent:", error);
            set({ isLoading: false, error: "Gagal mengambil data" });
        }
    }
}));