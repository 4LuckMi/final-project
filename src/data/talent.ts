import type { Talent, TalentSchedule, TalentGenre } from "../store/types/talent";

export const Talents: Talent[] = [
  {
    id: "1",
    name: "Rama Pratama",
    description: "DJ profesional dengan pengalaman 5 tahun di event nasional.",
    hourly_rate: 500000,
    category: "DJ",
    image_url: "https://images.unsplash.com/photo-1571266028243-37160d7fdd92?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "2",
    name: "Alya Salsabila",
    description: "MC event formal dan non-formal, suara energik.",
    hourly_rate: 350000,
    category: "MC",
    image_url: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "3",
    name: "Dewa Kurnia",
    description: "Gitaris akustik untuk acara intimate & wedding.",
    hourly_rate: 450000,
    category: "Musisi",
    image_url: "https://images.unsplash.com/photo-1549834125-82d616d51865?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "4",
    name: "The Groovers",
    description: "Band Top 40 spesialis lagu hits era 90an hingga sekarang. Cocok untuk resepsi.",
    hourly_rate: 2500000,
    category: "Band",
    image_url: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "5",
    name: "Sarah Melodi",
    description: "Penyanyi Solo Jazz dengan karakter suara soulful. Sempurna untuk lounge & dinner.",
    hourly_rate: 1200000,
    category: "Penyanyi Solo",
    image_url: "https://images.unsplash.com/photo-1520785145862-2339bf998966?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "6",
    name: "Midnight Jazz Ensemble",
    description: "Grup musik Jazz Trio (Piano, Bass, Saxophone) untuk suasana elegan.",
    hourly_rate: 1800000,
    category: "Band",
    image_url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "7",
    name: "Clara Voce",
    description: "Penyanyi sopran klasik (Seriosa) untuk upacara pernikahan sakral.",
    hourly_rate: 1500000,
    category: "Penyanyi Solo",
    image_url: "https://images.unsplash.com/photo-1516575334481-f85287c2c81d?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "8",
    name: "Rock Horizon",
    description: "Band Rock energik untuk festival, pensi, atau after-party yang meriah.",
    hourly_rate: 3000000,
    category: "Band",
    image_url: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "9",
    name: "Harmony Chamber",
    description: "Orkestra mini (Chamber) untuk Gala Dinner dan acara kenegaraan.",
    hourly_rate: 5500000,
    category: "Orkestra",
    image_url: "https://images.unsplash.com/photo-1465847899078-b413929f7120?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "10",
    name: "Budi Santoso",
    description: "Senior MC untuk acara korporat, seminar, dan peresmian gedung. Berwibawa.",
    hourly_rate: 750000,
    category: "MC",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60"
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
