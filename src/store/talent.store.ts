import { create } from "zustand";
import type { TalentRequest, TalentResponse } from "./types/talent";
import type { ApiResponse, Paging } from "./types/api.types";
import { createTalent, deleteTalent, getTalents, updateImageTalent, updateTalent } from "../services/talentService";

type TalentState = {
    talents: TalentResponse[] | null;
    talentReq: TalentRequest | null;
    isLoading: boolean;
    error: string;
    fetchTalent: (page: Paging, genre?: string, category?: string, name?: string) => Promise<ApiResponse<TalentResponse[]>>;
    createHandler: (talent: TalentRequest) => Promise<void>;
    updateHandler: (id: number, talent: TalentRequest) => Promise<void>;
    deleteHandler: (id: number) => Promise<void>;
    updateImageHandler: (id: number, file: File) => Promise<void>;
}

export const useTalentStore = create<TalentState>((set) => ({

    talents: null,
    talentReq: null,
    isLoading: false,
    error: "",
    
    fetchTalent: async (page, genre, category, name) => {
      set({ isLoading: true, error: "" });

      try {
        const response = await getTalents(page, genre, category, name);

        set({
          talents: response.data,
          isLoading: false,
          error: "",
        });

        return response;
      } catch (error: any) {
        console.error("❌ Gagal Fetch Talent:", error);

        set({
          isLoading: false,
          error: "Gagal mengambil data",
        });

        throw error;
      }
    },
    createHandler: async (talent: TalentRequest) => {
      set({ isLoading: true, error: "" });
      try {
        const res = await createTalent(talent);

        set((state) => ({
          talents: state.talents
            ? [res.data, ...state.talents]
            : [res.data],
          isLoading: false,
        }));
      } catch (err: any) {
        set({
          isLoading: false,
          error:
            err?.response?.data?.message ||
            "Create talent gagal",
        });
        throw err;
      }
    },
    updateHandler: async (id: number, talent: TalentRequest) => {
      set({ isLoading: true, error: "" });
      try {
        const res = await updateTalent(id, talent);
        set((state) => ({
          talents: state.talents
            ? state.talents.map((t) =>
                t.id === id ? res.data : t
              )
            : state.talents,
          isLoading: false,
        }));
      } catch (err: any) {
        set({
          isLoading: false,
          error:
            err?.response?.data?.message ||
            "Update talent gagal",
        });
        throw err;
      }
  },
  deleteHandler: async (id: number) => {
    set({ isLoading: true, error: "" });
    try {
      await deleteTalent(id);

      set((state) => ({
        talents: state.talents
          ? state.talents.filter((t) => t.id !== id)
          : state.talents,
        isLoading: false,
      }));
    } catch (err: any) {
      set({
        isLoading: false,
        error:
          err?.response?.data?.message ||
          "Delete talent gagal",
      });
      throw err;
    }
  },
  updateImageHandler: async (id: number, file: File) => {
    set({ isLoading: true, error: "" });
    try {
      const res = await updateImageTalent(id, file);
      set((state) => ({
        talents: state.talents
          ? state.talents.map((t) =>
              t.id === id ? res.data : t
            )
          : state.talents,
        isLoading: false,
      }));
    } catch (err: any) {
      set({ isLoading: false, error: err?.response?.data?.message || "Update image talent gagal" });
      throw err;
    }
  }
}));
