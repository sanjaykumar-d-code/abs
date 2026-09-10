import { SchoolEvent } from '../types';

export const schoolEvents: SchoolEvent[] = [
  {
    id: 'annual-day-celebration',
    title: 'Grand Annual Day Extravaganza & Cultural Symphony',
    date: '2026-11-28',
    formattedDate: 'Saturday, November 28, 2026',
    time: '04:30 PM - 08:30 PM',
    location: 'ABS Grand Auditorium & Open-Air Amphitheatre',
    category: 'Arts',
    excerpt: 'A magnificent evening of classical drama, fusion symphonies, dance choreography, and annual scholastic awards.',
    description: 'The ABS Annual Day is our flagship cultural showcase uniting students from Kindergarten through Class XII. The event features traditional invocations, multi-genre theatrical performances, choir presentations, and the prestigious award ceremony honouring academic toppers, sports stars, and model citizens before a distinguished chief guest.',
    image: '/assets/events/annual_day_2022.jpg',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 85
  },
  {
    id: 'independence-day-parade',
    title: 'Grand Independence Day Flag Hoisting & March Past',
    date: '2026-08-15',
    formattedDate: 'Saturday, August 15, 2026',
    time: '08:00 AM - 10:30 AM',
    location: 'Main Campus Parade Ground',
    category: 'Community',
    excerpt: 'Ceremonial tricolour unfurling, synchronized March Past by school houses, NCC squads, and patriotic melodies.',
    description: 'Commemorating India’s independence with utmost solemnity and pride. Features the ceremonial hoisting of the National Tricolour by the Chairman, inspection of the guard of honour, synchronized band parade by school houses, inspiring student orations in English and Tamil, and patriotic dance tributes.',
    image: '/assets/events/independence_2023.jpg',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'national-maths-day-expo',
    title: 'National Mathematics Day & Ramanujan Science Expo',
    date: '2026-12-22',
    formattedDate: 'Tuesday, December 22, 2026',
    time: '09:00 AM - 03:30 PM',
    location: 'Central Library & Innovation Lab Wings',
    category: 'Academic',
    excerpt: 'Hands-on mathematical exhibits, live Vedic calculation challenges, geometric model showcases, and quiz battles.',
    description: 'Celebrating the birth anniversary of mathematical genius Srinivasa Ramanujan. Students demonstrate dynamic working models, fractal art displays, Vedic math speed solving tricks, and engage in inter-campus quiz tournaments evaluated by visiting professors.',
    image: '/assets/events/maths_day_2023.jpg',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 120
  },
  {
    id: 'green-diwali-celebration',
    title: 'Eco-Conscious Green Diwali & Cultural Assembly',
    date: '2026-10-31',
    formattedDate: 'Saturday, October 31, 2026',
    time: '10:00 AM - 01:00 PM',
    location: 'Main School Pavilion',
    category: 'Community',
    excerpt: 'Traditional diya illumination, vibrant rangoli contests, sweet distribution, and message of eco-responsibility.',
    description: 'ABS celebrates the Festival of Lights with a committed focus on environmental preservation. Students light terracotta lamps, participate in flower rangoli competitions, present skits highlighting pollution-free festivities, and share festive greetings with compassion.',
    image: '/assets/events/green_diwali.jpg',
    isUpcoming: true,
    registrationRequired: false
  },
  {
    id: 'teachers-day-felicitation',
    title: 'Teachers Day Grand Felicitation & Student Council Takeover',
    date: '2026-09-05',
    formattedDate: 'Saturday, September 5, 2026',
    time: '09:00 AM - 02:00 PM',
    location: 'Auditorium & Classrooms',
    category: 'Community',
    excerpt: 'Honouring our dedicated educators with special cultural programs, heartfelt tributes, and pupil-teacher role reversals.',
    description: 'A day of heartfelt gratitude where Class XII senior student leaders assume teaching roles while educators are honoured with awards of excellence from the Chairman and Trust management for outstanding dedication to student mentorship.',
    image: '/assets/events/teachers_2023.jpg',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'international-yoga-day',
    title: 'International Day of Yoga Mass Demonstration',
    date: '2026-06-21',
    formattedDate: 'Sunday, June 21, 2026',
    time: '06:30 AM - 08:30 AM',
    location: 'Open Athletics Ground & Yoga Sanctuary',
    category: 'Sports',
    excerpt: 'Mass synchronized Surya Namaskar and yogic breathing performed by students, parents, and faculty at dawn.',
    description: 'Over 800 students assemble at sunrise in serene white attire to practice 108 rounds of Surya Namaskar, specialized balancing asanas, and pranayama under the guidance of certified yogis, promoting physical stamina and mental equilibrium.',
    image: '/assets/events/yoga_day_1.png',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'traditional-pongal-festival',
    title: 'Tamizhar Thirunaal   Traditional Pongal Harvest Fest',
    date: '2027-01-13',
    formattedDate: 'Wednesday, January 13, 2027',
    time: '08:30 AM - 12:30 PM',
    location: 'Rural Heritage Courtyard, Vidhyaalayaa Campus',
    category: 'Community',
    excerpt: 'Traditional earthen pot cooking of sweet Pongal, sugarcane rituals, Oyilattam folk dance, and bullock cart rides.',
    description: 'Dressed in traditional Veshti and Pattu Pavadai, students celebrate Tamil heritage, thanking nature, the Sun, and farmers. Features authentic outdoor cooking of sweet Pongal, energetic folk dances (Karagattam and Oyilattam), and traditional village game stalls.',
    image: '/assets/events/pongal_2022.jpg',
    isUpcoming: true,
    registrationRequired: false
  },
  {
    id: 'krishna-jayanthi-fest',
    title: 'Sri Krishna Jayanthi Tiny Tots Fancy Dress Carnival',
    date: '2026-08-28',
    formattedDate: 'Friday, August 28, 2026',
    time: '09:30 AM - 12:30 PM',
    location: 'Early Childhood Wing',
    category: 'Arts',
    excerpt: 'Pre-KG and Primary children dress as little Krishnas and Radhas with flute melodies, bhajans, and butter pots.',
    description: 'A delight for families as our youngest students dress in vibrant, ornate costumes depicting Lord Krishna and Radha. Features classical devotional music, storytelling, and delightful dahi-handi pot breaking celebrations.',
    image: '/assets/events/krishna_2023.jpg',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'inter-school-dance-fest',
    title: 'State Inter-School Classical & Folk Dance Gala',
    date: '2026-11-14',
    formattedDate: 'Saturday, November 14, 2026',
    time: '09:00 AM - 04:30 PM',
    location: 'Performing Arts Grand Auditorium',
    category: 'Arts',
    excerpt: 'Over 20 participating schools competing in Bharatanatyam, Kathak, and dynamic Indian folk dance categories.',
    description: 'An electrifying competitive showcase of rhythm, expression, and traditional attire. Renowned classical dancers judge junior and senior categories with trophies and certificates awarded to exceptional choreographies.',
    image: '/assets/events/dance_competition.jpg',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 60
  },
  {
    id: 'republic-day-celebration',
    title: 'Republic Day Parade & Constitutional Assembly',
    date: '2027-01-26',
    formattedDate: 'Tuesday, January 26, 2027',
    time: '08:00 AM - 10:00 AM',
    location: 'Main Sports Complex',
    category: 'Community',
    excerpt: 'Honouring the Constitution of India with march past, band salutes, and student debates on democratic values.',
    description: 'Ceremonial celebration featuring student pledge recitations, patriotic choir renditions, gymnastics displays, and insightful speeches on constitutional duties and nation-building.',
    image: '/assets/events/republic_2022.jpg',
    isUpcoming: true,
    registrationRequired: false
  },
  {
    id: 'educational-heritage-tour',
    title: 'Annual Experiential Learning & Heritage Field Tour',
    date: '2026-10-10',
    formattedDate: 'Saturday, October 10, 2026',
    time: '08:00 AM - 05:00 PM',
    location: 'Heritage Sites & Industrial Research Centers',
    category: 'Academic',
    excerpt: 'Off-campus educational excursion for secondary scholars visiting botanical reserves and science museums.',
    description: 'Hands-on contextual learning outside the classroom. Students observe industrial manufacturing processes, historical architectural monuments, and ecological reserves, documenting field reports for grading.',
    image: '/assets/events/educational_2022.jpg',
    isUpcoming: true,
    registrationRequired: true,
    seatsLeft: 45
  },
  {
    id: 'doctors-day-symposium',
    title: 'National Doctors Day Health Awareness & Felicitation',
    date: '2026-07-01',
    formattedDate: 'Wednesday, July 1, 2026',
    time: '10:00 AM - 01:00 PM',
    location: 'AV Conference Hall',
    category: 'Academic',
    excerpt: 'Special interaction with prominent pediatricians and medical alumni on nutrition, mental wellness, and medical careers.',
    description: 'Honouring medical heroes on National Doctors Day. Our Founder Chairman Dr. S. Subramanian and guest medical practitioners lead seminars on teen health, first-aid techniques, and pathways to clearing NEET.',
    image: '/assets/events/doctors_day_1.png',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'onam-celebration',
    title: 'Onam Cultural Fiesta & Giant Floral Pookkalam',
    date: '2026-09-12',
    formattedDate: 'Saturday, September 12, 2026',
    time: '09:00 AM - 01:00 PM',
    location: 'School Quadrangle',
    category: 'Community',
    excerpt: 'Intricate multi-tier fresh flower carpets created by students alongside traditional Thiruvathira dance performances.',
    description: 'Celebrating unity and cultural diversity with a vibrant fresh floral carpet competition. Students perform traditional dances, share traditional delicacies, and learn the heritage of the festival.',
    image: '/assets/events/onam_2023.png',
    isUpcoming: false,
    registrationRequired: false
  },
  {
    id: 'christmas-newyear-assembly',
    title: 'Christmas Peace & Goodwill Festival Assembly',
    date: '2026-12-23',
    formattedDate: 'Wednesday, December 23, 2026',
    time: '09:30 AM - 12:30 PM',
    location: 'Grand Auditorium',
    category: 'Arts',
    excerpt: 'School choir carols, nativity tableau, Santa Claus cheer, and holiday charitable gift donations.',
    description: 'Spreading the message of universal love, kindness, and charity. Students present choral harmonies, exchange thoughtful secret Santa gifts, and donate toys and winter supplies to local community shelters.',
    image: '/assets/events/xmas_2023.jpg',
    isUpcoming: true,
    registrationRequired: false
  }
];

export interface CalendarTerm {
  term: string;
  dates: string;
  keyDates: { date: string; event: string }[];
}

export const academicCalendarTerms: CalendarTerm[] = [
  {
    term: 'Term 1: Monsoon Semester (June - September)',
    dates: 'June 3, 2026 - September 26, 2026',
    keyDates: [
      { date: 'Jun 03', event: 'School Reopens for Academic Year 2026-2027' },
      { date: 'Jun 21', event: 'International Day of Yoga Demonstrations' },
      { date: 'Jul 01', event: 'National Doctors Day Felicitation & Health Camp' },
      { date: 'Aug 15', event: '79th Independence Day Ceremonial Parade' },
      { date: 'Aug 28', event: 'Sri Krishna Jayanthi Celebrations' },
      { date: 'Sep 05', event: 'Teachers Day Celebrations & Student Leadership Day' },
      { date: 'Sep 14', event: 'Term 1 Summative Assessment & Examination Block' }
    ]
  },
  {
    term: 'Term 2: Autumn & Winter Semester (October - December)',
    dates: 'October 5, 2026 - December 23, 2026',
    keyDates: [
      { date: 'Oct 05', event: 'Term 2 Begins & Gandhi Jayanti Special Assembly' },
      { date: 'Oct 31', event: 'Eco-Friendly Green Diwali Celebrations' },
      { date: 'Nov 14', event: 'Childrens Day Sports & Inter-School Dance Fest' },
      { date: 'Nov 28', event: 'ABS Grand Annual Day Cultural Symphony' },
      { date: 'Dec 22', event: 'National Mathematics Day & Ramanujan Expo' },
      { date: 'Dec 23', event: 'Christmas Peace Assembly & Winter Break Commences' }
    ]
  },
  {
    term: 'Term 3: Spring Board Exam Semester (January - April)',
    dates: 'January 4, 2027 - April 10, 2027',
    keyDates: [
      { date: 'Jan 04', event: 'School Resumes Post Winter Holidays' },
      { date: 'Jan 13', event: 'Traditional Tamizhar Thirunaal Pongal Celebration' },
      { date: 'Jan 26', event: 'Republic Day Parade & Constitutional Assembly' },
      { date: 'Feb 15', event: 'CBSE & Matric Class X / XII Board Examination Commencement' },
      { date: 'Mar 20', event: 'Annual Academic Exhibitions & Result Declarations' },
      { date: 'Apr 10', event: 'Annual Graduation Day & Summer Vacation Begins' }
    ]
  }
];

export interface PastEventHighlight {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
  image: string;
  attendees: string;
  highlights: string[];
}

export const pastEventHighlights: PastEventHighlight[] = [
  {
    id: 'annual-day-highlights',
    title: 'ABS Grand Annual Day Extravaganza',
    date: 'Annual Celebration',
    category: 'Cultural Arts',
    description: 'Over 2,500 parents and dignitaries witnessed an evening of theatrical drama, Carnatic choirs, and the annual student felicitation.',
    image: '/assets/events/annual_day_2022.jpg',
    attendees: '2,500+ Attendees',
    highlights: ['Key Highlights', 'Honours & Awards']
  },
  {
    id: 'independence-day-highlights',
    title: 'Ceremonial Independence Day Parade & March Past',
    date: 'National Celebration',
    category: 'Patriotic Heritage',
    description: 'Disciplined contingents marched to stirring brass band melodies with tricolour flag hoisting and orations.',
    image: '/assets/events/independence_2023.jpg',
    attendees: 'All Campuses',
    highlights: ['Key Highlights', 'Honours & Awards']
  },
  {
    id: 'pongal-harvest-highlights',
    title: 'Traditional Pongal Harvest Festival',
    date: 'Heritage Festival',
    category: 'Tamil Culture',
    description: 'Authentic earthen pot sweet Pongal preparation, Oyilattam folk dance, and rural community celebrations.',
    image: '/assets/events/pongal_2022.jpg',
    attendees: '1,800+ Families',
    highlights: ['Key Highlights', 'Honours & Awards']
  },
  {
    id: 'dance-competition-highlights',
    title: 'State Inter-School Dance Competition',
    date: 'State Level Meet',
    category: 'Fine Arts',
    description: 'Talented squads competed in Bharatanatyam, Kathak, and traditional folk dances, earning trophies.',
    image: '/assets/events/dance_competition.jpg',
    attendees: '35 Schools',
    highlights: ['Key Highlights', 'Honours & Awards']
  }
];
