
export interface ScheduleRequest {
    talentId: number,
    date: string,
    startTime: string,
    endTime: string,
    status: string,
}

export interface ScheduleResponse {
    id: number,
    talentId: number,
    talentName: string,
    date: string,
    startTime: string,
    endTime: string,
    scheduleStatus: string
}