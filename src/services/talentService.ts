import type { ApiResponse, Paging } from "../store/types/api.types";
import type { TalentRequest, TalentResponse } from "../store/types/talent";
import api from "./api";

export async function getTalents(page: Paging): Promise<ApiResponse<TalentResponse[]>> {
  const response = await api.get("/talents", {
    params: {
      page: page.page,
      size: page.size,
    },
  });

  console.log("API RAW RESPONSE:", response.data);
  
  return response.data;
}

export async function createTalent(payload:TalentRequest): Promise<ApiResponse<TalentResponse>> {
  const response = await api.post("/talents", payload);
  return response.data;
}

export async function updateTalent(id: number, data: TalentRequest): Promise<ApiResponse<TalentResponse>> {
  const response = await api.patch(`/talents/${id}`, data);
  return response.data;
}

export async function deleteTalent(id: number): Promise<ApiResponse<TalentResponse>> {
  const response = await api.delete(`/talents/${id}`);
  return response.data;
}

export async function updateImageTalent(id: number, file: File): Promise<ApiResponse<TalentResponse>> {
  const formImage = new FormData();
  formImage.append("file", file);

  const response = await api.post(`/talents/${id}/image`, formImage, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}