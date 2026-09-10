import { Facility } from '../types';

export const campusFacilities: Facility[] = [
  {
    id: 'smart-classrooms',
    name: 'High-Definition Interactive Smart Classrooms',
    category: 'Academics',
    shortDesc: 'Digital interactive smart displays and multimedia learning modules across every class.',
    fullDesc: 'ABS has transformed everyday instruction into an immersive visual experience. Every classroom is fitted with large interactive flat panels (IFPs), high-speed networking, and curated CBSE/Matric syllabus digital content enabling teachers to demonstrate complex concepts with clarity and engagement.',
    image: '/assets/infra/smart_classroom.jpg',
    features: ['Interactive Smart Flat Panels (IFPs)', '3D animated concept visualizers', 'Hybrid classroom audio-visual recording', 'High-speed Wi-Fi and digital student response systems'],
    specs: {
      capacity: '40 Students per room',
      technology: 'Touch IFPs, Ultra-HD projection & CLOBAS integration'
    },
    hotspot: { x: 20, y: 30 }
  },
  {
    id: 'robotics-makerspace',
    name: 'Next-Gen Robotics & STEM Makerspace',
    category: 'STEM',
    shortDesc: 'Hands-on innovation laboratory for coding, microcontrollers, IoT, and competitive robotics.',
    fullDesc: 'Our specialized Robotics and STEM makerspace gives students from Grade 3 upward direct exposure to mechanical construction, sensor interfacing, and algorithmic problem-solving. Students build autonomous robots, automated IoT monitors, and participate in national level robotics challenges.',
    image: '/assets/infra/it_infra.jpg',
    features: ['Arduino, Raspberry Pi & Microcontroller kits', 'Sensor packs: ultrasonic, IR, gyroscopic, Bluetooth', '3D design & rapid prototyping workstations', 'National robotics competition training arenas'],
    specs: {
      capacity: '45 Students concurrent',
      technology: 'Robotics kits, IoT sensors & CAD software'
    },
    hotspot: { x: 35, y: 40 }
  },
  {
    id: 'science-complex',
    name: 'Advanced Science Laboratories',
    category: 'STEM',
    shortDesc: 'Comprehensive, board-certified experimental laboratories for Physics, Chemistry, and Biology.',
    fullDesc: 'Designed to rigorous safety and academic standards, the ABS Science Complex houses independent, spacious laboratories for Physics, Chemistry, and Biology. Equipped with modern apparatus, digital sensors, optical microscopes, and chemical safety hoods, students verify theoretical hypotheses through rigorous empirical observation.',
    image: '/assets/infra/science_lab.jpg',
    features: ['Dedicated Physics, Chemistry & Biology wings', 'Safe chemical fume extraction and emergency eyewash stations', 'Digital precision balances and optical microscopes', 'Aligned with CBSE and Tamil Nadu State Board practical syllabi'],
    specs: {
      capacity: '90 Students concurrent across 3 labs',
      technology: 'Digital sensors, optical instruments & specimen archives'
    },
    hotspot: { x: 32, y: 38 }
  },
  {
    id: 'central-library',
    name: 'Comprehensive Knowledge Central Library',
    category: 'Academics',
    shortDesc: 'Over 45,000 curated books, periodicals, competitive exam guides, and quiet study alcoves.',
    fullDesc: 'Bathed in natural light and meticulously organized, the Central Library is the intellectual sanctuary of ABS. It houses extensive collections spanning world literature, science, history, encyclopedias, and premier NEET/IIT-JEE/Olympiad preparatory resources with digital cataloging.',
    image: '/assets/infra/library.jpg',
    features: ['45,000+ Curated print volumes and reference encyclopedias', 'National & international science periodicals and dailies', 'Dedicated NEET, JEE, and Olympiad study sections', 'Digital OPAC book tracking & lending kiosks'],
    specs: {
      capacity: '150 Readers',
      size: '6,500 sq.ft.',
      technology: 'Barcoded cataloging & digital e-book archives'
    },
    hotspot: { x: 50, y: 45 }
  },
  {
    id: 'computer-center',
    name: 'High-Tech Computer & AI Technology Lab',
    category: 'STEM',
    shortDesc: 'Modern networked Core i7 workstations dedicated to coding, data literacy, and AI fundamentals.',
    fullDesc: 'The Computer and Information Technology center trains students in foundational digital literacy as well as cutting-edge programming languages including Python, Scratch, Java, HTML/CSS, and database design. Fiber-optic connectivity and secure firewalls ensure a productive, safe computing environment.',
    image: '/assets/infra/computer_lab.jpg',
    features: ['Individual high-speed Core i7 computing terminals', 'Python, Scratch, Java and Web programming suites', 'High-speed gigabit fiber backbone with cyber-safety firewalls', 'Projector display for instructor live code walkthroughs'],
    specs: {
      capacity: '60 Students concurrent',
      technology: 'Dual-boot Linux/Windows workstations & high-speed LAN'
    },
    hotspot: { x: 40, y: 35 }
  },
  {
    id: 'mathematics-lab',
    name: 'Interactive Mathematics & Vedic Math Lab',
    category: 'Academics',
    shortDesc: 'Manipulative geometry models, algebraic kits, and Vedic mental math acceleration stations.',
    fullDesc: 'Math comes alive through concrete visual models and interactive puzzles. The ABS Mathematics Lab demystifies abstract theorems with geometric tangrams, 3D solids, fraction wheels, and Vedic math computation strategies that boost calculation speed and conceptual intuition.',
    image: '/assets/infra/math_lab.jpg',
    features: ['3D Geometric solids, symmetry kits and topological models', 'Vedic mental math speed calculation flash modules', 'Trigonometric clinometers and algebraic balance scales', 'Interactive math logic puzzles and problem boards'],
    specs: {
      capacity: '40 Students',
      technology: 'Math manipulative kits & digital theorem visualizers'
    },
    hotspot: { x: 45, y: 30 }
  },
  {
    id: 'sports-complex',
    name: 'Expansive Multi-Sport Ground & Athletics Arena',
    category: 'Athletics',
    shortDesc: 'Sprawling outdoor grounds for cricket, football, athletics, basketball, and physical conditioning.',
    fullDesc: 'Physical fitness and team sportsmanship are central pillars of ABS education. Our expansive sports grounds feature dedicated football pitches, cricket nets, basketball courts, volleyball facilities, and 200-meter athletics tracks, guided by certified NIS coaches who develop district and state-level champions.',
    image: '/assets/infra/sports_ground.jpg',
    features: ['Cricket practice nets and full match pitch', 'Regulation basketball and volleyball courts', 'Football field and 200m athletic track', 'NIS-qualified sports coaches and physical trainers'],
    specs: {
      capacity: '500+ Participants',
      size: 'Multi-acre sports campus',
      technology: 'Electronic scoreboards, athletic timing gear'
    },
    hotspot: { x: 75, y: 65 }
  },
  {
    id: 'performing-arts-center',
    name: 'Music & Cultural Performing Arts Studio',
    category: 'Arts',
    shortDesc: 'Acoustically treated studio for Carnatic vocal, keyboard, drums, and cultural performances.',
    fullDesc: 'Nurturing aesthetic sensibilities, the ABS Music and Performing Arts Studio provides professional instruction in classical vocal music, keyboard, mridangam, drums, and choral singing. Students regularly prepare for annual day extravaganzas, music festivals, and inter-school cultural meets.',
    image: '/assets/infra/music_studio.jpg',
    features: ['Carnatic vocal and instrumental training setups', 'Keyboards, acoustic guitars, mridangam and drum sets', 'Acoustic wall paneling for pristine sound fidelity', 'Stage performance and microphone public speaking gear'],
    specs: {
      capacity: '60 Students',
      technology: 'Multi-channel audio mixing & PA recording system'
    },
    hotspot: { x: 62, y: 55 }
  },
  {
    id: 'visual-arts-studios',
    name: 'Fine Arts & Creative Design Studio',
    category: 'Arts',
    shortDesc: 'Bright atelier for painting, sketching, pottery, origami, and student craft exhibitions.',
    fullDesc: 'Bathed in natural daylight, the Fine Arts Studio empowers students to explore diverse visual mediums including watercolours, acrylics, oil pastels, charcoal sketching, clay modelling, and traditional crafts. Annual exhibitions showcase student works to the entire community.',
    image: '/assets/infra/art_studio.jpg',
    features: ['Solid wood easels and individual drafting benches', 'Pottery wheels and clay sculpting toolsets', 'Display galleries for student paintings and handicrafts', 'Specialized workshops on calligraphy and traditional folk art'],
    specs: {
      capacity: '50 Artists',
      technology: 'Specialized art lighting & drafting tables'
    },
    hotspot: { x: 28, y: 50 }
  },
  {
    id: 'wellness-center',
    name: 'Campus Health Clinic & Wellness Center',
    category: 'Wellness',
    shortDesc: 'Equipped medical infirmary with registered nurse and immediate physician-on-call support.',
    fullDesc: 'Student health and rapid medical care are safeguarded around the clock. The ABS Health Clinic is staffed by a certified healthcare professional, featuring recovery beds, first-aid equipment, oxygen supply, and emergency ambulance linkages with nearby multi-specialty hospitals.',
    image: '/assets/infra/campus_clinic.jpg',
    features: ['Full-time certified nursing officer on campus', 'Routine annual pediatric, dental, and eye check-ups', 'Hygienic recovery beds and first-aid treatment stations', 'Direct protocol linkage with leading city hospitals'],
    specs: {
      capacity: '6 Inpatient recovery beds',
      technology: 'Digital vitals monitoring, oxygen, emergency medical kits'
    },
    hotspot: { x: 80, y: 25 }
  },
  {
    id: 'yoga-hall',
    name: 'Serene Yoga & Mindful Meditation Sanctuary',
    category: 'Wellness',
    shortDesc: 'Spacious hall for daily pranayama, yoga asanas, mental poise, and mindfulness drills.',
    fullDesc: 'Balancing academic rigor with inner tranquility, the Yoga Hall provides a serene, airy space where students practice daily yoga postures, breathing exercises, and meditation under the guidance of certified yoga gurus, enhancing concentration and emotional resilience.',
    image: '/assets/infra/yoga_hall.jpg',
    features: ['Spacious polished wooden flooring and natural airflow', 'Daily guided yoga and Surya Namaskar routines', 'Pranayama breathing techniques for memory and stress relief', 'Celebration of International Day of Yoga and state tournaments'],
    specs: {
      capacity: '100 Practitioners concurrent',
      technology: 'Ambient acoustic system for guided meditation'
    },
    hotspot: { x: 70, y: 35 }
  },
  {
    id: 'early-years-play',
    name: 'Kindergarten & Early Years Adventure Play Zone',
    category: 'Community',
    shortDesc: 'Safe, rubberized outdoor and indoor play area crafted for motor and social skill discovery.',
    fullDesc: 'Tailored for our youngest learners in Pre-KG, LKG, and UKG, the Early Years Play Zone features colourful, child-safe climbing structures, slides, ball pits, and sensory sandboxes. Cushioned impact-absorbing flooring and attentive childminders ensure endless joy with absolute safety.',
    image: '/assets/infra/kids_play_area.jpg',
    features: ['Non-toxic, rounded child-safe play apparatus', 'Cushioned rubber safety flooring throughout', 'Sensory motor development toys and balance bridges', 'Constant attentive supervision by dedicated ayahs and teachers'],
    specs: {
      capacity: '80 Kindergarten children',
      technology: 'UV-shielded play canopies & sanitized ball zones'
    },
    hotspot: { x: 15, y: 60 }
  },
  {
    id: 'transport-fleet',
    name: 'Safe Fleet Transport with Real-Time GPS Tracking',
    category: 'Community',
    shortDesc: 'Fleet of secure school buses covering Greater Chennai and Thiruvallur with live app tracking.',
    fullDesc: 'ABS operates a comprehensive, reliable transport network of well-maintained school buses covering extensive routes across Thiruvallur, Avadi, Korattur, Ambattur, and surrounding residential suburbs. Equipped with GPS tracking, speed governors, and female attendants, child safety is paramount.',
    image: '/assets/infra/school_bus.jpg',
    features: ['Live GPS tracking accessible directly on parent mobile devices', 'Strict speed governor limits and first-aid kits on every bus', 'Female bus attendants on all routes for student care', 'Experienced, police-verified drivers with clean safety records'],
    specs: {
      capacity: 'Full regional suburban coverage',
      technology: 'Real-time GPS telemetry & emergency SOS integration'
    },
    hotspot: { x: 88, y: 70 }
  },
  {
    id: 'safety-security',
    name: '24/7 CCTV Surveillance & Controlled Campus Access',
    category: 'Community',
    shortDesc: '100% CCTV perimeter coverage, gated biometric security, and comprehensive child protection.',
    fullDesc: 'A secure learning sanctuary is our highest commitment. Every gate, corridor, playground, and common area across all five ABS campuses is monitored 24/7 by high-definition CCTV cameras. Trained security personnel and visitor verification protocols ensure an impregnable, secure environment.',
    image: '/assets/infra/safety_security.jpg',
    features: ['100% CCTV coverage of gates, corridors, and campus boundaries', 'Dedicated security control rooms with live feed monitoring', 'Strict visitor badge verification and parent pickup authorization', 'Comprehensive fire safety equipment, hydrants, and evacuation plans'],
    specs: {
      capacity: '100% Campus coverage',
      technology: 'HD IP-CCTV cameras, biometric gates & emergency alarms'
    },
    hotspot: { x: 50, y: 15 }
  },
  {
    id: 'clobas-portal',
    name: 'CLOBAS Parent App & Digital School Portal',
    category: 'Community',
    shortDesc: 'Seamless digital communication connecting parents with daily updates, attendance, and fees.',
    fullDesc: 'Powered by the CLOBAS smart school platform, parents have instant access to their child’s academic journey via iOS and Android apps. View real-time attendance, homework assignments, examination results, timetable updates, circulars, and make secure online fee payments.',
    image: '/assets/infra/clobas_parent_app.png',
    features: ['Instant push notifications for attendance and homework', 'Digital report cards, progress analytics, and exam schedules', 'Secure online fee payment with instant digital receipts', 'Direct messaging channel with teachers and administration'],
    specs: {
      capacity: 'All 3,000+ enrolled families',
      technology: 'Cloud-based CLOBAS ERP, iOS & Android mobile apps'
    },
    hotspot: { x: 50, y: 80 }
  }
];

export interface CampusStat {
  label: string;
  value: string;
  description: string;
}

export const campusStats: CampusStat[] = [
  { label: 'Total Campuses', value: '5 Campuses', description: 'Across Greater Chennai & Thiruvallur' },
  { label: 'Learning Spaces', value: '150+ Classrooms', description: 'Equipped with Interactive Smart Panels' },
  { label: 'Books & Resources', value: '45,000+ Volumes', description: 'Print books, journals & digital archives' },
  { label: 'Safety & Transport', value: '100% CCTV & GPS', description: 'Continuous surveillance & bus telemetry' }
];
