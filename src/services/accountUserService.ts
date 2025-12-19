import type { AccountAdminRequest, AllDataUser } from "../store/types/allUser";
import type { ApiResponse, Paging } from "../store/types/api.types";
import api from "./api";

export async function getAllUser(page: Paging, role: string ): Promise<ApiResponse<AllDataUser[]>> {
    const response = await api.get("/users", {
        params: {
            page: page.page,
            size: page.size,
            role: role
        }, 
    });

    console.log("API RAW RESPONSE:", response.data);
    return response.data;
}

export async function createAccountAdmin(payload: AccountAdminRequest): Promise<ApiResponse<AllDataUser>> {
    const response = await api.post("/users", payload)
    return response.data;
}

export async function updateAccount(id: number, data: AccountAdminRequest): Promise<ApiResponse<AllDataUser>> {
    const response = await api.patch(`/users/${id}`, data)
    return response.data;
}

export async function deleteAccount(id: number): Promise<ApiResponse<AllDataUser>> {
    const response = await api.delete(`/users/${id}`)
    return response.data;
}