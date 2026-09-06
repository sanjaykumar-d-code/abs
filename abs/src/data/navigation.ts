import { NavItem } from '../types';

export const navigationData: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About Us',
    children: [
      { label: 'About ABS', href: '/about', description: 'Vision, core values & our educational philosophy' },
      { label: 'Our Story', href: '/about/story', description: 'Heritage, founding journey & milestone timeline' },
      { label: 'Leadership & Governance', href: '/about/leadership', description: 'Meet the Board of Governors & Head of School' },
      { label: 'Faculty Directory', href: '/about/faculty', description: 'World-class mentors, educators & researchers' },
      { label: 'Careers at ABS', href: '/careers', description: 'Join our distinguished team of passionate educators' },
    ]
  },
  {
    label: 'Campus',
    children: [
      { label: 'Campus Overview', href: '/campus', description: 'Architectural tour, sustainable grounds & interactive map' },
      { label: 'World-Class Facilities', href: '/campus/facilities', description: 'Laboratories, digital libraries, auditorium & studios' },
      { label: 'Book a Campus Visit', href: '/book-a-visit', description: 'Schedule an in-person private guided tour with admissions' },
    ]
  },
  {
    label: 'Academics',
    children: [
      { label: 'Academics Overview', href: '/academics', description: 'Rigorous, inquiry-led holistic curriculum framework' },
      { label: 'Early Years (Ages 3–5)', href: '/academics/early-years', description: 'Pre-K & Kindergarten inquiry-based learning' },
      { label: 'Primary School (Grades 1–5)', href: '/academics/primary', description: 'Foundational literacy, numeracy & exploratory science' },
      { label: 'Middle School (Grades 6–8)', href: '/academics/middle-school', description: 'Critical thinking, interdisciplinary projects & self-discovery' },
      { label: 'Secondary School (Grades 9–10)', href: '/academics/secondary', description: 'Board examination rigor & conceptual mastery' },
      { label: 'Senior Secondary (Grades 11–12)', href: '/academics/senior-secondary', description: 'Advanced streams in Science, Commerce & Humanities' },
    ]
  },
  {
    label: 'Co-Curricular Activities',
    children: [
      { label: 'Student Life Overview', href: '/student-life', description: 'House system, leadership, clubs & vibrant daily life' },
      { label: 'Arts & Culture', href: '/student-life/arts', description: 'Visual arts, theatre productions, choir & instrumental music' },
      { label: 'Athletics & Sports', href: '/student-life/athletics', description: 'Olympic-standard coaching, fitness & championship teams' },
      { label: 'Innovation & Technology', href: '/student-life/innovation', description: 'Robotics, coding labs, AI incubator & maker spaces' },
      { label: 'Community & Service', href: '/student-life/community', description: 'Social impact, environmental sustainability & outreach' },
    ]
  },
  {
    label: 'Events',
    children: [
      { label: 'Calendar & Events', href: '/events', description: 'Upcoming exhibitions, open houses & athletic tournaments' },
    ]
  },
  {
    label: 'Achievements',
    children: [
      { label: 'Student Achievements', href: '/achievements', description: 'Awards, accolades & recognitions earned by our students' },
    ]
  },
  {
    label: 'Alumni',
    children: [
      { label: 'Alumni Network', href: '/alumni', description: 'Global community of graduates excelling worldwide' },
    ]
  },
  {
    label: 'Blogs',
    children: [
      { label: 'ABS Journal', href: '/journal', description: 'Educational insights, thought leadership & student stories' },
    ]
  },
];

export const schools = [
  {
    label: 'ABS Group Hub (All Schools)',
    href: null,
    isHub: true,
  },
  {
    label: 'ABS Global Smart School — Korattur (CBSE)',
    href: 'https://www.absglobalsmartschool.com',
  },
  {
    label: 'ABS Global Smart School — Avadi (CBSE)',
    href: 'https://www.absglobalsmartschoolavadi.com',
  },
  {
    label: 'ABS Global Smart School — J.N. Road (CBSE)',
    href: 'https://www.absglobalsmartschooljnroad.com',
  },
  {
    label: 'ABS Vidhya Mandhir — Thiruvallur (CBSE)',
    href: 'https://www.absvidhyamandhir.com',
  },
  {
    label: 'ABS Vidhyaalayaa — Thiruvallur (Matric)',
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
