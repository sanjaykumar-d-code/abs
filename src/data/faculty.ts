import { FacultyMember } from '../types';

export const leadershipTeam: FacultyMember[] = [
  {
    id: 'dr-subramanian',
    name: 'Dr. S. Subramanian, M.B.B.S., D.C.H., Ph.D.',
    role: 'Founder & Chairman',
    department: 'Leadership',
    qualifications: 'M.B.B.S., D.C.H., Ph.D. in Child Healthcare & Education',
    experienceYears: 30,
    bio: 'Renowned pediatrician and visionary educationist. In 2009, Dr. Subramanian founded ABS Group of Schools to deliver world-class academic rigour, moral grounding, and holistic personal development.',
    image: '/assets/management/subramanian.jpg',
    quote: 'At ABS, our relentless endeavour is to blend moral grounding, scientific rigor, and individual mentorship so that every child flourishes into a confident, compassionate global citizen.'
  },
  {
    id: 'dr-satish',
    name: 'Dr. C. Satish, M.A., M.Ed., Ph.D.',
    role: 'Director General - Academics',
    department: 'Leadership',
    qualifications: 'National Award for Best Principal, Former Principal DAV Boys Gopalapuram (35+ Years CBSE Leadership)',
    experienceYears: 38,
    bio: 'Eminent educationist and recipient of the National Award for Best Principal. Dr. Satish steers curriculum innovation, high-order thinking frameworks, and entrance exam preparation across all ABS institutions.',
    image: '/assets/management/satish.jpg',
    quote: 'Academic excellence is an attitude of relentless inquiry, disciplined pursuit of conceptual depth, and moral uprightness.'
  },
  {
    id: 'mrs-vandana-sharma',
    name: 'Mrs. Vandana Sharma, M.Sc., M.Ed.',
    role: 'Academic Director',
    department: 'Leadership',
    qualifications: 'M.Sc., M.Ed. in Pedagogical Frameworks & School Management',
    experienceYears: 22,
    bio: 'Leads curriculum integration, teacher training, experiential digital smart learning, and formative assessment design across all ABS Group CBSE schools.',
    image: '/assets/management/vandana_sharma.png',
    quote: 'True learning empowers students to explore fearlessly, think critically, and lead with empathy in a rapidly changing world.'
  },
  {
    id: 'mrs-prema-subramanian',
    name: 'Mrs. Prema Subramanian',
    role: 'Vice Chairperson & Treasurer',
    department: 'Leadership',
    qualifications: 'Educational Administrator & Financial Trustee',
    experienceYears: 25,
    bio: 'Guiding institutional growth, student welfare, cultural preservation, and philanthropic scholarship programs across the ABS Group of Schools.',
    image: '/assets/management/prema.jpg',
    quote: 'Nurturing discipline, integrity, and warmth within a safe and caring campus environment.'
  },
  {
    id: 'mrs-sakthi-subramanian',
    name: 'Mrs. Sakthi Subramanian',
    role: 'Correspondent & Secretary',
    department: 'Leadership',
    qualifications: 'Institutional Administration & Academic Operations',
    experienceYears: 18,
    bio: 'Oversees statutory compliance, university partnerships, campus infrastructure enhancements, and community engagement for ABS campuses.',
    image: '/assets/management/sakthi.jpg',
    quote: 'Empowering our faculty and students with world-class infrastructure and pedagogical tools.'
  },
  {
    id: 'er-tholkappian',
    name: 'Er. S. Tholkappian, B.E., M.B.A.',
    role: 'Trustee & Executive Director',
    department: 'Leadership',
    qualifications: 'B.E., M.B.A. (Technology Management)',
    experienceYears: 15,
    bio: 'Drives digital transformation, smart IT infrastructure, robotics laboratories, and operational modernizations across all ABS campuses.',
    image: '/assets/management/tholkappian.jpg',
    quote: 'Infusing state-of-the-art technological innovation into modern institutional governance and student learning.'
  }
];

export const facultyDirectory: FacultyMember[] = [
  ...leadershipTeam,
  {
    id: 'mrs-gowri-dinesh',
    name: 'Mrs. Gowri Dinesh, M.Sc., M.Ed., M.Phil.',
    role: 'Principal — ABS Global Smart School, Korattur',
    department: 'School Leadership',
    qualifications: 'M.Sc., M.Ed., M.Phil. in Science & Education',
    experienceYears: 22,
    bio: 'CBSE Affiliation No. 1931489 (School Code: 56501). Expert in secondary science education, student discipline, and holistic campus administration.',
    image: '/assets/korattur_campus.jpg'
  },
  {
    id: 'ms-deivanai',
    name: 'Ms. S. Deivanai, M.Sc., B.Ed.',
    role: 'Principal — ABS Global Smart School, Avadi',
    department: 'School Leadership',
    qualifications: 'M.Sc., B.Ed. in Mathematics & Sciences',
    experienceYears: 19,
    bio: 'CBSE Affiliation No. 1931580 (School Code: 56598). Leads the 5-acre eco-campus with focus on STEM, athletics, and NEET/JEE foundations.',
    image: '/assets/avadi_campus.jpg'
  },
  {
    id: 'mrs-gayathri-kannan',
    name: 'Mrs. K. Gayathri Kannan, M.A., B.Ed.',
    role: 'Principal — ABS Global Smart School, J.N. Road',
    department: 'School Leadership',
    qualifications: 'M.A., B.Ed. in English & Educational Leadership',
    experienceYears: 17,
    bio: 'CBSE Affiliation No. 1931689 (School Code: 56641). Dedicated to individualized student mentoring, linguistic fluency, and board results.',
    image: '/assets/jnroad_campus.jpg'
  }
];

export const boardOfGovernors = [
  { name: 'Dr. S. Subramanian, M.B.B.S., D.C.H., Ph.D.', role: 'Founder & Chairman', credentials: 'Founder of ABS Educational Trust & Acclaimed Pediatrician' },
  { name: 'Mrs. Prema Subramanian', role: 'Vice Chairperson & Treasurer', credentials: 'ABS Educational Trust Leadership & Student Welfare' },
  { name: 'Mrs. Sakthi Subramanian', role: 'Correspondent & Secretary', credentials: 'Institutional Administration & Academic Operations' },
  { name: 'Er. S. Tholkappian, B.E., M.B.A.', role: 'Trustee & Executive Director', credentials: 'Technology Management & Infrastructure Development' },
  { name: 'Dr. C. Satish, M.A., M.Ed., Ph.D.', role: 'Director General - Academics', credentials: 'National Award for Best Principal & 35+ Years CBSE Leadership' }
];
