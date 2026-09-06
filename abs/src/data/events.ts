import { SchoolEvent } from '../types';

export const schoolEvents: SchoolEvent[] = [
  {
    id: 'open-house-autumn-2026',
    title: 'Annual Admissions Open House & Campus Discovery Day',
    date: '2026-10-24',
    formattedDate: 'Saturday, October 24, 2026',
    time: '09:30 AM – 01:30 PM',
    location: 'Main Campus Amphitheatre & Academic Wings',
    category: 'Admissions',
    excerpt: 'An immersive morning for prospective families to tour facilities, meet Deans and educators, and experience sample inquiry classes.',
    description: 'Join the Head of School, Deans of Academics, and current student ambassadors for our flagship Autumn Open House. Prospective parents and students will experience live STEM demonstrations in our laboratories, attend interactive music and art showcases, and gain deep insights into our curriculum frameworks from Early Years to Senior Secondary.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 34
  },
  {
    id: 'stem-ai-symposium-2026',
    title: 'ABS National Student STEM & AI Innovation Symposium',
    date: '2026-11-07',
    formattedDate: 'Saturday, November 7, 2026',
    time: '10:00 AM – 04:30 PM',
    location: 'Innovation Hub & Grand Auditorium',
    category: 'Academic',
    excerpt: 'Student inventors from across the nation present empirical research, robotics prototypes, and AI solutions to a distinguished jury.',
    description: 'The annual ABS STEM & AI Symposium brings together budding scientists, mathematicians, and engineers. Features keynote addresses from renowned university professors, live 48-hour hackathon project demos, autonomous robotics showcases, and paper presentations evaluated by leading industry researchers.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 78
  },
  {
    id: 'symphony-autumn-gala',
    title: 'Annual Grand Autumn Gala & Symphonic Showcase',
    date: '2026-11-21',
    formattedDate: 'Saturday, November 21, 2026',
    time: '06:00 PM – 08:30 PM',
    location: 'Performing Arts Grand Auditorium',
    category: 'Arts',
    excerpt: 'An evening of classical and contemporary orchestral masterpieces performed by the 80-member ABS Youth Symphony & Vocal Choir.',
    description: 'Experience a breathtaking evening of music and theatrical performance. The program features selections from Dvořák, Mozart, contemporary cinema orchestrations, and an original four-part choral cantata composed by ABS Senior Secondary music scholars.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 110
  },
  {
    id: 'interscholastic-aquatics-championship',
    title: 'Regional Interscholastic Swimming Championship',
    date: '2026-12-05',
    formattedDate: 'Saturday, December 5, 2026',
    time: '08:00 AM – 05:00 PM',
    location: 'ABS Olympic-Standard Aquatic Center',
    category: 'Sports',
    excerpt: 'Elite high school swimmers from 24 accredited international schools compete in individual medleys, relays, and sprint heats.',
    description: 'ABS proudly hosts the Regional Interscholastic Swimming Championship at our heated 8-lane 50m competition pool with electronic touch timing. Cheer for our varsity swim squads across freestyle, butterfly, breaststroke, and backstroke events.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    isUpcoming: true,
    registrationRequired: false
  },
  {
    id: 'winter-carnival-community-fundraiser',
    title: 'ABS Winter Charity Fair & Community Festival',
    date: '2026-12-19',
    formattedDate: 'Saturday, December 19, 2026',
    time: '11:00 AM – 06:00 PM',
    location: 'Central Lawn & Sports Pavilion',
    category: 'Community',
    excerpt: 'A joyous campus-wide festival featuring artisan student stalls, international culinary booths, musical acts, and charity auctions.',
    description: 'Organized jointly by the Student Council and Parent-Teacher Association (PTA), all proceeds from the Winter Charity Fair directly benefit rural literacy initiatives and local community healthcare partners. Open to all ABS families and alumni.',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
    isUpcoming: true,
    registrationRequired: false
  }
];
