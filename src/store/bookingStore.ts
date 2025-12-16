import { create } from "zustand";
import type { Paging, ApiResponse } from "./types/api.types";
import type { BookingResponse } from "./types/booking";
import { getBooking } from "../services/bookingService";

type BookingState = {
    bookings: BookingResponse[] | null;
    isLoading: boolean;
    error: string;
    fetchBooking: (page: Paging) => Promise<ApiResponse<BookingResponse[]>>;
}

export const useTalentStore = create<BookingState>((set) => ({
    bookings: null,
    isLoading: false,
    error: "",
    fetchBooking: async (page) => {
        set({ isLoading: true, error: "" });
        try {
            const response = await getBooking(page);
            set({
                bookings: response.data,
                isLoading: false,
                error: "",
            });
            return response;

        } catch(error: any) {
            set({
                isLoading: false,
                error: "Gagal mengambil data",
            });
            throw error;
        }
    },
}))