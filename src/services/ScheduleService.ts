import type { ApiResponse, Paging } from "../store/types/api.types";
import type { ScheduleResponse } from "../store/types/scheduleType";
import api from "./api";

export async function getSchedule(page:Paging): Promise<ApiResponse<ScheduleResponse[]>> {
    const response = await api.get("/schedules", {
        params: {
            page: page.page,
            size: page.size,
        },
    })
    return response.data;
}

