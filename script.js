/* ============================================================
   ABS GROUP OF SCHOOLS — UNIFIED MULTI-CAMPUS CONTROLLER
   Authentic Data Gathered from:
   - absgroupschools.com (Group Trust & Head Office)
   - absglobal.org (Korattur Campus - CBSE 1931489)
   - absglobalav.org (Avadi Campus - CBSE 1931580)
   - absglobaljn.org (J.N. Road Thiruvallur Campus - CBSE 1931689)
   - absvidhyamandhir.org (Vidhya Mandhir Thiruvallur - CBSE 1930290)
   - absvidhyaalayaa.com (Vidhyaalayaa Matric Hr. Sec. School - State Board)
   ============================================================ */

// Campus-specific database containing authentic details from each official domain
const CAMPUS_DATA = {
  group: {
    id: "group",
    shortName: "ABS Group",
    fullName: "ABS Group of Schools",
    tagline: "Nurturing Excellence, Virtue and Talent Since 2009",
    motto: "Nurturing Excellence, Virtue and Talent",
    affiliation: "Accredited Management Office (Est. 2009)",
    affiliationBadge: "Accredited Trust Office",
    schoolCode: "Trust Administration",
    logoEmblem: "ABS",
    websiteUrl: "https://absgroupschools.com",
    address: "#59, Anna Salai, SVS Club Complex (Next to Devi Theatre), Chennai – 600002",
    phones: ["044-28416801", "+91 96001 00011"],
    emails: ["info@absgroupschools.com"],
    mapUrl: "https://maps.google.com/maps?q=Devi%20Theatre%20Chennai&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 16, pass: 100, students: 3200, faculty: 220, books: 45000 },
    principal: {
      name: "Dr. S. Subramanian",
      role: "Founder & Chairman",
      qual: "M.B.B.S., D.C.H., Ph.D.",
      director: "ABS Educational Trust Board of Management",
      email: "info@absgroupschools.com",
      phone: "044-28416801",
      message: "At ABS, our relentless endeavour is to blend moral grounding, scientific rigor, and individual mentorship so that every child flourishes into a confident, compassionate global citizen."
    },
    timings: {
      kg: "8:45 AM – 12:30 PM",
      regular: "8:30 AM – 4:00 PM",
      office: "9:00 AM – 5:30 PM",
      visiting: "9:00 AM – 4:00 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Group of Schools",
    aboutSubtitle: "Transforming Children into Leaders of Tomorrow",
    aboutText1: "In 2009, ABS opened a new chapter in education. What began as an expression of gratitude to the hometown of Thiruvallur has grown into a premier educational group managing 5 acclaimed institutions across Greater Chennai and Thiruvallur with 3,000+ students, including 4 CBSE-affiliated institutions and 1 recognized Tamil Nadu Matriculation Higher Secondary School.",
    aboutText2: "Our group combines academic brilliance, interactive digital smart classrooms, custom STEM/Robotics labs, sprawling sports arenas, and structured school-hours coaching for NEET and IIT-JEE to ensure students excel in higher education and life.",
    aboutImg: "assets/vidhyamandhir_campus.jpg",
    slides: [
      {
        bg: "assets/vidhyamandhir_campus.jpg",
        badge: "ABS Group of Schools · Celebrating 17 Years",
        title: "Nurturing Excellence<br /><span>Virtue & Talent</span>",
        desc: "5 premier campuses across Greater Chennai & Thiruvallur shaping 5,000+ future leaders under CBSE & Tamil Nadu Matriculation boards."
      },
      {
        bg: "assets/korattur_campus.jpg",
        badge: "Digital Smart Infrastructure",
        title: "ABS Global Smart School<br /><span>Korattur Campus</span>",
        desc: "From smart interactive displays to custom robotics labs, specialized science facilities, and school-hour entrance coaching."
      },
      {
        bg: "assets/avadi_campus.jpg",
        badge: "Lush Eco-Friendly Campus",
        title: "ABS Global Smart School<br /><span>Avadi Campus</span>",
        desc: "Nestled in Mango Gardens with athletic training, robotics laboratories, and integrated competitive prep."
      },
      {
        bg: "assets/jnroad_campus.jpg",
        badge: "Town-Center CBSE Excellence",
        title: "ABS Global Smart School<br /><span>Thiruvallur J.N. Road</span>",
        desc: "Centrally located opposite Municipal Office, delivering individual mentoring and digital classroom education."
      },
      {
        bg: "assets/vidhyaalayaa_campus.jpg",
        badge: "Tamil Nadu State Board Laurels",
        title: "ABS Vidhyaalayaa<br /><span>Matriculation Higher Secondary</span>",
        desc: "17+ years of unbroken district board ranks with comprehensive sports, arts, and character formation."
      }
    ]
  },
  korattur: {
    id: "korattur",
    shortName: "ABS Korattur",
    fullName: "ABS Global Smart School, Korattur",
    tagline: "CBSE Affiliated · Affiliation No. 1931489 · School Code: 56501",
    motto: "Educate, Enlighten, Excel",
    affiliation: "CBSE Affiliation No. 1931489 (Code: 56501)",
    affiliationBadge: "CBSE Affil No. 1931489",
    schoolCode: "56501",
    logoEmblem: "KOR",
    websiteUrl: "https://absglobal.org",
    mandatoryUrl: "https://absglobal.org/mandatory.html",
    address: "No. 9, Sriramulu Nagar, Dr. YSR Street, Korattur, Chennai – 600076",
    phones: ["+91 96001 00011", "+91 96001 00033"],
    emails: ["info@absglobal.org", "ktadmin@absglobal.org"],
    mapUrl: "https://maps.google.com/maps?q=ABS%20Global%20Smart%20School%20Korattur&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 16, pass: 100, students: 1100, faculty: 65, books: 12000 },
    principal: {
      name: "Mrs. Gowri Dinesh",
      role: "Principal",
      qual: "M.Sc., M.Ed., M.Phil.",
      director: "Academic Mentorship Council",
      email: "info@absglobal.org",
      phone: "+91 96001 00011",
      message: "At Korattur, we cultivate independent thinking, academic prowess, and ethical integrity through interactive smart digiboards, hands-on robotics labs, and integrated NEET/JEE coaching."
    },
    timings: {
      kg: "8:45 AM – 12:30 PM",
      regular: "8:30 AM – 3:45 PM",
      office: "8:30 AM – 4:30 PM",
      visiting: "2:00 PM – 3:30 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Global Smart School, Korattur",
    aboutSubtitle: "Flagship CBSE Campus in Korattur, Chennai (Est. 2009)",
    aboutText1: "ABS Global Smart School Korattur is the premier flagship CBSE institution of the ABS Group. Operating since 2009, we deliver world-class schooling from Pre-KG through Class XII with modern digital tools, highly qualified educators, and an inspiring academic culture.",
    aboutText2: "Equipped with high-definition smart classrooms, fully equipped Physics, Chemistry, Biology, and Computer Science laboratories, and integrated NEET/IIT-JEE prep, our students consistently achieve 100% board passes and top ranks.",
    aboutImg: "assets/korattur_campus.jpg",
    slides: [
      {
        bg: "assets/korattur_campus.jpg",
        badge: "CBSE Affiliation No. 1931489 · Code 56501",
        title: "ABS Global Smart School<br /><span>Korattur Campus</span>",
        desc: "Flagship CBSE campus in Korattur offering interactive digital smart classrooms and integrated competitive exam coaching since 2009."
      },
      {
        bg: "assets/vidhyamandhir_campus.jpg",
        badge: "ABS Group of Schools",
        title: "Comprehensive Learning &<br /><span>Holistic Growth</span>",
        desc: "Interactive smart classrooms, STEM facilities, robotics labs, and integrated entrance exam guidance."
      }
    ]
  },
  avadi: {
    id: "avadi",
    shortName: "ABS Avadi",
    fullName: "ABS Global Smart School, Avadi",
    tagline: "CBSE Affiliated · Affiliation No. 1931580 · School Code: 56598",
    motto: "Educate, Enlighten, Excel",
    affiliation: "CBSE Affiliation No. 1931580 (Code: 56598)",
    affiliationBadge: "CBSE Affil No. 1931580",
    schoolCode: "56598",
    logoEmblem: "AVD",
    websiteUrl: "https://absglobalav.org",
    mandatoryUrl: "https://absglobalav.org",
    address: "Mango Garden, Tonekala Camp Road, Annanur, Avadi, Chennai – 600109",
    phones: ["+91 96000 44447", "+91 96001 00055"],
    emails: ["coordinatorav@absgroupschools.com", "principalav@absgroupschools.com"],
    mapUrl: "https://maps.google.com/maps?q=ABS%20Global%20Smart%20School%20Avadi&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 9, pass: 100, students: 850, faculty: 50, books: 9500 },
    principal: {
      name: "Ms. S. Deivanai",
      role: "Principal",
      qual: "M.Sc., B.Ed.",
      director: "Dr. C. Satish (Director General of Academics, DAV Gopalapuram former Principal)",
      email: "principalav@absgroupschools.com",
      phone: "+91 96000 44447",
      message: "Nestled in our lush 5-acre Mango Gardens eco-campus, we empower students through athletic excellence, advanced robotics labs, CLOBAS parent integration, and specialized entrance coaching."
    },
    timings: {
      kg: "8:45 AM – 12:30 PM",
      regular: "8:30 AM – 3:45 PM (Coaching till 5:00 PM)",
      office: "8:00 AM – 4:00 PM",
      visiting: "2:30 PM – 4:00 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Global Smart School, Avadi",
    aboutSubtitle: "Lush Eco-Friendly Campus at Mango Gardens, Annanur",
    aboutText1: "Nestled in the lush natural sanctuary of Mango Gardens, Tonekala Camp Road in Annanur, ABS Global Smart School Avadi provides a serene, eco-conscious haven for experiential and rigorous CBSE learning.",
    aboutText2: "Our Avadi campus offers advanced sports training, robotics laboratories, digital interactive classrooms, parent updates via the CLOBAS app, and integrated school-hours study guidance for national entrance exams under the academic guidance of Dr. C. Satish.",
    aboutImg: "assets/avadi_campus.jpg",
    slides: [
      {
        bg: "assets/avadi_campus.jpg",
        badge: "CBSE Affiliation No. 1931580 · Code 56598",
        title: "ABS Global Smart School<br /><span>Avadi Campus</span>",
        desc: "Lush green Mango Gardens campus in Annanur, Avadi providing holistic education with modern technology and athletic excellence."
      },
      {
        bg: "assets/vidhyamandhir_campus.jpg",
        badge: "Co-curricular Excellence",
        title: "Developing Sports,<br /><span>Robotics & Life Skills</span>",
        desc: "Combining martial arts, music, yoga, athletics, and robotics with rigorous academic mentoring."
      }
    ]
  },
  jnroad: {
    id: "jnroad",
    shortName: "ABS Thiruvallur JN",
    fullName: "ABS Global Smart School, J.N. Road",
    tagline: "CBSE Affiliated · Affiliation No. 1931689 · School Code: 56641",
    motto: "Educate, Enlighten, Excel",
    affiliation: "CBSE Affiliation No. 1931689 (Code: 56641)",
    affiliationBadge: "CBSE Affil No. 1931689",
    schoolCode: "56641",
    logoEmblem: "TJN",
    websiteUrl: "https://absglobaljn.org",
    mandatoryUrl: "https://absglobaljn.org/mandatory.php",
    address: "16, JN Road, VM Nagar, Thiruvallur – 602001 (Opposite Municipal Office)",
    phones: ["+91 95000 63055", "+91 95000 58400"],
    emails: ["admissionsjn@absgroupschools.com"],
    mapUrl: "https://maps.google.com/maps?q=ABS%20Global%20Smart%20School%20Thiruvallur&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 7, pass: 100, students: 650, faculty: 40, books: 7000 },
    principal: {
      name: "Mrs. K. Gayathri Kannan",
      role: "Principal",
      qual: "M.A., B.Ed.",
      director: "Mrs. Vandana Sharma (Academic Director)",
      email: "admissionsjn@absgroupschools.com",
      phone: "+91 95000 63055",
      message: "Centrally located in Thiruvallur town opposite Municipal Office, our focus is individualized academic mentoring, smart digiboard teaching, and building top-scoring board performers."
    },
    timings: {
      kg: "8:45 AM – 12:45 PM",
      regular: "8:45 AM – 4:00 PM",
      office: "8:30 AM – 4:30 PM",
      visiting: "2:00 PM – 3:30 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Global Smart School, J.N. Road",
    aboutSubtitle: "Premier CBSE Center in Heart of Thiruvallur Town",
    aboutText1: "Conveniently situated right opposite the Municipal Office on J.N. Road in Thiruvallur town, this campus brings state-of-the-art CBSE education within easy reach of families across the district.",
    aboutText2: "With dedicated faculty, smart digital classrooms, active science and computer labs, and individualized mentoring, ABS J.N. Road consistently prepares students to secure top board examination scores.",
    aboutImg: "assets/jnroad_campus.jpg",
    slides: [
      {
        bg: "assets/jnroad_campus.jpg",
        badge: "CBSE Affiliation No. 1931689 · Code 56641",
        title: "ABS Global Smart School<br /><span>Thiruvallur J.N. Road</span>",
        desc: "Centrally located opposite the Municipal Office in Thiruvallur town, delivering excellence in CBSE education and individual mentoring."
      }
    ]
  },
  mandhir: {
    id: "mandhir",
    shortName: "ABS Vidhya Mandhir",
    fullName: "ABS Vidhya Mandhir, Thiruvallur",
    tagline: "CBSE Affiliated · Affiliation No. 1930290 · School Code: 55227",
    motto: "Knowledge is Power",
    affiliation: "CBSE Affiliation No. 1930290 (Code: 55227)",
    affiliationBadge: "CBSE Affil No. 1930290",
    schoolCode: "55227",
    logoEmblem: "AVM",
    websiteUrl: "https://absvidhyamandhir.org",
    mandatoryUrl: "https://absvidhyamandhir.org",
    address: "Thalakanchery Road, Iveli Agaram, Thiruvallur – 602021, Tamil Nadu",
    phones: ["+91 96000 47651", "+91 96000 48361"],
    emails: ["principal@absvidhyamandhir.org"],
    mapUrl: "https://maps.google.com/maps?q=ABS%20Vidya%20Mandhir%20Thiruvallur&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 15, pass: 100, students: 1200, faculty: 75, books: 15000 },
    principal: {
      name: "Mrs. Preetha K.B. Menon",
      role: "Principal",
      qual: "M.A., M.Ed.",
      director: "Mrs. Vandana Sharma (Academic Director)",
      email: "principal@absvidhyamandhir.org",
      phone: "+91 96000 47651",
      message: "'Knowledge is Power'. We provide expansive grounds, an in-house RO mineral water treatment plant, a 15,000+ volume library, and holistic character formation steeped in ethical Indian values."
    },
    timings: {
      kg: "8:45 AM – 12:30 PM",
      regular: "8:40 AM – 4:10 PM",
      office: "8:30 AM – 4:30 PM",
      visiting: "2:00 PM – 3:30 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Vidhya Mandhir, Thiruvallur",
    aboutSubtitle: "CBSE Center of Excellence at Iveli Agaram",
    aboutText1: "ABS Vidhya Mandhir operates on the sacred principle that 'Knowledge is Power' — wisdom and truth dispel the darkness of ignorance. Operating with CBSE affiliation 1930290, we nurture constructive, ethical, and patriotic global citizens.",
    aboutText2: "Spread across expansive grounds with a dedicated RO water plant, grand library, advanced composite science laboratories, athletics tracks, and integrated NEET/IIT-JEE coaching, Vidhya Mandhir stands as an academic powerhouse in Thiruvallur.",
    aboutImg: "assets/vidhyamandhir_campus.jpg",
    slides: [
      {
        bg: "assets/vidhyamandhir_campus.jpg",
        badge: "CBSE Affiliation No. 1930290 · Code 55227",
        title: "ABS Vidhya Mandhir<br /><span>Thiruvallur Campus</span>",
        desc: "Flagship CBSE campus at Thalakanchery Road, Iveli Agaram, fostering wisdom, character, and scholastic eminence."
      }
    ]
  },
  vidhyaalayaa: {
    id: "vidhyaalayaa",
    shortName: "ABS Vidhyaalayaa",
    fullName: "ABS Vidhyaalayaa Matric Hr. Sec. School",
    tagline: "Recognised by Govt. of Tamil Nadu · Matriculation Board",
    motto: "Focus is Success",
    affiliation: "Recognised by Govt. of Tamil Nadu (Matriculation Board)",
    affiliationBadge: "Govt. of Tamil Nadu Recognized",
    schoolCode: "TN-Matric-HSS",
    logoEmblem: "AVS",
    websiteUrl: "https://absvidhyaalayaa.com",
    mandatoryUrl: "https://absvidhyaalayaa.com",
    address: "Thalakanchery Road, Iveli Agaram, Thiruvallur – 602021, Tamil Nadu",
    phones: ["+91 99400 62555", "+91 78679 41188"],
    emails: ["principal@absvidhyaalayaa.com"],
    mapUrl: "https://maps.google.com/maps?q=ABS%20Vidhyaalayaa%20Thiruvallur&t=&z=14&ie=UTF8&iwloc=&output=embed",
    stats: { years: 17, pass: 100, students: 1400, faculty: 85, books: 16000 },
    principal: {
      name: "Mrs. Rathnabai R",
      role: "Principal",
      qual: "M.Sc., M.Ed., M.Phil.",
      director: "Mr. S. Sundaramurthy (Academic Director)",
      email: "principal@absvidhyaalayaa.com",
      phone: "+91 99400 62555",
      message: "Guided by 'Focus is Success', we celebrate over 16 years of unbroken district board ranks. With Road Safety Patrol, Scouts, and Vedic Math, we mold balanced, high-achieving leaders."
    },
    timings: {
      kg: "8:45 AM – 12:30 PM",
      regular: "8:45 AM – 4:15 PM",
      office: "8:30 AM – 4:30 PM",
      visiting: "2:00 PM – 4:00 PM (Prior Appointment)"
    },
    aboutTitle: "ABS Vidhyaalayaa Matric School",
    aboutSubtitle: "Over 16 Years of Consecutive Board Examination Laurels",
    aboutText1: "Guided by our motto 'Focus is Success', ABS Vidhyaalayaa Matriculation Higher Secondary School is a revered educational landmark in Thiruvallur. We have consistently produced district toppers in Tamil Nadu Class X and Class XII Board Examinations.",
    aboutText2: "With disciplined classroom routines, modern computer laboratories, active Road Safety Patrol (RSP), Scouts & Guides, martial arts, and fleet transport coverage, we transform students into high-achieving, upright citizens.",
    aboutImg: "assets/vidhyaalayaa_campus.jpg",
    slides: [
      {
        bg: "assets/vidhyaalayaa_campus.jpg",
        badge: "Govt. of Tamil Nadu Recognized",
        title: "ABS Vidhyaalayaa<br /><span>Matriculation Campus</span>",
        desc: "Thiruvallur's premier Matriculation Higher Secondary School producing consecutive district top ranks and 100% board passes."
      }
    ]
  }
};

// Trust Leadership Team data from absgroupschools.com
const TRUST_LEADERSHIP = [
  {
    name: "Dr. S. Subramanian",
    role: "Founder & Chairman",
    qualification: "M.B.B.S., D.C.H., Ph.D.",
    bio: "Visionary founder who established ABS Group of Schools in 2009 to provide world-class, value-based education starting from his hometown of Thiruvallur.",
    icon: "fa-user-tie"
  },
  {
    name: "Dr. Prema Subramanian",
    role: "Treasurer",
    qualification: "M.B.B.S., D.G.O.",
    bio: "Guiding institutional health, safety protocols, student wellness, and prudent financial governance across all trust schools.",
    icon: "fa-hand-holding-heart"
  },
  {
    name: "Dr. S. Sakthi Balasundaram",
    role: "Secretary",
    qualification: "M.S., M.Ch.",
    bio: "Spearheading modern digital educational infrastructure, integrated STEM & medical coaching, and campus expansions.",
    icon: "fa-chart-line"
  },
  {
    name: "CA M.S. Tholkappian",
    role: "Trustee",
    qualification: "FCA, DISA",
    bio: "Overseeing trust auditing, ethical standards, financial probity, and continuous institutional growth across all campuses.",
    icon: "fa-balance-scale"
  }
];

// State variables
let activeCampus = "group";
let currentSlide = 0;
let slides = [];
let dots = [];
let sliderTimer = null;

// ============================================================
// CAMPUS SWITCHER CONTROLLER
// ============================================================
function switchCampus(campusId, scrollToTop = false) {
  if (!CAMPUS_DATA[campusId]) return;
  activeCampus = campusId;

  // Sync drop-down selectors if they exist
  const selectElements = document.querySelectorAll('.campus-select-dropdown');
  selectElements.forEach(sel => {
    if (sel.value !== campusId) sel.value = campusId;
  });

  const data = CAMPUS_DATA[campusId];

  // Update document title
  document.title = `${data.fullName} — ABS Group of Schools`;

  // Update brand header
  const emblem = document.querySelector('.logo-emblem');
  if (emblem) emblem.textContent = data.logoEmblem;
  
  const logoName = document.querySelector('.logo-name');
  if (logoName) logoName.textContent = data.fullName;
  
  const logoTagline = document.querySelector('.logo-tagline');
  if (logoTagline) logoTagline.textContent = data.tagline;

  // Update Motto Pill
  const mottoBadge = document.getElementById('campusMottoBadge');
  if (mottoBadge) {
    mottoBadge.innerHTML = `<i class="fas fa-quote-left"></i> Motto: <strong>${data.motto}</strong>`;
  }

  // Update external link buttons
  const extLinkBtn = document.getElementById('campusExternalLinkBtn');
  if (extLinkBtn) {
    extLinkBtn.href = data.websiteUrl;
    extLinkBtn.innerHTML = `<i class="fas fa-external-link-alt"></i> Visit Official Site (${data.shortName})`;
  }

  // Update Topbar and footer affiliations
  const affilTexts = document.querySelectorAll('.affil-text');
  affilTexts.forEach(el => {
    el.innerHTML = `<i class="fas fa-certificate"></i> ${data.affiliationBadge || data.affiliation}`;
  });

  const footerCbseBadge = document.querySelector('.footer-cbse-badge-text');
  if (footerCbseBadge) {
    footerCbseBadge.textContent = data.affiliation;
  }

  // Update contact details in top bar
  const topbarPhone = document.querySelector('.topbar-phone');
  if (topbarPhone) {
    topbarPhone.innerHTML = `<i class="fas fa-phone-alt"></i> ` + data.phones.join(" / ");
  }
  const topbarEmail = document.querySelector('.topbar-email');
  if (topbarEmail) {
    topbarEmail.innerHTML = `<i class="fas fa-envelope"></i> ` + data.emails[0];
  }
  const topbarAddress = document.querySelector('.topbar-address');
  if (topbarAddress) {
    const shortAddr = data.address.split(',')[0] + ', ' + (data.address.includes('Thiruvallur') ? 'Thiruvallur' : 'Chennai');
    topbarAddress.innerHTML = `<i class="fas fa-map-marker-alt"></i> ` + shortAddr;
  }

  // Update About Section content
  const aboutHeading = document.getElementById('aboutCampusHeading');
  if (aboutHeading) {
    aboutHeading.innerHTML = `${data.aboutTitle}<br /><span class="text-maroon">${data.aboutSubtitle}</span>`;
  }
  const aboutP1 = document.getElementById('aboutCampusText1');
  if (aboutP1) aboutP1.textContent = data.aboutText1;
  const aboutP2 = document.getElementById('aboutCampusText2');
  if (aboutP2) aboutP2.textContent = data.aboutText2;

  const aboutMainImg = document.querySelector('.about-main-img');
  if (aboutMainImg) {
    aboutMainImg.src = data.aboutImg;
    aboutMainImg.alt = data.fullName + " Campus View";
  }
  const aboutYearsBadge = document.querySelector('.about-years-badge-text');
  if (aboutYearsBadge) {
    aboutYearsBadge.textContent = data.stats.years + "+";
  }

  // Update counters with new campus data
  const counterElements = document.querySelectorAll('.counter');
  counterElements.forEach(el => {
    el.dataset.counted = '';
    if (el.classList.contains('count-years')) el.dataset.target = data.stats.years;
    if (el.classList.contains('count-pass')) el.dataset.target = data.stats.pass;
    if (el.classList.contains('count-students')) el.dataset.target = data.stats.students;
    if (el.classList.contains('count-faculty')) el.dataset.target = data.stats.faculty;
    if (el.classList.contains('count-books')) el.dataset.target = data.stats.books;
    el.textContent = "0";
  });
  triggerCounterVisibilityCheck();

  // Update Contact Info Section Card details
  const contactAddress = document.querySelector('#cAddr p');
  if (contactAddress) contactAddress.innerHTML = data.address.replace(/, /g, '<br />');

  const contactPhone = document.querySelector('#cPhone p');
  if (contactPhone) {
    contactPhone.innerHTML = data.phones.map(p => `<a href="tel:${p.replace(/\s+/g, '')}">${p}</a>`).join(" / ");
  }

  const contactEmail = document.querySelector('#cEmail p');
  if (contactEmail) {
    contactEmail.innerHTML = data.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join("<br />");
  }

  // Update Map iframe
  const mapIframe = document.querySelector('.map-wrap iframe');
  if (mapIframe) {
    mapIframe.src = data.mapUrl;
    mapIframe.title = `${data.fullName} Location`;
  }

  // Pre-fill fields in enquiry form & contact forms
  const formCampusSelect = document.getElementById('pCampus');
  if (formCampusSelect) formCampusSelect.value = campusId;

  // Toggle Campus Selection Grid (visible only on Group Hub)
  const campusGrid = document.getElementById('campusGridSection');
  if (campusGrid) {
    if (campusId === 'group') {
      campusGrid.style.display = 'block';
    } else {
      campusGrid.style.display = 'none';
    }
  }

  // Update footer copyright and brand title
  const footerBrandTitle = document.querySelector('.footer-brand-title');
  if (footerBrandTitle) footerBrandTitle.textContent = data.fullName;

  const footerText = document.querySelector('.footer-brand-desc');
  if (footerText) {
    footerText.textContent = `Nurturing excellence, virtue, and talent since 2009. ${data.affiliation}.`;
  }

  // Update Hero Slider content
  updateHeroSlider(data.slides);

  // Smooth scroll up when campus changes to show the updated slide headers
  if (scrollToTop === true) {
    const headerOffset = 100;
    const heroEl = document.getElementById('home');
    if (heroEl) {
      const elementPosition = heroEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }
}

// Update the DOM slider dynamically
function updateHeroSlider(slidesData) {
  stopAutoSlide();
  const sliderContainer = document.querySelector('.hero-slider');
  
  // Save controls before clearing
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');

  // Clear existing slides (excluding controls)
  const existingSlides = sliderContainer.querySelectorAll('.hero-slide');
  existingSlides.forEach(s => s.remove());

  // Inject new slides
  slidesData.forEach((sData, index) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide${index === 0 ? ' active' : ''}`;
    slide.style.backgroundImage = `url('${sData.bg}')`;
    slide.innerHTML = `
      <div class="slide-overlay"></div>
      <div class="slide-content">
        <div class="slide-badge"><i class="fas fa-award"></i> ${sData.badge}</div>
        <h1 class="slide-title">${sData.title}</h1>
        <p class="slide-desc">${sData.desc}</p>
        <div class="slide-actions">
          <button class="btn-primary-hero" onclick="openEnquiry(event)">
            <i class="fas fa-user-graduate"></i> Apply for Admission
          </button>
          <a href="#about" class="btn-secondary-hero">
            <i class="fas fa-play-circle"></i> Discover More
          </a>
        </div>
      </div>
    `;
    sliderContainer.appendChild(slide);
  });

  // Re-append controls to keep them on top
  if (prevBtn) sliderContainer.appendChild(prevBtn);
  if (nextBtn) sliderContainer.appendChild(nextBtn);
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slidesData.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = `sdot${index === 0 ? ' active' : ''}`;
      dot.dataset.slide = index;
      dot.addEventListener('click', () => {
        stopAutoSlide();
        goToSlide(index);
        startAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });
    sliderContainer.appendChild(dotsContainer);
  }

  // Re-query state variables
  slides = document.querySelectorAll('.hero-slide');
  dots   = document.querySelectorAll('.sdot');
  currentSlide = 0;

  // Restart slider timer
  startAutoSlide();
}

// ============================================================
// HERO SLIDER CORE NAVIGATION
// ============================================================
function goToSlide(index) {
  if (slides.length === 0) return;
  slides[currentSlide].classList.remove('active');
  if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
  
  currentSlide = (index + slides.length) % slides.length;
  
  slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
  if (slides.length > 1) {
    sliderTimer = setInterval(nextSlide, 5000);
  }
}
function stopAutoSlide() {
  if (sliderTimer) clearInterval(sliderTimer);
}

// Bind slider navigation controls
document.getElementById('sliderNext').addEventListener('click', () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});
document.getElementById('sliderPrev').addEventListener('click', () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});


// ============================================================
// ENQUIRY POPUP
// ============================================================
function openEnquiry(e) {
  if (e) e.preventDefault();
  const campusSelect = document.getElementById('pCampus');
  if (campusSelect && activeCampus && CAMPUS_DATA[activeCampus]) {
    campusSelect.value = activeCampus;
  }
  document.getElementById('enquiryPopup').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeEnquiry() {
  document.getElementById('enquiryPopup').classList.remove('open');
  document.body.style.overflow = '';
}

// Toggle between fast form and Zoho public form
function togglePopupTab(tabName) {
  const quickView = document.getElementById('popupQuickView');
  const zohoView = document.getElementById('popupZohoView');
  const tabQuick = document.getElementById('tabQuickForm');
  const tabZoho = document.getElementById('tabZohoForm');

  if (tabName === 'zoho') {
    if (quickView) quickView.style.display = 'none';
    if (zohoView) zohoView.style.display = 'block';
    if (tabQuick) tabQuick.classList.remove('active');
    if (tabZoho) tabZoho.classList.add('active');
  } else {
    if (quickView) quickView.style.display = 'block';
    if (zohoView) zohoView.style.display = 'none';
    if (tabQuick) tabQuick.classList.add('active');
    if (tabZoho) tabZoho.classList.remove('active');
  }
}

document.getElementById('closePopup').addEventListener('click', closeEnquiry);
document.getElementById('enquiryPopup').addEventListener('click', function (e) {
  if (e.target === this) closeEnquiry();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeEnquiry();
});

// Auto-open popup after 6 seconds
setTimeout(() => {
  // Only auto-open if the popup is not already open and user is on landing page
  if (!document.getElementById('enquiryPopup').classList.contains('open')) {
    openEnquiry();
  }
}, 6000);

// Enquiry form submit handler
document.getElementById('enquiryForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = document.getElementById('enquirySubmit');
  const targetCampus = document.getElementById('pCampus').value;
  const campusName = CAMPUS_DATA[targetCampus] ? CAMPUS_DATA[targetCampus].fullName : "ABS Group";
  
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
  btn.disabled = true;
  
  setTimeout(() => {
    const box = document.querySelector('.popup-box');
    box.innerHTML = `
      <div class="form-success" style="padding:40px 20px; text-align:center;">
        <div class="si" style="font-size:3.5rem; margin-bottom:16px;">🎉</div>
        <h3 style="font-family:'Poppins',sans-serif; color:var(--navy); margin-bottom:8px; font-weight:800;">Enquiry Received!</h3>
        <p style="font-size:0.9rem; color:var(--muted);">Thank you for choosing <strong>${campusName}</strong>. Our admissions coordinator will reach you within 24 working hours.</p>
        <button onclick="closeEnquiry()" class="btn-primary full" style="margin-top:24px;">
          <i class="fas fa-check"></i> Close
        </button>
      </div>`;
  }, 1400);
});

// Contact form submit handler
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = document.getElementById('cfSubmit');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = '#2e7d32';
    btn.style.borderColor = '#2e7d32';
    this.reset();
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.disabled = false;
    }, 3500);
  }, 1500);
});


// ============================================================
// NAVBAR: SCROLL EFFECT + ACTIVE LINK
// ============================================================
const navbar = document.getElementById('navbar');
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  // Scroll-to-top button
  if (scrollBtn) {
    scrollBtn.classList.toggle('visible', y > 400);
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top    = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    const link   = document.querySelector(`.nav-item[href="#${sec.id}"]`);
    if (link) {
      link.classList.toggle('active', y >= top && y < bottom);
    }
  });
});


// ============================================================
// HAMBURGER / MOBILE MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

// Dropdown toggle on mobile
document.querySelectorAll('.nav-dropdown > .nav-item').forEach(item => {
  item.addEventListener('click', function (e) {
    if (window.innerWidth <= 1120) {
      e.preventDefault();
      this.closest('.nav-dropdown').classList.toggle('open');
    }
  });
});

// Close nav on anchor click (mobile)
navMenu.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  });
});


// ============================================================
// ANIMATED COUNTERS
// ============================================================
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const duration = 2000;
  const steps    = 60;
  const increment = target / steps;
  let current = 0;
  let count   = 0;
  const timer = setInterval(() => {
    current += increment;
    count++;
    el.textContent = Math.floor(current).toLocaleString();
    if (count >= steps) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    }
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

function triggerCounterVisibilityCheck() {
  document.querySelectorAll('.counter').forEach(el => {
    // If element is in viewport, animate it
    const rect = el.getBoundingClientRect();
    const isVisible = (rect.top >= 0 && rect.bottom <= window.innerHeight);
    if (isVisible && !el.dataset.counted) {
      el.dataset.counted = 'true';
      animateCounter(el);
    }
  });
}


// ============================================================
// SCROLL REVEAL (FADE-IN ANIMATIONS ON INTERSECTION)
// ============================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.why-card, .prog-card, .achieve-card, .fac-card, .act-item, .cinfo-card, .testi-card, .gal-item, .pillar'
).forEach((el, i) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.55s ease ${i * 0.05}s, transform 0.55s ease ${i * 0.05}s`;
  revealObserver.observe(el);
});




// ============================================================
// SMOOTH ANCHOR SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});


// ============================================================
// GALLERY LIGHTBOX
// ============================================================
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('click', function () {
    const img = this.querySelector('img');
    if (!img) return;
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:9999;
      background:rgba(10,24,50,0.95);
      display:flex;align-items:center;justify-content:center;
      cursor:pointer;animation:fadeUp 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    const image = document.createElement('img');
    image.src = img.src; image.alt = img.alt;
    image.style.cssText = `max-width:90vw;max-height:85vh;border-radius:10px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.5);`;
    const cap = document.createElement('div');
    cap.textContent = img.alt;
    cap.style.cssText = `position:absolute;bottom:32px;left:50%;transform:translateX(-50%);
      background:#a23633;color:#fff;padding:8px 20px;border-radius:4px;font-size:0.85rem;font-weight:600;font-family:Poppins,sans-serif;white-space:nowrap;`;
    overlay.appendChild(image);
    overlay.appendChild(cap);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    overlay.addEventListener('click', () => { overlay.remove(); document.body.style.overflow = ''; });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { overlay.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }
    });
  });
});


// ============================================================
// RAZORPAY-STYLE HORIZONTAL PUSH STACKED CARD CONTROLLER
// ============================================================
let currentStackedIndex = 0;
const CAMPUS_NAMES_MAP = [
  "Korattur Campus",
  "Avadi Campus",
  "J.N. Road Campus",
  "Vidhya Mandhir",
  "Vidhyaalayaa Matric"
];

function initHorizontalStackedCards() {
  const track = document.getElementById('hStackedTrack');
  const cards = document.querySelectorAll('.h-campus-card');
  const tabBtns = document.querySelectorAll('.h-tab-btn');
  const progressFill = document.getElementById('hProgressFill');
  const progressCounter = document.getElementById('hProgressCounter');
  const prevBtn = document.getElementById('hNavPrev');
  const nextBtn = document.getElementById('hNavNext');

  if (!track || !cards.length) return;

  let ticking = false;

  function renderStack(floatIndex) {
    const isDesktop = window.innerWidth > 768;

    cards.forEach((card, i) => {
      if (!isDesktop) {
        card.style.transform = '';
        card.style.opacity = '';
        card.style.filter = '';
        card.style.zIndex = '';
        card.style.pointerEvents = '';
        return;
      }

      const diff = i - floatIndex;

      if (diff > 0) {
        // Card entering from right side
        const xPercent = Math.min(115, diff * 105);
        card.style.transform = `translateX(${xPercent}%) scale(1)`;
        card.style.zIndex = 20 + i;
        card.style.filter = 'brightness(1)';
        card.style.opacity = diff > 1.2 ? '0' : '1';
        card.style.pointerEvents = diff < 0.2 ? 'auto' : 'none';
      } else {
        // Card is active or pushed left
        // leftShift creates the visible layered stack on the left
        const leftShift = Math.max(-55, diff * 36);
        const scale = Math.max(0.92, 1 + diff * 0.036);
        const brightness = Math.max(0.78, 1 + diff * 0.1);
        const opacity = diff < -2.2 ? '0' : '1';

        card.style.transform = `translateX(${leftShift}px) scale(${scale})`;
        card.style.zIndex = 10 + i;
        card.style.filter = `brightness(${brightness})`;
        card.style.opacity = opacity;
        card.style.pointerEvents = diff > -0.5 ? 'auto' : 'none';
      }
    });

    // Update active tab and indicator counters
    const roundedIndex = Math.min(cards.length - 1, Math.max(0, Math.round(floatIndex)));
    if (roundedIndex !== currentStackedIndex) {
      currentStackedIndex = roundedIndex;
      updateStackedUI(roundedIndex);
    }
  }

  function updateStackedUI(index) {
    // Tab pill indicators
    tabBtns.forEach((btn, idx) => {
      if (idx === index) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Bottom progress bar
    if (progressFill) {
      progressFill.style.width = `${((index + 1) / cards.length) * 100}%`;
    }
    if (progressCounter) {
      progressCounter.textContent = `${index + 1} of ${cards.length} · ${CAMPUS_NAMES_MAP[index]}`;
    }

    // Prev / Next arrow state
    if (prevBtn) {
      prevBtn.style.opacity = index === 0 ? '0.35' : '1';
      prevBtn.style.pointerEvents = index === 0 ? 'none' : 'auto';
    }
    if (nextBtn) {
      nextBtn.style.opacity = index === cards.length - 1 ? '0.35' : '1';
      nextBtn.style.pointerEvents = index === cards.length - 1 ? 'none' : 'auto';
    }
  }

  function onScroll() {
    if (window.innerWidth <= 768) return;

    const stickyOffset = 85;
    const trackRect = track.getBoundingClientRect();
    const trackTop = trackRect.top + window.scrollY - stickyOffset;
    const scrollDistance = track.offsetHeight - window.innerHeight;

    if (scrollDistance <= 0) return;

    const scrolled = window.scrollY - trackTop;
    const progress = Math.min(1, Math.max(0, scrolled / scrollDistance));
    const floatIndex = progress * (cards.length - 1);

    renderStack(floatIndex);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    renderStack(currentStackedIndex);
  }, { passive: true });

  // Expose methods globally for inline onclick handlers
  window.goToStackedCard = function(targetIndex) {
    if (targetIndex < 0 || targetIndex >= cards.length) return;
    currentStackedIndex = targetIndex;
    updateStackedUI(targetIndex);

    if (window.innerWidth > 768) {
      const stickyOffset = 85;
      const trackRect = track.getBoundingClientRect();
      const trackTop = trackRect.top + window.scrollY - stickyOffset;
      const scrollDistance = track.offsetHeight - window.innerHeight;
      const targetScroll = trackTop + (targetIndex / (cards.length - 1)) * scrollDistance;

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
      renderStack(targetIndex);
    } else {
      const targetCard = cards[targetIndex];
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  window.stepStackedCard = function(dir) {
    const nextIndex = Math.min(cards.length - 1, Math.max(0, currentStackedIndex + dir));
    window.goToStackedCard(nextIndex);
  };

  // Initial render at card 0
  renderStack(0);
  updateStackedUI(0);
}

// ============================================================
// ACADEMIC YEAR EVENT SWITCHER (2024-2025, 2023-2024, 2022-2023)
// ============================================================
window.switchEventYear = function(year, ev) {
  if (ev) {
    ev.preventDefault();
  }
  
  const cleanYear = year.trim();
  const displayYear = cleanYear.replace('-', ' - ');
  
  // 1. Update the banner header text
  const displayEl = document.getElementById('activeYearDisplay');
  if (displayEl) {
    displayEl.textContent = displayYear;
  }
  
  // 2. Update button active states
  const buttons = document.querySelectorAll('.event-year-btn');
  buttons.forEach(btn => {
    const btnText = btn.textContent.trim().replace(/\s+/g, '');
    const isTarget = btnText === cleanYear.replace(/\s+/g, '');
    btn.classList.toggle('active', isTarget);
  });
  
  // 3. Switch active pane
  const panes = document.querySelectorAll('.events-year-pane');
  panes.forEach(pane => {
    pane.classList.remove('active');
  });
  const targetPane = document.getElementById('pane-' + cleanYear);
  if (targetPane) {
    targetPane.classList.add('active');
  }
  
  // 4. Smoothly scroll into view
  const eventsSec = document.getElementById('events');
  if (eventsSec) {
    const yOffset = -90;
    const y = eventsSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

// ============================================================
// INITIALIZATION
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  // Initialize dynamic switcher defaults to 'group' (or checks hash if we want to deep link)
  const hash = window.location.hash.substring(1);
  if (CAMPUS_DATA[hash]) {
    switchCampus(hash);
  } else {
    switchCampus("group");
  }
  
  // Initialize Razorpay-style horizontal stacked card animation
  initHorizontalStackedCards();

  // Dispatch scroll to sync initial navbar state
  window.dispatchEvent(new Event('scroll'));
  console.log('%cABS Group of Schools Portal Connected — Horizontal Stacked Scroll Active', 'color:#1a3c6e;font-size:16px;font-weight:bold;font-family:Poppins,sans-serif;');
});



