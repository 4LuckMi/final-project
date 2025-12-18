import { create } from "zustand";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { askChatbot } from "../services/chatbotService";
import type { ChatbotResponse } from "./types/chatbot";

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ChatbotStore {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (question: string) => Promise<void>;
  clearChat: () => void;
}

export const useChatbotStore = create<ChatbotStore>((set, get) => ({
  messages: [
    { id: 'welcome', role: 'model', text: 'Halo! Saya Music Concierge. Ada yang bisa saya bantu terkait event musik Anda?' }
  ],
  isLoading: false,
  error: null,

  sendMessage: async (question: string) => {
    const { messages } = get();
    
    // 1. Tambahkan pesan user ke UI secara instan
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: question
    };

    set({ 
      messages: [...messages, userMessage], 
      isLoading: true,
      error: null 
    });

    try {
      // 2. Panggil service API (Backend yang akan mengolah ke Gemini)
      const response: ChatbotResponse = await askChatbot({ question });

      // 3. Tambahkan jawaban bot ke UI
      const botMessage: ChatMessage = {
        id: response.responseId || (Date.now() + 1).toString(),
        role: 'model',
        text: response.answer
      };

      set((state) => ({ 
        messages: [...state.messages, botMessage], 
        isLoading: false 
      }));

    } catch (err: any) {
      console.error("Chatbot Error:", err);
      set({ 
        isLoading: false, 
        error: "Gagal terhubung ke server." 
      });
      
      // Tambahkan pesan error ke chat agar user tahu
      const errorMessage: ChatMessage = {
        id: 'error-' + Date.now(),
        role: 'model',
        text: "Maaf, server sedang sibuk. Silakan coba sesaat lagi."
      };
      set((state) => ({ messages: [...state.messages, errorMessage] }));
    }
  },

  clearChat: () => set({ 
    messages: [{ id: 'welcome', role: 'model', text: 'Percakapan dihapus. Ada lagi yang bisa saya bantu?' }],
    error: null 
  }),
}));