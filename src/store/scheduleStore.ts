

// type ScheduleState = {
//     schedules: ScheduleState[] | null;
//     isLoading: boolean;
//     error: string;
//     fetchSchedule: (page: Paging) => Promise<ApiResponse<ScheduleResponse[]>>;
// }

// export const useScheduleStore = create<ScheduleState>((set) => ({
//         schedules: null,
//         isLoading: false,
//         error: "",
//         fetchSchedule: async (page) => {
//             set({ isLoading: true, error: "" });
//             try {
//                 const response = await getSchedule(page);
//                 set({
//                     schedules: response.data,
//                     isLoading: false,
//                     error: "",
//                 });
//                 return response;
//             } catch (error: any) {
                
//             }
//         },
//     }
// ))