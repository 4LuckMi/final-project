export interface ChatbotState {
  id: string;
  role: 'user' | 'model';
  text: string;
}