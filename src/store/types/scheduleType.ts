import type { BookingRequest } from "./booking";

export interface ScheduleResponse {
    talentId: number,
    date: string,
    startTime: string,
    endTime: string,
    status: string,
    bookingRequest: BookingRequest
}