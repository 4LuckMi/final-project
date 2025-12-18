import { create } from "zustand";
import type { Paging, ApiResponse } from "./types/api.types";
import type { BookingRequest, BookingResponse } from "./types/booking";
import { getBooking, updateStatusBooking } from "../services/bookingService";

type BookingState = {
    Bookings: BookingResponse[] | null;
    isLoading: boolean;
    error: string;
    fetchBooking: (page: Paging, status?: string) => Promise<ApiResponse<BookingResponse[]>>;
    updateStatusBooking: (id: number, data: BookingRequest) => Promise<void>;
}

export const useBookingStore = create<BookingState>((set) => ({
    Bookings: null,
    isLoading: false,
    error: "",
    fetchBooking: async (page, status) => {
        set({ isLoading: true, error: "" });
        try {
            const response = await getBooking(page, status);
            set({
                Bookings: response.data,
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
    updateStatusBooking: async(id: number, data: BookingRequest) => {
        set({ isLoading: true, error: "" });
        try {
            const response = await updateStatusBooking(id, data);
            set((state) => ({
                Bookings: state.Bookings
                    ? state.Bookings.map((b) =>
                        b.id === id ? response.data : b
                    )
                    : state.Bookings,
                isLoading: false,
                error: "",
            }));
        } catch (error) {
            set({
                isLoading: false,
                error: "Gagal Update Status Booking",
            });
            throw error;
        }
    },
}))