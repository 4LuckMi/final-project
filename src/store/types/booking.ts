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