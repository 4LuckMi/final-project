import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface CarouselItem {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}