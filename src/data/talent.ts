import type { Talent, TalentSchedule, TalentGenre } from "../store/types/talent";

export const talents: Talent[] = [
  {
    id: 1,
    name: "Rama Pratama",
    description: "DJ profesional dengan pengalaman 5 tahun di event nasional.",
    hourly_rate: 500000,
    category: "DJ",
    image_url: "https://example.com/images/talent1.jpg"
  },
  {
    id: 2,
    name: "Alya Salsabila",
    description: "MC event formal dan non-formal, suara energik.",
    hourly_rate: 350000,
    category: "MC",
    image_url: "https://example.com/images/talent2.jpg"
  },
  {
    id: 3,
    name: "Dewa Kurnia",
    description: "Gitaris akustik untuk acara intimate & wedding.",
    hourly_rate: 450000,
    category: "Musisi",
    image_url: "https://example.com/images/talent3.jpg"
  }
];

export const schedules: TalentSchedule[] = [
  {
    id: 1,
    talent_id: 1,
    date: "2025-02-12",
    start_time: "18:00",
    end_time: "22:00",
    status: "booked"
  },
  {
    id: 2,
    talent_id: 1,
    date: "2025-02-15",
    start_time: "10:00",
    end_time: "12:00",
    status: "off"
  }
];

export const talentGenres: TalentGenre[] = [
  { id: 1, talent_id: 1, genre: "EDM" },
  { id: 2, talent_id: 2, genre: "Formal Host" },
  { id: 3, talent_id: 3, genre: "Acoustic" },
  { id: 4, talent_id: 3, genre: "Pop" }
];
