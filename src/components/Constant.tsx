import { 
  Heart, 
  Baby, 
  Activity, 
  Brain, 
  Bone, 
  Microscope 
} from 'lucide-react';
import { Service, CenterOfExcellence, Doctor, Testimonial, NewsItem } from './types';

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Doctors', href: '/#doctors' },
  { label: 'Locations', href: '/#contact' },
  { label: 'Wellness', href: '/#wellness' },
  { label: 'Contact', href: '/#contact' },
];

export const CENTERS_OF_EXCELLENCE: CenterOfExcellence[] = [
  {
    id: '1',
    title: 'Cardiology & Cardiac Surgery',
    location: 'Victoria Island',
    description: 'State-of-the-art cardiac care unit with interventional capabilities.',
    image: 'https://images.unsplash.com/photo-1579684385136-137af75461bb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Mother & Child',
    location: 'Ikeja',
    description: 'Comprehensive obstetric, gynaecological and paediatric care.',
    image: 'https://images.unsplash.com/photo-1536607272272-998e5b40e292?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Critical Care & Complex Surgery',
    location: 'Ikoyi',
    description: 'Advanced ICU and theatres for high-risk surgical interventions.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  },
];

export const SERVICES: Service[] = [
  {
    id: 'cardio',
    title: 'Cardiology',
    description: 'Expert heart care including diagnostics and surgery.',
    icon: Heart,
    link: '/services',
  },
  {
    id: 'obgyn',
    title: 'Obstetrics & Gynaecology',
    description: 'Complete care for women and expectant mothers.',
    icon: Baby,
    link: '/services',
  },
  {
    id: 'neuro',
    title: 'Neurosurgery',
    description: 'Advanced brain and spine surgical procedures.',
    icon: Brain,
    link: '/services',
  },
  {
    id: 'ortho',
    title: 'Orthopaedics',
    description: 'Joint replacements, trauma, and sports medicine.',
    icon: Bone,
    link: '/services',
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: '24/7 rapid response for critical situations.',
    icon: Activity,
    link: '/services',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    description: 'Advanced MRI, CT Scan, and Pathology labs.',
    icon: Microscope,
    link: '/services',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Adebayo Okafor',
    specialty: 'Consultant Cardiologist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800',
    availability: 'Mon - Fri'
  },
  {
    id: '2',
    name: 'Dr. Sarah Mensah',
    specialty: 'Chief Paediatrician',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800',
    availability: 'Tue - Sat'
  },
  {
    id: '3',
    name: 'Dr. Chioma Nnadi',
    specialty: 'Neurosurgeon',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800',
    availability: 'Mon, Wed, Fri'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Olumide B.',
    quote: "The care I received at the Victoria Island centre was world-class. I didn't need to travel abroad for my surgery.",
    specialtyUsed: 'Cardiac Surgery',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Amara K.',
    quote: "From the reception to the maternity ward, everyone treated me with such kindness. Highly recommended.",
    specialtyUsed: 'Maternity',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '3',
    name: 'Chinedu O.',
    quote: "The pediatric team was exceptional with my daughter. Professional, comforting, and thorough in their approach.",
    specialtyUsed: 'Pediatrics',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '4',
    name: 'Fatima A.',
    quote: "Professionalism at its peak. The diagnostic centre is comparable to what you find in Europe.",
    specialtyUsed: 'Diagnostics',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: 'New Advanced Cardiac Centre Launched in VI',
    date: 'October 12, 2023',
    category: 'Expansion',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Free Health Screening for Corporate Partners',
    date: 'November 05, 2023',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Iwosan Lagoon Achieves JCI Re-accreditation',
    date: 'January 15, 2024',
    category: 'Awards',
    image: 'https://images.unsplash.com/photo-1516574187841-693083f69802?auto=format&fit=crop&q=80&w=800'
  }
];