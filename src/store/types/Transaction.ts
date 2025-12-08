export interface Transaction {
  id: string;
  bookingId: string;
  amount: number;
  date: string;
  type: 'Payment' | 'Refund';
  status: 'Success' | 'Pending' | 'Failed';
  description: string;
}