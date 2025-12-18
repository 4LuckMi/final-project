import { Award, Mic2, Music, Speaker, Star, Users } from "lucide-react";
import type { Benefit, CarouselItem, NavItem, TeamMember } from "../store/types/profleComp";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Galery', href: '#carousels' },
  { label: 'Layanan', href: '#benefits' },
  { label: 'Anggota Tim', href: '#team' },
];

export const CAROUSEL_ITEMS: CarouselItem[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1571564756948-51c10b7f058e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Harmoni Elegan',
    subtitle: 'Menghadirkan suasana magis melalui penampilan solo dan orkestra.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1920&auto=format&fit=crop',
    title: 'Energi Panggung',
    subtitle: 'Band profesional yang siap mengguncang event dan festival Anda.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1920&auto=format&fit=crop',
    title: 'Kualitas Audio Terbaik',
    subtitle: 'Standar suara premium untuk pengalaman mendengarkan yang sempurna.'
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    title: 'Talenta Terkurasi',
    description: 'Kami hanya bekerja sama dengan musisi yang telah lolos audisi ketat dan memiliki jam terbang tinggi.',
    icon: Star
  },
  {
    id: 2,
    title: 'Vokal Berkualitas',
    description: 'Penyanyi solo dengan teknik vokal mumpuni untuk berbagai genre, dari Jazz hingga Pop.',
    icon: Mic2
  },
  {
    id: 3,
    title: 'Band & Orkestra',
    description: 'Pilihan format musik fleksibel, mulai dari akustik duo hingga full chamber orchestra.',
    icon: Users
  },
  {
    id: 4,
    title: 'Genre Beragam',
    description: 'Koleksi repertoar luas mencakup Jazz, Classical, Top 40, Rock, hingga Tradisional.',
    icon: Music
  },
  {
    id: 5,
    title: 'Sound System Premium',
    description: 'Dukungan teknis audio kelas dunia untuk memastikan kejernihan suara di setiap sudut venue.',
    icon: Speaker
  },
  {
    id: 6,
    title: 'Reputasi Terpercaya',
    description: 'Dipercaya oleh berbagai brand besar dan event organizer ternama di Indonesia.',
    icon: Award
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Joshua Orberlin',
    role: 'Mobile Developer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    bio: 'Komposer lulusan Berklee dengan pengalaman 20 tahun mengaransemen konser besar.'
  },
  {
    id: 2,
    name: 'Tasya Karindah',
    role: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
    bio: 'Memiliki mata tajam dalam menemukan bintang baru dan mengembangkan karir musisi.'
  },
  {
    id: 3,
    name: 'Satrio Wicaksono Nugroho',
    role: 'Frontend Developer',
    image: 'https://images.unsplash.com/photo-1695927621677-ec96e048dce2?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    bio: 'Sound engineer bersertifikat yang menjamin kualitas audio tanpa kompromi.'
  },
  {
    id: 4,
    name: 'Abiel Bagas Satrio Jati',
    role: 'Backend Developer',
    image: 'https://images.unsplash.com/photo-1615109398623-88346a601842?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww',
    bio: 'Memastikan setiap rundown acara berjalan mulus dengan iringan musik yang tepat.'
  }
];