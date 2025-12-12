import type { ApiResponse, Paging } from "../store/types/api.types";
import type { TalentResponse } from "../store/types/talent";
import { BASE_URL } from "../utils/constans-api";
import api from "./api";

export async function getTalents(page: Paging): Promise<ApiResponse<TalentResponse[]>>{
    const response = await api.get("/talents", {params: page});
    console.log("API RAW RESPONSE:", response.data);
    console.log("API BASE URL:", BASE_URL);
    return response.data;
}