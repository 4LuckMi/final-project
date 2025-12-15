export interface ChatbotState {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface ChatbotRequest {
  question: string;
}

export interface ChatbotResponse {
  answer: string;
  modelVersion: string;
  responseId: string
}