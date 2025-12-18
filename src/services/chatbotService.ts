import type { ChatbotRequest, ChatbotResponse } from "../store/types/chatbot";
import api from "./api";
export async function askChatbot(data: ChatbotRequest): Promise<ChatbotResponse> {
    try {
        const response = await api.post(`/chatbot/ask`, data);

        return response.data; 
        
    } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || "Terjadi kesalahan server";
        const statusCode = error.response?.status || 500;

        console.error(`Chatbot API Error [${statusCode}]:`, errorMessage);
        throw new Error(errorMessage);
    }
}