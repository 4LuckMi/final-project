import { number } from "framer-motion";
import { Talents } from "../../data/talent";

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled';
  
export interface Booking {
  id: string;
  talentId: string;
  clientName: string;
  eventName: string;
  date: string;
  durationHours: number;
  totalCost: number;
  status: BookingStatus;
}

export interface BookingRequest {
  status: "ACCEPTED" | "REJECTED";
}

export interface BookingResponse {
  id: number;
  userId: number;
  clientName: string;
  talentId: number;
  talentName: string;
  scheduleId: number | null;
  purpose: string,
  orderDate: string,
  location: string,
  totalPrice: number,
  status: string
}