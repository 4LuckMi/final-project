export interface Talent {
  id: number;
  name: string;
  description: string;
  hourly_rate: number;
  category: string;
  image_url: string;
}

export interface TalentSchedule {
  id: number;
  talent_id: number;
  date: string;        // "2025-02-12"
  start_time: string;  // "18:00"
  end_time: string;    // "22:00"
  status: "booked" | "off";
}

export interface TalentGenre {
  id: number;
  talent_id: number;
  genre: string;
}
