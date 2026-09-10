import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { InteractiveCampusMap } from '../../components/campus/InteractiveCampusMap';
import { campusStats } from '../../data/campus';
import { fiveSchoolsData } from '../../data/schoolsData';
import { 
  Sun, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  ShieldCheck, 
  Trophy, 
  Palette, 
  Cpu, 
  BookOpen, 
  Phone, 
  ExternalLink 
} from 'lucide-react';

export const CampusOverview: React.FC = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      
      <PageHeader
        badge="25-Acre Masterplan"
        title="An Architectural Masterpiece for Modern Learning"
        tagline="Explore sustainable, light-filled educational pavilions, specialized research laboratories, and Olympic-grade athletic grounds across our five campuses."
        breadcrumbs={[{ label: 'Campus Overview' }]}
        actions={
          <Link
            to="/book-a-visit"
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Campus Tour</span>
          </Link>
        }
      />

      {/* 1. Campus Stats Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {campusStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card text-center space-y-2"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                {stat.label}
              </div>
              <p className="text-[11px] text-slate-600 font-medium">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OUR FIVE CAMPUSES SHOWCASE */}
      {/* ========================================================================= */}
      <section id="campuses" data-anchor="campuses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-amber-700" />
            <span>Five Campuses · One Vision</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Our Five World-Class Campuses
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Strategically located across Chennai and Thiruvallur, each campus provides specialized facilities, lush green environments, and state-of-the-art learning infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fiveSchoolsData.map((school, i) => (
            <div
              key={school.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={school.image}
                  alt={school.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 shadow-sm">
                    Campus 0{i + 1}
                  </span>
                </div>
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-slate-800 border border-slate-200">
                    {school.category}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-slate-950 group-hover:text-amber-700 transition-colors">
                    {school.name}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {school.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate text-[11px]">{school.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="text-[11px] font-medium">{school.phone[0]}</span>
                  </div>
                </div>

                <a
                  href={school.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 hover:bg-amber-400 hover:text-slate-950 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Explore Campus</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SMART LABS & INFRASTRUCTURE */}
      {/* ========================================================================= */}
      <section id="learning-spaces" data-anchor="learning-spaces" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-blue-700" />
            <span>Academic Architecture</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Smart Labs & Learning Spaces
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            From smart digital classrooms to composite discovery laboratories, every square foot is optimized for deep focus, conceptual visualization, and empirical research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Smart Digital Classrooms',
              desc: 'High-definition interactive touch panels, acoustic isolation, and multimedia projection systems for immersive concept delivery.',
              image: '/assets/infra/smart_classroom.jpg',
              points: ['Interactive Smart Boards', 'Ergonomic Seating', 'Climate Controlled Comfort']
            },
            {
              title: 'Advanced Science & Discovery Labs',
              desc: 'Dedicated Physics, Chemistry, Biology, and Composite STEM labs fully compliant with national CBSE research standards.',
              image: '/assets/infra/science_lab.jpg',
              points: ['Modern Bunsen & Chemical Workstations', 'Optical Microscopy Suites', 'Empirical Safety Hoods']
            },
            {
              title: 'Central Knowledge Commons',
              desc: 'Curated repository containing over 45,000 physical volumes, digital JSTOR subscriptions, quiet research carrels, and discussion booths.',
              image: '/assets/infra/library.jpg',
              points: ['45,000+ Printed Titles', 'Digital Journal Databases', 'Socratic Discussion Lounges']
            }
          ].map((facility, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img src={facility.image} alt={facility.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-slate-950">{facility.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{facility.desc}</p>
                </div>
                <div className="space-y-1.5 pt-3 border-t border-slate-100">
                  {facility.points.map((pt, pi) => (
                    <div key={pi} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="font-medium">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SPORTS & ATHLETICS PAVILION */}
      {/* ========================================================================= */}
      <section id="sports" data-anchor="sports" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-amber-700" />
            <span>Athletic Distinction</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Sports & Athletics Pavilion
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Expansive grounds and Olympic-standard sports facilities to instill stamina, disciplined teamwork, and sportsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-card">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-slate-950">Multi-Sport Championship Grounds</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Featuring professional cricket nets, multi-court basketball pavilion, volleyball arenas, badminton halls, and track & field grounds. Guided by NIS-certified coaches who prepare students for inter-school, zonal, and national championships.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {['Standard Cricket Nets', 'Basketball Court Pavilion', 'Volleyball & Badminton', 'Athletics & Fitness Track'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-video shadow-md border border-slate-200">
              <img src="/assets/infra/sports_ground.jpg" alt="ABS Sports Pavilion" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ARTS & CREATIVITY STUDIOS */}
      {/* ========================================================================= */}
      <section id="arts" data-anchor="arts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold uppercase tracking-wider">
            <Palette className="w-3.5 h-3.5 text-purple-700" />
            <span>Creative Courage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Arts & Creativity Studios
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Dedicated spaces designed to unlock creative expression, theatrical performance, orchestral harmony, and visual mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-4">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-4">
              <img src="/assets/infra/music_studio.jpg" alt="Music & Instrumental Suites" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-950">Music, Dance & Instrumental Suites</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Acoustically treated sound studios with Indian classical instruments (mridangam, veena, tabla) and Western orchestral instruments (violin, keyboards, drums).
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-4">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-4">
              <img src="/assets/infra/art_studio.jpg" alt="Fine Arts & Ceramics Atelier" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-950">Fine Arts & Design Atelier</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Expansive, naturally lit art ateliers equipped with easels, clay pottery wheels, sculpture benches, and exhibition display galleries.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. SAFETY & 100% CCTV SURVEILLANCE */}
      {/* ========================================================================= */}
      <section id="safety" data-anchor="safety" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Uncompromised Protection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Safety, Security & 100% CCTV Surveillance
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            The safety and physical wellbeing of every student is our foremost sacred responsibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: '100% CCTV Campus Coverage',
              desc: 'Over 150 high-definition cameras monitored 24/7 from a central security control room covering corridors, gates, and perimeters.',
              icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />
            },
            {
              title: 'GPS-Tracked Safe Transport',
              desc: 'Dedicated fleet of modern school buses equipped with speed governors, CCTV surveillance, female attendants, and real-time parent app tracking.',
              icon: <Building2 className="w-6 h-6 text-blue-600" />
            },
            {
              title: 'Campus Health & Medical Clinic',
              desc: 'Resident certified nursing staff, pediatric emergency protocols, annual health checkups, and tie-ups with nearby multi-specialty hospitals.',
              icon: <CheckCircle2 className="w-6 h-6 text-rose-600" />
            }
          ].map((sec, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                {sec.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-950">{sec.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{sec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. INTERACTIVE CAMPUS MAP */}
      {/* ========================================================================= */}
      <section id="map" data-anchor="map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Explore Locations</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Interactive Campus Map & Virtual Tour
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Select any hotspot on the map below to discover facility photos, capacities, and campus landmarks.
          </p>
        </div>

        <InteractiveCampusMap />
      </section>

    </div>
  );
};
