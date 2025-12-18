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