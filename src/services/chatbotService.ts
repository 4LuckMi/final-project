import type { ChatbotRequest, ChatbotResponse } from "../store/types/chatbot";

export async function askChatbot(data: ChatbotRequest): Promise<ChatbotResponse> {
    const response = await fetch("/chatbot/ask", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
    return response.json();
}