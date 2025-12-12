import { create } from "zustand";
import type { TalentResponse } from "./types/talent";
import type { Paging } from "./types/api.types";
import { getTalents } from "../services/talentService";

type TalentState = {
    talents: TalentResponse[] | null;
    isLoading: boolean;
    error: string;
    fetchTalent: (page: Paging) => Promise<void>;
}

export const useTalentStore = create<TalentState>((set) => ({

    talents: null,
    isLoading: false,
    error: "",
    
    fetchTalent: async (page) => {
        set({ isLoading: true, error: "" });
        try {
            const response = await getTalents(page);
            const talentsArray = response?.data || [];
            console.log("✅ Data berhasil diambil dari API:", talentsArray);
            set({ 
                talents: talentsArray,
                isLoading: false,
                error: ""
            });
        } catch (error: any) {
            console.error("❌ Gagal Fetch Talent:", error);
            set({ isLoading: false, error: "Gagal mengambil data" });
        }
    }
}));
