import type { Booking } from "../store/types/booking";

export const initial_Bookings: Booking[] = [
    {
    id: '101',
    talentId: '2',
    clientName: 'PT Teknologi Maju',
    eventName: 'Gathering Tahunan',
    date: '2023-10-15',
    durationHours: 2,
    totalCost: 1500000,
    status: "Confirmed"
  },
  {
    id: '102',
    talentId: '1',
    clientName: 'Wedding Organizer Indo',
    eventName: 'Resepsi Pernikahan',
    date: '2023-09-20',
    durationHours: 3,
    totalCost: 4500000,
    status: "Completed"
  },
  {
    id: '103',
    talentId: '3',
    clientName: 'Wedding Organizer Indo',
    eventName: 'Resepsi Pernikahan',
    date: '2023-09-20',
    durationHours: 3,
    totalCost: 4500000,
    status: "Pending"
  },
  {
    id: '104',
    talentId: '3',
    clientName: 'Wedding Organizer Indo',
    eventName: 'Resepsi Pernikahan',
    date: '2026-09-20',
    durationHours: 3,
    totalCost: 4500000,
    status: "Pending"
  }
]