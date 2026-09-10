export interface AchievementItem {
  id: string;
  title: string;
  recipient: string;
  grade: string;
  category: 'Academic' | 'Sports' | 'Arts' | 'Innovation' | 'Leadership';
  year: string;
  award: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface StudentStoryItem {
  id: string;
  studentName: string;
  grade: string;
  title: string;
  category: string;
  story: string;
  quote: string;
  achievementBadge: string;
  image: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'cbse-12-toppers-2024-2025',
    title: '100% Pass Rate & District Top Ranks in CBSE Class XII Board Exams',
    recipient: 'Class XII Laureates Cohort',
    grade: 'Class XII (CBSE & Matric)',
    category: 'Academic',
    year: '2024-2025',
    award: 'District & State Top Laurels',
    description: 'Continuing our 16-year unbroken tradition of 100% board examination pass results. Numerous scholars scored 490+ out of 500 with multiple perfect centums in Mathematics, Physics, Chemistry, Computer Science, and Biology.',
    image: '/assets/toppers_2024_2025.jpg',
    featured: true
  },
  {
    id: 'neet-jee-selections',
    title: 'Outstanding Selections in NEET (Medical) & IIT-JEE (Engineering)',
    recipient: 'Integrated Coaching Scholars',
    grade: 'Senior Secondary',
    category: 'Academic',
    year: '2024-2025',
    award: 'Top Percentile National Ranks',
    description: 'Under the academic guidance of Dr. C. Satish and specialized in-house coaching during school hours, students secured high percentiles, earning admissions to premier Government Medical Colleges and prestigious NITs/IITs.',
    image: '/assets/school_hero_professional.png',
    featured: true
  },
  {
    id: 'matric-centum-records',
    title: 'State & District Centum Records in Tamil Nadu Class X & XII Exams',
    recipient: 'ABS Vidhyaalayaa Board Scholars',
    grade: 'Class X & XII',
    category: 'Academic',
    year: '2024',
    award: 'District First Ranks',
    description: 'ABS Vidhyaalayaa continues its renowned legacy in Thiruvallur district, yielding unbroken 100% pass percentages and top rank holders in Mathematics, Science, and Social Science.',
    image: '/assets/vidhyaalayaa_campus.jpg',
    featured: true
  },
  {
    id: 'state-robotics-championship',
    title: 'Gold Trophy at Tamil Nadu State School Robotics Championship',
    recipient: 'ABS RoboTech Innovators Team',
    grade: 'Grade 9 & 10',
    category: 'Innovation',
    year: '2024',
    award: 'Best Autonomous Navigation Robot',
    description: 'Designed and coded an autonomous obstacle-navigating robot utilizing ultrasonic sensors and microcontrollers, outperforming 45 competing regional schools.',
    image: '/assets/infra/it_infra.jpg',
    featured: true
  },
  {
    id: 'state-athletics-and-yoga',
    title: 'State & Zonal Medals in Athletics, Yoga & Martial Arts',
    recipient: 'ABS Varsity Sports Contingent',
    grade: 'Grade 7 to 12',
    category: 'Sports',
    year: '2024-2025',
    award: '14 Gold & 8 Silver Medals',
    description: 'Trained by NIS coaches across track and field, volleyball, basketball, yoga asanas, and Silambam martial arts, securing championship banners in district meets.',
    image: '/assets/students_sports.png',
    featured: true
  },
  {
    id: 'classical-dance-laurels',
    title: 'First Prize in South Zone Inter-School Classical Dance Competition',
    recipient: 'Natyanjali Cultural Ensemble',
    grade: 'Senior Wing',
    category: 'Arts',
    year: '2024',
    award: 'Best Traditional Choreography',
    description: 'Enchanted the jury with an evocative Bharatanatyam presentation depicting harmony with nature, earning standing ovations from cultural critics.',
    image: '/assets/events/dance_competition.jpg',
    featured: false
  },
  {
    id: 'national-ramanujan-math-quiz',
    title: 'National Ramanujan Mathematics Olympiad Champions',
    recipient: 'S. K. Rithvik & Team',
    grade: 'Class X',
    category: 'Academic',
    year: '2024',
    award: 'Gold Medal & Rolling Trophy',
    description: 'Demonstrated rapid Vedic math mental calculations and solved complex non-routine geometry proofs in record time.',
    image: '/assets/events/maths_day_2023.jpg',
    featured: false
  }
];

export const studentStoriesData: StudentStoryItem[] = [
  {
    id: 'story-cbse-topper',
    studentName: 'K. Sai Pragathi',
    grade: 'Batch of 2024',
    title: 'From Curious Learner to District CBSE Class XII Centum Scorer',
    category: 'Academic Laureate',
    story: 'Joining ABS in Kindergarten, Pragathi developed a passion for mathematics and physics through interactive smart classrooms and constant faculty mentoring. Balancing athletics with studies, she scored 494/500 in CBSE Class XII with 100 in Mathematics and Chemistry.',
    quote: 'At ABS, teachers did not just teach from the textbook; they showed us why principles matter. The dedicated test series and doubt-clearing sessions gave me absolute confidence during board exams.',
    achievementBadge: 'CBSE District First Rank',
    image: '/assets/management/prema.jpg'
  },
  {
    id: 'story-neet-scholar',
    studentName: 'R. Vigneshwar',
    grade: 'Batch of 2024',
    title: 'Cracking NEET with 660+ on First Attempt via School-Hour Coaching',
    category: 'Medical Aspirant',
    story: 'Aspiring to become a surgeon like our Founder Chairman Dr. S. Subramanian, Vigneshwar utilized our integrated NEET foundation program. Rigorous daily practice question banks and composite biology laboratories gave him the edge.',
    quote: 'Having NEET coaching built directly into our school schedule meant I never had to travel for external evening tuitions. I had time for sports, family, and focused revision.',
    achievementBadge: 'Government Medical College Admit',
    image: '/assets/management/sakthi.jpg'
  },
  {
    id: 'story-robotics-leader',
    studentName: 'M. Harish Kumar',
    grade: 'Class XI (Avadi Campus)',
    title: 'Building Smart IoT Solutions at the ABS Robotics Makerspace',
    category: 'Technology Pioneer',
    story: 'Harish developed an automated solar soil-moisture sensor for agriculture using our STEM lab equipment. His invention won top honours at the State School Innovation Conclave.',
    quote: 'The robotics makerspace at ABS Avadi is a playground for young engineers. Our mentors encourage us to experiment, fail, iterate, and build real prototypes.',
    achievementBadge: 'State Innovation Awardee',
    image: '/assets/infra/it_infra.jpg'
  }
];
