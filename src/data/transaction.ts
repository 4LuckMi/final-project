import type { Transaction } from "../store/types/Transaction";

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TX-001',
    bookingId: '101',
    amount: 1500000,
    date: '2023-10-10',
    type: 'Payment',
    status: 'Success',
    description: 'Down Payment Gathering Tahunan'
  },
  {
    id: 'TX-002',
    bookingId: '102',
    amount: 4500000,
    date: '2023-09-18',
    type: 'Payment',
    status: 'Success',
    description: 'Full Payment Resepsi Pernikahan'
  },
  {
    id: 'TX-003',
    bookingId: '103',
    amount: 500000,
    date: '2023-09-25',
    type: 'Refund',
    status: 'Pending',
    description: 'Refund kelebihan bayar'
  }
];