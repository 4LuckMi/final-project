import { create } from "zustand";
import { getScheduleByTalentId, createSchedule } from "../services/ScheduleService";
import type { ScheduleResponse, ScheduleRequest } from "./types/scheduleType";
import type { Paging } from "./types/api.types";

interface ScheduleStore {
    schedules: ScheduleResponse[] | null;
    loading: boolean;
    error: string | null;

    fetchSchedules: (id: number, page: Paging) => Promise<void>;
    addSchedule: (data: ScheduleRequest) => Promise<void>;
}

export const useScheduleStore = create<ScheduleStore>((set) => ({
    schedules: [],
    loading: false,
    error: null,

    fetchSchedules: async (id, page) => {
        set({ loading: true, error: null });
        try {
            const response = await getScheduleByTalentId(id, page);
            set({ 
                schedules: response.data, 
                loading: false 
            });
        } catch (err: any) {
            set({ 
                error: err.response?.data?.errors || "Gagal mengambil jadwal", 
                loading: false 
            });
        }
    },

    addSchedule: async (data) => {
        set({ loading: true, error: null });
        try {
            await createSchedule(data);            
            set({ loading: false });
        } catch (err: any) {
            set({ 
                error: err.response?.data?.errors || "Gagal membuat jadwal", 
                loading: false 
            });
            throw err;
        }
    },
}));