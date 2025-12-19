import { create } from "zustand";
import type { ApiResponse, Paging } from "./types/api.types";
import type { TransactionResponse } from "./types/Transaction";
import { getTransaction, getTransactionAll } from "../services/transactionService";

type Transactionstate = {
    transactions: TransactionResponse[] | null;
    transactionsAll: TransactionResponse[] | null;
    isLoading: boolean;
    error: string;
    fetchTransaction: (page: Paging, status?: string) => Promise<ApiResponse<TransactionResponse[]>>;
    fetchTransactionAll: () => Promise<ApiResponse<TransactionResponse[]>>;
}

export const useTransactionStore = create<Transactionstate>((set) => ({
    transactions: null,
    transactionsAll: null,
    isLoading: false,
    error: "",
    fetchTransaction: async (page, status) => {
        set({isLoading: true, error: ""})
        try {
            const response = await getTransaction(page, status);
            set({
                transactions: response.data,
                isLoading: false,
                error: ""
            })
            return response;
        } catch (error: any) {
            set({
                isLoading: false,
                error: "Gagal mengambil data",
            })
            throw error;
        }
    },
    fetchTransactionAll: async () => {
        set({isLoading: true, error: ""})
        try {
            const response = await getTransactionAll();
            set({
                transactionsAll: response.data,
                isLoading: false,
                error: ""
            })
            return response;
        } catch (error: any) {
            set({
                isLoading: false,
                error: "Gagal mengambil data",
            })
            throw error;
        }
    },
}))