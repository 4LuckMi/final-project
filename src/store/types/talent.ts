export interface Talent {
  id: string;
  name: string;
  description: string;
  hourly_rate: number;
  category: string;
  image_url: string;
}

export interface TalentSchedule {
  id: number;
  talent_id: number;
  date: string;
  start_time: string;
  end_time: string;
  status: "booked" | "available" | "off";
}

export interface TalentGenre {
  id: number;
  talent_id: number;
  genre: string;
}