import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  Building2, 
  Award, 
  Users, 
  Calendar, 
  CheckCircle2, 
  Compass, 
  ChevronRight,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  Globe,
  Quote,
  Palette,
  Trophy,
  Cpu
} from 'lucide-react';
import { academicDivisions } from '../data/academics';
import { journalArticles } from '../data/journal';
import { schoolEvents } from '../data/events';
import { leadershipTeam } from '../data/faculty';
import { testimonialsData } from '../data/testimonials';
import { InteractiveCampusMap } from '../components/campus/InteractiveCampusMap';
import { GradeCalculator } from '../components/widgets/GradeCalculator';
import { EventRSVPModal } from '../components/widgets/EventRSVPModal';
import { SchoolEvent } from '../types';

export const Home: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);

  const featuredArticle = journalArticles.find(a => a.featured) || journalArticles[0];
  const upcomingEvents = schoolEvents.filter(e => e.isUpcoming).slice(0, 3);

  const stats = [
    { value: '8 : 1', label: 'Student-to-Faculty Ratio', subtext: 'Personalized intellectual mentorship' },
    { value: '99.4%', label: 'University Placement', subtext: 'To premier global & national institutions' },
    { value: '25', label: 'Acres Lush Campus', subtext: 'Sustainable, collegiate-grade grounds' },
    { value: '100%', label: 'Inquiry-Led Pedagogy', subtext: 'From Early Years to Pre-University' },
  ];

  const pillars = [
    {
      title: 'Academic Distinction',
      description: 'Rigorous conceptual mastery, empirical laboratory investigations, and Socratic discourse from age 3 to 18.',
      icon: <GraduationCap className="w-6 h-6 text-amber-600" />,
      color: 'border-amber-200 bg-amber-50/50'
    },
    {
      title: 'Humanistic Ethics & Character',
      description: 'Nurturing empathetic leadership, personal integrity, and active global citizenship through purposeful community action.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      color: 'border-emerald-200 bg-emerald-50/50'
    },
    {
      title: 'Innovation & Maker Culture',
      description: 'Pioneering STEM, autonomous robotics, AI incubators, and rapid prototyping laboratories.',
      icon: <Cpu className="w-6 h-6 text-blue-600" />,
      color: 'border-blue-200 bg-blue-50/50'
    },
    {
      title: 'Symphonic & Visual Arts',
      description: 'Cultivating creative courage, orchestral discipline, and theatrical fluency in an 850-seat grand auditorium.',
      icon: <Palette className="w-6 h-6 text-purple-600" />,
      color: 'border-purple-200 bg-purple-50/50'
    }
  ];

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-amber-50/40 via-white to-slate-50 pt-8 pb-20 overflow-hidden">
        {/* Architectural Subtle Grid Background */}
        <div className="absolute inset-0 bg-subtle-mesh opacity-80 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Top Architectural Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-amber-300 shadow-xs text-amber-900 text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>A Premier International Education Brand</span>
          </div>

          {/* Official Core Motto */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-950 leading-[1.08] mb-6">
            <span className="block text-slate-900">EDUCATE.</span>
            <span className="block text-amber-500">ENLIGHTEN.</span>
            <span className="block text-slate-900">EXCEL.</span>
          </h1>

          {/* Sub-Statement */}
          <p className="font-sans text-lg sm:text-2xl md:text-3xl font-light text-slate-700 max-w-4xl mx-auto uppercase tracking-wide leading-relaxed mb-10">
            Where Curious Minds Become Confident Futures.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>EXPLORE ABS</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>

            <Link
              to="/apply"
              className="w-full sm:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>APPLY NOW</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Live Quick Banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-6 p-4 rounded-2xl bg-white/90 border border-slate-200 shadow-sm text-xs text-slate-600 max-w-3xl mx-auto">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span><strong>Admissions Open:</strong> Academic Year 2026–2027</span>
            </div>
            <span className="hidden sm:inline text-slate-300">•</span>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-500" />
              <span><strong>Next Open House:</strong> Saturday, October 24, 2026</span>
            </div>
            <Link to="/book-a-visit" className="text-amber-700 font-bold hover:underline flex items-center gap-1">
              <span>Book Tour</span> &rarr;
            </Link>
          </div>

        </div>
      </section>


      {/* 2. STATS & AT A GLANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all text-center space-y-2 group"
            >
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 group-hover:text-amber-600 transition-colors">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800">
                {stat.label}
              </div>
              <p className="text-xs text-slate-500 font-light">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* 3. SCHOOL INTRODUCTION & WHY ABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/70 border border-amber-300/60 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>An Aspirational Institution</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
              An Architectural Sanctuary for Lifelong Intellectual Discovery
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              At ABS, education is not a standardized conveyer belt; it is an intentional, 15-year developmental journey. We combine time-tested academic discipline with cutting-edge empirical research, modern Socratic seminars, and empathetic pastoral care.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              From our light-flooded Early Years studios to our collegiate pre-university research labs, every square foot of our 25-acre green campus is designed to foster agency, resilience, and genuine scholarly wonder.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Individualized 1:8 Faculty Mentorship',
                'Collegiate Research Laboratories',
                'Olympic-Standard Sports Arena',
                'Dedicated Global University Office'
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                to="/about/story"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
              <Link
                to="/about/leadership"
                className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800"
              >
                Meet Leadership &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="ABS Campus Scholars"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Class of 2026</span>
                <h4 className="font-serif text-xl font-bold">Where Curiosity Transcends The Classroom</h4>
                <p className="text-xs text-slate-300">Scholars collaborating on multi-disciplinary science and ethics seminars.</p>
              </div>
            </div>

            {/* Floating Quote Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <img
                  src={leadershipTeam[0].image}
                  alt="Dr. Elena Rostova"
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <p className="text-xs font-serif font-bold text-slate-900">&ldquo;We don&rsquo;t fill minds; we ignite them.&rdquo;</p>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Dr. Elena Rostova, Head of School</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 4. THE FOUR PILLARS */}
      <section className="bg-slate-50/70 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">The ABS Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Four Pillars of Educational Excellence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A balanced educational experience harmonizing intellectual vigor, character formation, technological pioneering, and artistic fluency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {p.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-950">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center text-xs font-bold uppercase tracking-wider text-amber-700 group-hover:text-amber-800">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 5. ACADEMIC JOURNEY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">The 15-Year Progression</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              The Academic Journey at ABS
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Each division is meticulously tailored to the developmental, cognitive, and social milestones of every age group.
            </p>
          </div>

          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800"
          >
            <span>View Full Curriculum Matrix</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {academicDivisions.map((div, i) => (
            <Link
              key={div.id}
              to={`/academics/${div.slug}`}
              className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={div.heroImage}
                  alt={div.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-slate-900 backdrop-blur-xs">
                    Phase 0{i + 1}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[11px] font-medium text-amber-300 block">{div.ageRange}</span>
                  <h3 className="font-serif text-lg font-bold text-white">{div.name}</h3>
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                    {div.gradeRange}
                  </span>
                  <p className="text-xs text-slate-600 line-clamp-3 mt-1 leading-relaxed">
                    {div.overview}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-amber-700">
                  <span>Explore Division</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </section>


      {/* 6. INTERACTIVE CAMPUS MAP PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">The Physical Campus</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
            25 Acres of Purpose-Built Infrastructure
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Click any interactive hotspot pin to inspect laboratories, auditoriums, sports pavilions, and knowledge commons.
          </p>
        </div>

        <InteractiveCampusMap />
      </section>


      {/* 7. GRADE CALCULATOR WIDGET SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <GradeCalculator />
      </section>


      {/* 8. STUDENT & PARENT VOICES */}
      <section className="bg-slate-950 text-white py-24 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Community Voices</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Trust Built on Transformative Outcomes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Hear directly from current students, parents, and international alumni who live the ABS experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-6 hover:border-amber-500/40 transition-colors"
              >
                <div className="space-y-4">
                  <Quote className="w-8 h-8 text-amber-400 opacity-60" />
                  <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-slate-800">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.author}</h4>
                    <p className="text-xs text-amber-400">{t.role}</p>
                    <span className="text-[10px] text-slate-500">{t.cohort}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 9. LATEST JOURNAL INSIGHTS & UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Featured Journal Articles */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Thought Leadership</span>
                <h2 className="font-serif text-3xl font-bold text-slate-950">From The ABS Journal</h2>
              </div>
              <Link to="/journal" className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800">
                All Articles &rarr;
              </Link>
            </div>

            {/* Featured Article Card */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={featuredArticle.heroImage}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950">
                    {featuredArticle.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>{featuredArticle.publishedAt}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-950 hover:text-amber-700 transition-colors">
                  <Link to={`/journal/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={featuredArticle.author.avatar}
                      alt={featuredArticle.author.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <span className="text-xs font-semibold text-slate-900 block">{featuredArticle.author.name}</span>
                      <span className="text-[10px] text-slate-500">{featuredArticle.author.role}</span>
                    </div>
                  </div>

                  <Link
                    to={`/journal/${featuredArticle.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800 flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Upcoming School Events */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Calendar & Life</span>
                <h2 className="font-serif text-3xl font-bold text-slate-950">Upcoming Events</h2>
              </div>
              <Link to="/events" className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800">
                Full Calendar &rarr;
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                      {evt.category}
                    </span>
                    <span className="text-xs font-semibold text-amber-700 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {evt.time}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif text-lg font-bold text-slate-950">
                      {evt.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {evt.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate max-w-[150px]">{evt.location}</span>
                    </span>

                    {evt.registrationRequired ? (
                      <button
                        onClick={() => {
                          setSelectedEvent(evt);
                          setIsRSVPOpen(true);
                        }}
                        className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold uppercase text-[10px] tracking-wider rounded-lg transition-colors"
                      >
                        RSVP Pass
                      </button>
                    ) : (
                      <span className="text-slate-400 text-[11px]">Open Entry</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Visit Booking Promo Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block">Private Campus Tour</span>
              <h4 className="font-serif text-xl font-bold">Experience ABS in Person</h4>
              <p className="text-xs text-slate-300">
                Join an exclusive weekday guided walk with an admissions dean and meet faculty.
              </p>
              <Link
                to="/book-a-visit"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
              >
                <span>Schedule Private Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>

      </section>


      {/* 10. ADMISSIONS ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white p-8 sm:p-14 overflow-hidden shadow-2xl border border-slate-800">
          
          <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Admissions 2026–2027</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Begin Your Journey with ABS Today
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              We welcome applications from curious, ambitious students across all grade levels. Connect with our Admissions Office to explore financial endowments, merit scholarships, and enrollment schedules.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/apply"
                className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <span>Complete Online Application</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admissions"
                className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-all"
              >
                Admissions Overview
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Event RSVP Modal */}
      <EventRSVPModal
        event={selectedEvent}
        isOpen={isRSVPOpen}
        onClose={() => {
          setIsRSVPOpen(false);
          setSelectedEvent(null);
        }}
      />

    </div>
  );
};
