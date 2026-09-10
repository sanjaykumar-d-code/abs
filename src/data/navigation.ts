import { NavItem } from '../types';

export const navigationData: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About Overview', href: '/about' },
      { label: 'Our Legacy & Story', href: '/about#our-legacy' },
      { label: 'Vision, Mission & Motto', href: '/about#vision-mission-motto' },
      { label: "Founder's Message", href: '/about#founders-message' },
      { label: 'Leadership & Directors', href: '/about#managing-director' },
      { label: 'Academic Mentors & Faculty', href: '/about#academic-director' },
    ]
  },
  {
    label: 'Campus',
    href: '/campus',
    children: [
      { label: 'Campus Overview', href: '/campus' },
      { label: 'Our Five Campuses', href: '/campus#campuses' },
      { label: 'Smart Labs & Infrastructure', href: '/campus#learning-spaces' },
      { label: 'Sports & Athletics Pavilion', href: '/campus#sports' },
      { label: 'Arts & Creativity Studios', href: '/campus#arts' },
      { label: 'Safety & 100% CCTV', href: '/campus#safety' },
      { label: 'Interactive Campus Map', href: '/campus#map' },
    ]
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Academic Philosophy', href: '/academics' },
      { label: 'Curriculum & Pedagogy', href: '/academics#curriculum' },
      { label: 'Learning Journey (KG to XII)', href: '/academics#journey' },
      { label: 'Teaching & Digital Innovation', href: '/academics#teaching' },
      { label: 'Academic Support & Enrichment', href: '/academics#support' },
      { label: 'Assessment & Progress', href: '/academics#assessment' },
    ]
  },
  {
    label: 'Co-Curricular',
    href: '/student-life',
    children: [
      { label: 'Student Life Overview', href: '/student-life' },
      { label: 'Sports & Athletics', href: '/student-life#athletics' },
      { label: 'Visual & Performing Arts', href: '/student-life#arts' },
      { label: 'Robotics, Coding & STEM', href: '/student-life#innovation' },
      { label: 'Community Service & Leadership', href: '/student-life#community' },
    ]
  },
  {
    label: 'Events',
    href: '/events',
    children: [
      { label: 'Events Calendar', href: '/events' },
      { label: 'Upcoming Highlights', href: '/events/upcoming' },
      { label: 'Annual Sports Day & Symposia', href: '/events/featured' },
    ]
  },
  {
    label: 'Achievements',
    href: '/achievements',
  },
  {
    label: 'Alumni',
    href: '/alumni',
  },
  {
    label: 'Journal',
    href: '/journal',
  },
];

export const schools = [
  {
    label: 'ABS Group Hub (All Schools)',
    href: null,
    isHub: true,
  },
  {
    label: 'ABS Global Smart School - Korattur (CBSE)',
    href: 'https://www.absglobalsmartschool.com',
  },
  {
    label: 'ABS Global Smart School - Avadi (CBSE)',
    href: 'https://www.absglobalsmartschoolavadi.com',
  },
  {
    label: 'ABS Global Smart School - J.N. Road (CBSE)',
    href: 'https://www.absglobalsmartschooljnroad.com',
  },
  {
    label: 'ABS Vidhya Mandhir - Thiruvallur (CBSE)',
    href: 'https://www.absvidhyamandhir.com',
  },
  {
    label: 'ABS Vidhyaalayaa - Thiruvallur (Matric)',
    href: 'https://www.absvidhyaalayaa.com',
  },
];

export const quickLinks = [
  { label: 'Parent Portal', href: '/portal/parent' },
  { label: 'Student Portal', href: '/portal/student' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Book a Visit', href: '/book-a-visit' },
  { label: 'Admission', href: '/admissions' },
];
