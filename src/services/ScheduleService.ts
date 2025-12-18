import type { ApiResponse } from "../store/types/api.types";
import type { ScheduleRequest, ScheduleResponse } from "../store/types/scheduleType";
import api from "./api";

export async function createSchedule(data: ScheduleRequest): Promise<ApiResponse<ScheduleResponse[]>> {
    const response = await api.post("/schedule", data);
    return response.data;
}

export async function getScheduleByTalentId(id: number, page: any): Promise<ApiResponse<ScheduleResponse[]>> {
    const response = await api.get(`/schedule/talent/${id}`, {
        params: {
            page: page.page,
            size: page.size,
        }
    })
    return response.data;
}


