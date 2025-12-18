export interface TalentRequest {
  name: string;
  description: string;
  hourlyRate: number;
  category: string;
  genre: string;
}

export interface TalentResponse {
  id: number;
    name: string;
    description: string;
    hourlyRate: number;
    category: string;
    imageUrl: string | null;
    genre: string;
    orders: any[];
    schedules: any[];
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ImgTalent  {
  file: string;
}