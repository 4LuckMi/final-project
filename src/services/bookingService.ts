import type { ApiResponse, Paging } from "../store/types/api.types";
import type { BookingRequest, BookingResponse } from "../store/types/booking";
import api from "./api";

export async function getBooking(page: Paging): Promise<ApiResponse<BookingResponse[]>> {
    const res = await api.get("/bookings");
    return res.data;
}

export async function updateStatusBooking(id: number, data: BookingRequest): Promise<ApiResponse<BookingResponse>> {
    const res = await api.post(`/bookings/${id}`, data)
    return res.data;
}