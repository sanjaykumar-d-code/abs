import { FacultyMember } from '../types';

export const leadershipTeam: FacultyMember[] = [
  {
    id: 'dr-subramanian',
    name: 'Dr. S. Subramanian, M.B.B.S., D.C.H., Ph.D.',
    role: 'Founder & Chairman',
    department: 'Leadership',
    qualifications: 'M.B.B.S., D.C.H., Ph.D. in Child Health & Philanthropy',
    experienceYears: 35,
    bio: 'Visionary medical practitioner and philanthropist who founded the ABS Group of Schools in 2009 with a heartfelt mission to deliver world-class, value-based education starting from his hometown of Thiruvallur.',
    image: '/assets/management/subramanian.jpg',
    quote: 'Education is the greatest transformative catalyst granted to humanity. At ABS, our relentless endeavour is to blend moral grounding, scientific rigor, and individual mentorship so that every child flourishes into a confident, compassionate global citizen.'
  },
  {
    id: 'dr-prema-subramanian',
    name: 'Dr. Prema Subramanian, M.B.B.S., D.G.O.',
    role: 'Treasurer & Co-Founder',
    department: 'Leadership',
    qualifications: 'M.B.B.S., D.G.O. (Senior Medical Consultant)',
    experienceYears: 32,
    bio: 'Oversees institutional health systems, student well-being frameworks, sanitary protocols, and prudent financial stewardship across all five ABS institutions.',
    image: '/assets/management/prema.jpg',
    quote: 'A child who feels emotionally secure, healthy, and genuinely cared for possesses boundless courage to achieve academic excellence.'
  },
  {
    id: 'dr-sakthi-balasundaram',
    name: 'Dr. S. Sakthi Balasundaram, M.S., M.Ch.',
    role: 'Secretary & Managing Trustee',
    department: 'Leadership',
    qualifications: 'M.S., M.Ch. (Surgical Specialist & Educational Technologist)',
    experienceYears: 20,
    bio: 'Drives technological modernizations, STEM robotics laboratories, digital smart classroom integrations, and integrated NEET/IIT-JEE coaching architectures across the group.',
    image: '/assets/management/sakthi.jpg',
    quote: 'We equip young minds not merely for standardized tests, but to innovate boldly and solve real-world problems with scientific precision and human empathy.'
  },
  {
    id: 'ca-tholkappian',
    name: 'CA M.S. Tholkappian, FCA, DISA',
    role: 'Trustee & Financial Advisor',
    department: 'Leadership',
    qualifications: 'FCA, DISA (Chartered Accountant & Information Systems Auditor)',
    experienceYears: 25,
    bio: 'Steers financial governance, institutional compliance, and ethical standards, ensuring transparent stewardship and continuous infrastructure expansion.',
    image: '/assets/management/tholkappian.jpg',
    quote: 'Integrity and discipline in governance are the bedrocks upon which enduring institutions of educational excellence are built.'
  },
  {
    id: 'dr-c-satish',
    name: 'Dr. C. Satish, M.A., M.Phil., Ph.D.',
    role: 'Director General of Academics',
    department: 'Leadership',
    qualifications: 'Ph.D. in Education (Former Principal, DAV Boys Sr. Sec. School, Gopalapuram)',
    experienceYears: 38,
    bio: 'Renowned educationist who served with distinction as Principal of DAV Gopalapuram. Dr. Satish mentors faculty, shapes rigorous CBSE curricula, and guides competitive exam prep across all campuses.',
    image: '/assets/management/satish.jpg',
    quote: 'Rigorous conceptual clarity combined with disciplined daily practice turns ordinary students into extraordinary national achievers.'
  },
  {
    id: 'mrs-vandana-sharma',
    name: 'Mrs. Vandana Sharma, M.A., B.Ed.',
    role: 'Academic Director',
    department: 'Leadership',
    qualifications: 'M.A., B.Ed., Certified CBSE Master Educator & Curriculum Designer',
    experienceYears: 22,
    bio: 'Leads curriculum implementation, teacher continuous professional development, activity-based pedagogies, and academic quality assurance across all ABS Global Smart Schools.',
    image: '/assets/management/vandana_sharma.png',
    quote: 'True pedagogy nurtures curiosity first; when a child is engaged emotionally and intellectually, deep learning follows naturally.'
  }
];

export const facultyDirectory: FacultyMember[] = [
  ...leadershipTeam,
  {
    id: 'mrs-rathnabai',
    name: 'Mrs. Rathnabai R., M.Sc., M.Ed., M.Phil.',
    role: 'Principal - ABS Vidhyaalayaa Matric School',
    department: 'Leadership',
    qualifications: 'M.Sc., M.Ed., M.Phil.',
    experienceYears: 25,
    bio: 'Under her visionary leadership, ABS Vidhyaalayaa has sustained 16 unbroken years of 100% board examination passes and state/district ranks.',
    image: '/assets/management/prema.jpg',
    quote: 'Guided by our motto "Focus is Success", we inspire our students to set audacious goals and realize them through relentless dedication.'
  },
  {
    id: 'ms-deivanai',
    name: 'Ms. S. Deivanai, M.Sc., B.Ed.',
    role: 'Principal - ABS Global Smart School, Avadi',
    department: 'Leadership',
    qualifications: 'M.Sc., B.Ed.',
    experienceYears: 18,
    bio: 'Leads the 5-acre Mango Gardens eco-campus at Avadi, integrating digital pedagogy with athletics, arts, and personalized academic counseling.',
    image: '/assets/management/vandana_sharma.png',
    quote: 'Every child possesses a unique spark. In our green, nurturing ecosystem, that spark becomes a brilliant beacon of achievement.'
  },
  {
    id: 'mrs-gayathri-kannan',
    name: 'Mrs. K. Gayathri Kannan, M.A., B.Ed.',
    role: 'Principal - ABS Global Smart School, J.N. Road',
    department: 'Leadership',
    qualifications: 'M.A., B.Ed.',
    experienceYears: 17,
    bio: 'Spearheads the premier CBSE center in Thiruvallur town opposite Municipal Office, delivering individual mentoring and digital classroom education.',
    image: '/assets/management/prema.jpg',
    quote: 'Discipline, compassion, and academic rigor must go hand-in-hand to prepare youth for a complex world.'
  },
  {
    id: 'mr-sundaramurthy',
    name: 'Mr. S. Sundaramurthy, M.Sc., B.Ed.',
    role: 'Academic Director (Matric Stream)',
    department: 'STEM & Sciences',
    qualifications: 'M.Sc. in Mathematics, B.Ed.',
    experienceYears: 28,
    bio: 'Veteran mathematics educator who designs specialized problem-solving modules and Vedic math strategies for board centum achievers.',
    image: '/assets/management/satish.jpg'
  },
  {
    id: 'stem-dept-head',
    name: 'Mr. R. Karthikeyan, M.Tech',
    role: 'Head of Robotics, AI & STEM Labs',
    department: 'STEM & Sciences',
    qualifications: 'M.Tech in Robotics & Automation',
    experienceYears: 12,
    bio: 'Directs hands-on Arduino, IoT, and competitive robotics projects across Korattur and Avadi campuses.',
    image: '/assets/infra/it_infra.jpg'
  },
  {
    id: 'senior-science-lead',
    name: 'Mrs. S. Vijayalakshmi, M.Sc., M.Phil.',
    role: 'Senior Coordinator - Physics & Chemistry Research',
    department: 'STEM & Sciences',
    qualifications: 'M.Sc. in Applied Physics, M.Phil., B.Ed.',
    experienceYears: 16,
    bio: 'Mentors senior secondary students in experimental empirical research, lab safety protocols, and Olympiad readiness.',
    image: '/assets/infra/science_lab.jpg'
  },
  {
    id: 'sports-director',
    name: 'Coach M. Saravanan, M.P.Ed., NIS',
    role: 'Director of Physical Education & Sports Academy',
    department: 'Physical Education',
    qualifications: 'M.P.Ed., NIS Certified Athletic Coach',
    experienceYears: 15,
    bio: 'Trains school teams in athletics, basketball, volleyball, cricket, yoga, and martial arts, securing district and state trophies.',
    image: '/assets/infra/sports_ground.jpg'
  },
  {
    id: 'fine-arts-mentor',
    name: 'Mrs. Anuradha Rajan, M.F.A.',
    role: 'Head of Visual Arts & Cultural Programs',
    department: 'Visual & Performing Arts',
    qualifications: 'Master of Fine Arts (Govt. College of Arts), Diploma in Carnatic Vocal',
    experienceYears: 14,
    bio: 'Curates annual cultural productions, classical dance workshops, and student exhibitions displayed across campuses.',
    image: '/assets/infra/art_studio.jpg'
  }
];

export const boardOfGovernors = [
  { name: 'Dr. S. Subramanian, M.B.B.S., D.C.H., Ph.D.', role: 'Founder & Chairman of the Board', credentials: 'Chief Patron, ABS Group of Schools' },
  { name: 'Dr. Prema Subramanian, M.B.B.S., D.G.O.', role: 'Co-Founder & Treasurer', credentials: 'Senior Medical Practitioner & Trust Executive' },
  { name: 'Dr. S. Sakthi Balasundaram, M.S., M.Ch.', role: 'Secretary & Managing Trustee', credentials: 'Educational Technologist & Healthcare Leader' },
  { name: 'CA M.S. Tholkappian, FCA, DISA', role: 'Trustee for Finance & Governance', credentials: 'Fellow Chartered Accountant' },
  { name: 'Dr. C. Satish, M.A., M.Phil., Ph.D.', role: 'Director General of Academics', credentials: 'Former Principal, DAV Boys Gopalapuram' },
  { name: 'Mrs. Vandana Sharma, M.A., B.Ed.', role: 'Academic Director & Quality Assurance', credentials: 'CBSE Master Trainer' },
];
