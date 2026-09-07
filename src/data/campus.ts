import { Facility } from '../types';

export const campusFacilities: Facility[] = [
  {
    id: 'science-complex',
    name: 'Advanced Science Laboratories',
    category: 'STEM',
    shortDesc: 'State-of-the-art separate laboratories for Physics, Chemistry, and Biology modeled to inspire scientific inquiry.',
    fullDesc: 'The ABS Science Complex spans dedicated Physics, Chemistry, and Biology laboratories equipped with precision apparatus, empirical test kits, and safety measures. It empowers students from Grade 6 to 12 to master scientific concepts through experiential laboratory experiments.',
    image: '/assets/infra/science_lab.jpg',
    features: ['Independent Physics, Chemistry & Biology Wings', 'Precision measurement & optical bench kits', 'Child-safe fume ventilation & emergency wash stations', 'Interactive digital lab smart displays'],
    specs: {
      capacity: '120 Students concurrent',
      size: '12,000 sq.ft.',
      technology: 'Smart digital probes & precision apparatus'
    },
    hotspot: { x: 32, y: 38 }
  },
  {
    id: 'central-library',
    name: 'Central Library & Research Center',
    category: 'Academics',
    shortDesc: 'Spacious architectural sanctuary housing 20,000+ cataloged print volumes, journals, and internet research terminals.',
    fullDesc: 'Bathed in natural daylight, the Central Library is the intellectual heart of the campus. Housing over 20,000 curated books, periodicals, and educational journals, it features certified librarians, quiet study alcoves, and filtered internet terminals for academic research.',
    image: '/assets/infra/library.jpg',
    features: ['20,000+ Curated Books & Periodicals', 'High-speed internet terminals with child-safe filtering', 'Silent study carrels & collaborative tables', 'Dedicated reading mentorship for primary & secondary'],
    specs: {
      capacity: '200 Readers',
      size: '10,500 sq.ft.',
      technology: 'Automated cataloging & research terminals'
    },
    hotspot: { x: 50, y: 45 }
  },
  {
    id: 'computer-it-labs',
    name: 'Computer & AI Innovation Laboratories',
    category: 'STEM',
    shortDesc: 'High-speed internet, individual terminals, modern developer workstations, and coding curriculum for all grades.',
    fullDesc: 'Individual workstation access for every student to learn coding, artificial intelligence, multimedia design, and digital literacy under specialized faculty guidance. Backed by campus IT engineers and secure firewall filtering.',
    image: '/assets/infra/computer_lab.jpg',
    features: ['Individual high-spec terminals for every child', 'Coding, Python, Scratch & AI learning modules', 'Secure enterprise firewall & safe internet browsing', 'Dual-boot developer stations'],
    specs: {
      capacity: '90 Students concurrent',
      size: '6,500 sq.ft.',
      technology: 'Gigabit LAN, cloud-based programming suites'
    },
    hotspot: { x: 25, y: 60 }
  },
  {
    id: 'smart-classrooms',
    name: 'Smart Collaborative Classrooms',
    category: 'Academics',
    shortDesc: 'Spacious 600+ sq. ft air-ventilated rooms equipped with Extra Marks interactive digital digi-boards and AV systems.',
    fullDesc: 'ABS classrooms feature scientific natural ventilation, circadian lighting, and Extra Marks digital digi-boards for technology-enabled audio-visual conceptual teaching. Flexible seating encourages both active collaboration and focused study.',
    image: '/assets/infra/smart_classroom.jpg',
    features: ['Extra Marks 4K Interactive Digi-Boards', 'Scientific natural ventilation & circadian lighting', 'Modular child-friendly seating arrangements', 'Integrated high-fidelity audio system'],
    specs: {
      capacity: '30 Students per classroom max',
      size: '650 sq.ft. per classroom',
      technology: 'Digital digi-board presentation & interactive software'
    },
    hotspot: { x: 55, y: 22 }
  },
  {
    id: 'sports-complex',
    name: 'Sprawling Sports Grounds & Athletics Arena',
    category: 'Athletics',
    shortDesc: 'Expansive outdoor athletic grounds for Cricket, Football, Basketball, Kabaddi, Karate, and Track & Field.',
    fullDesc: 'Our sports infrastructure supports diverse outdoor and indoor athletic pursuits under certified Physical Education instructors. Students regularly compete and win district, zonal, and state-level championships.',
    image: '/assets/infra/sports_ground.jpg',
    features: ['Cricket practice nets & tournament turf', 'Basketball court & Football ground', 'Dedicated Kabaddi & Karate arenas', 'Track and field athletic lanes'],
    specs: {
      capacity: '1,000 Spectator Pavilion',
      size: '5+ Acres Athletic Grounds',
      technology: 'Sports performance tracking & match equipment'
    },
    hotspot: { x: 80, y: 65 }
  },
  {
    id: 'visual-arts-studios',
    name: 'Art & Craft Atelier',
    category: 'Arts',
    shortDesc: 'Dedicated creative studio aiding students in drawing, painting, craftwork, and sculptural design.',
    fullDesc: 'Guided by specialist visual arts teachers, students explore traditional sketching, watercolour painting, acrylics, craftwork, and sculptural modeling to nurture imagination and aesthetic sensibility.',
    image: '/assets/infra/art_studio.jpg',
    features: ['Easel stations & natural light studio layout', 'Clay sculpting and craft design tools', 'Student art exhibition gallery wall', 'Annual arts & craft showcase fests'],
    specs: {
      capacity: '60 Artists',
      size: '4,500 sq.ft.',
      technology: 'Graphic illustration & fine craft equipment'
    },
    hotspot: { x: 45, y: 72 }
  },
  {
    id: 'wellness-center',
    name: 'Campus Health Clinic & First-Aid Infirmary',
    category: 'Wellness',
    shortDesc: 'On-campus medical infirmary providing immediate first aid, nursing assessments, and primary healthcare.',
    fullDesc: 'Staffed by qualified medical care personnel, the health clinic ensures prompt medical attention for minor ailments and injuries, alongside clinical record tracking until parents arrive.',
    image: '/assets/infra/campus_clinic.jpg',
    features: ['Trained nursing staff on duty throughout school hours', 'First-aid, triage & emergency medical kits', 'Comfortable observation rest beds', 'Periodic student health & dental checkups'],
    specs: {
      capacity: '4 Observation Beds',
      size: '2,000 sq.ft.',
      technology: 'Digital student medical records'
    },
    hotspot: { x: 70, y: 80 }
  }
];

export const campusStats = [
  { label: 'Campuses', value: '5 Campuses', description: 'Greater Chennai & Thiruvallur branches' },
  { label: 'Institutional Heritage', value: 'Since 2009', description: '16+ years of academic distinction' },
  { label: 'Students Enrolled', value: '3,200+', description: 'Thriving learners from Pre-KG to Grade 12' },
  { label: 'Board Examination Record', value: '100% Pass', description: 'Unbroken record in CBSE & State Matric exams' },
];
