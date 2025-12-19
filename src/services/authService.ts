import type { ApiResponse } from "../store/types/api.types";
import type { LoginPayload, LoginRequest } from "../store/types/userAdmin";
import api from "./api";

export async function login(payload: LoginRequest): Promise<ApiResponse<LoginPayload>>{
    const response = await api.post("/auth/login", payload)
    return response.data;
}
