import type { ApiResponse } from "../store/types/api.types";
import type { TransactionResponse } from "../store/types/Transaction";
import api from "./api";

export async function getTransaction(page: any , status?: string): Promise<ApiResponse<TransactionResponse[]>> {
    const response = await api.get("/transactions", {
        params: {
            page: page.page,
            size: page.size,
            status: status,
        },
    });
    return response.data;
}