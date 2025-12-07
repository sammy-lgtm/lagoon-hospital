import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  availability: string;
}

export interface Facility {
  id: string;
  title: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string; // e.g. "Patient" or "Corporate Partner"
  quote: string;
  image: string;
  specialtyUsed: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
}

export interface CenterOfExcellence {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
}