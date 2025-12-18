export interface Transaction {
  id: string;
  bookingId: string;
  amount: number;
  date: string;
  type: 'Payment' | 'Refund';
  status: 'Success' | 'Pending' | 'Failed';
  description: string;
}

export interface TransactionResponse {
  id: number;
  bookingId: number;
  midtransOrderId: string;
  midtransTransactionId: string;
  paymentType: string | null;
  transactionStatus: string;
  grossAmount: number;
  vaNumber: string | null;
  bank: string | null;
  redirectUrl: string
  pdfUrl: string | null;
  createdAt: string;
}

