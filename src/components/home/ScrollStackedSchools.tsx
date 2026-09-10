import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Award, MapPin, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import { fiveSchoolsData } from '../../data/schoolsData';

const SCHOOL_THEMES = [
  {
    accent: '#D97706',
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-500',
    badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
    btnBg: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
    cardBorder: 'border-amber-200/80',
    dotColor: '#D97706',
    shadowGlow: 'rgba(217, 119, 6, 0.12)',
  },
  {
    accent: '#059669',
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    btnBg: 'bg-emerald-500 hover:bg-emerald-400 text-white',
    cardBorder: 'border-emerald-200/80',
    dotColor: '#059669',
    shadowGlow: 'rgba(5, 150, 105, 0.12)',
  },
  {
    accent: '#0284C7',
    accentText: 'text-sky-700',
    accentBg: 'bg-sky-600',
    badgeBg: 'bg-sky-50 text-sky-900 border-sky-200',
    btnBg: 'bg-sky-500 hover:bg-sky-400 text-white',
    cardBorder: 'border-sky-200/80',
    dotColor: '#0284C7',
    shadowGlow: 'rgba(2, 132, 199, 0.12)',
  },
  {
    accent: '#7C3AED',
    accentText: 'text-purple-700',
    accentBg: 'bg-purple-600',
    badgeBg: 'bg-purple-50 text-purple-900 border-purple-200',
    btnBg: 'bg-purple-500 hover:bg-purple-400 text-white',
    cardBorder: 'border-purple-200/80',
    dotColor: '#7C3AED',
    shadowGlow: 'rgba(124, 58, 237, 0.12)',
  },
  {
    accent: '#E11D48',
    accentText: 'text-rose-700',
    accentBg: 'bg-rose-600',
    badgeBg: 'bg-rose-50 text-rose-900 border-rose-200',
    btnBg: 'bg-rose-500 hover:bg-rose-400 text-white',
    cardBorder: 'border-rose-200/80',
    dotColor: '#E11D48',
    shadowGlow: 'rgba(225, 29, 72, 0.12)',
  },
];

export const ScrollStackedSchools: React.FC = () => {
  const [activeSchoolIndex, setActiveSchoolIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Track which card is currently active as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.45;
      for (let i = cardRefs.current.length - 1; i >= 0; i--) {
        const el = cardRefs.current[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveSchoolIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSchool = (index: number) => {
    const el = cardRefs.current[index];
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 160;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="five-schools"
      className="relative w-full bg-slate-50 pt-8 pb-32 border-t border-slate-200"
      aria-label="Five Schools One Vision"
    >
      {/* ── Sticky Header Navigation (Clean White & Slate Bar) ── */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 py-4 px-4 sm:px-6 lg:px-8 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>ABS Group of Schools</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              FIVE SCHOOLS.{' '}
              <span className="text-amber-600">ONE VISION.</span>
            </h2>
          </div>

          {/* School Quick Jump Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {fiveSchoolsData.map((school, i) => {
              const isSelected = i === activeSchoolIndex;
              const theme = SCHOOL_THEMES[i];
              return (
                <button
                  key={school.id}
                  onClick={() => scrollToSchool(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-md scale-105'
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: isSelected ? theme.dotColor : '#94A3B8' }}
                  />
                  <span>0{i + 1}</span>
                  <span className="hidden sm:inline text-[11px] font-semibold">
                    {school.shortName.replace(' Campus', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Razorpay-style Light Stacked Cards Container ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
        {fiveSchoolsData.map((school, index) => {
          const theme = SCHOOL_THEMES[index];
          // Razorpay staggered sticky top offset: each card stops slightly lower so top edges peek out
          const stickyTopOffset = 110 + index * 18;

          return (
            <div
              key={school.id}
              ref={el => {
                cardRefs.current[index] = el;
              }}
              className="relative mb-28 last:mb-12"
              style={{
                position: 'sticky',
                top: `${stickyTopOffset}px`,
                zIndex: index + 10,
              }}
            >
              {/* ── CARD SHELL (Pure White Crisp Card with Elevation Shadow) ── */}
              <div
                className="w-full rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_-15px_35px_rgba(0,0,0,0.07)] flex flex-col md:flex-row transition-transform duration-300 hover:scale-[1.004]"
                style={{
                  boxShadow: `0 -12px 30px -5px ${theme.shadowGlow}, 0 20px 45px -10px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.8)`,
                }}
              >
                {/* Left Side: Campus Photo with crisp framing */}
                <div className="relative w-full md:w-[48%] min-h-[220px] md:min-h-[460px] shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={school.image}
                    alt={school.name}
                    className="w-full h-full object-cover object-center"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  {/* Subtle soft vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/10" />

                  {/* Campus Badge (01 / 05) */}
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-slate-950 shadow-sm"
                      style={{ backgroundColor: '#FBBF24' }}
                    >
                      0{index + 1} / 05
                    </span>
                  </div>

                  {/* Curriculum Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-xs">
                      {school.category} Curriculum
                    </span>
                  </div>

                  {/* Campus Location Tag (Mobile & Overlay) */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-1.5 text-xs text-white drop-shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="font-semibold truncate">{school.location}</span>
                  </div>
                </div>

                {/* Right Side: Key Details & CTA (Pristine Light Theme) */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-white">
                  
                  {/* Header info */}
                  <div className="space-y-2">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border ${theme.badgeBg}`}>
                      <Award className="w-3.5 h-3.5" />
                      <span>{school.badge}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                      {school.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      {school.tagline}
                    </p>
                  </div>

                  {/* Highlights Checklist */}
                  <div className="space-y-2">
                    {school.highlights.slice(0, 3).map((item, hi) => (
                      <div key={hi} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: theme.accent }}
                        />
                        <span className="text-xs sm:text-sm text-slate-700 leading-snug font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-4 gap-2">
                    {school.stats.map((stat, si) => (
                      <div
                        key={si}
                        className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center"
                      >
                        <span className="block text-xs sm:text-sm font-extrabold text-slate-900">
                          {stat.value}
                        </span>
                        <span className="block text-[9px] text-slate-500 uppercase tracking-wider mt-0.5 font-semibold">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Address, Phone & CTA */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="text-xs text-slate-500 space-y-0.5">
                      <p className="truncate max-w-sm text-[11px] text-slate-600">{school.address}</p>
                      <p className="flex items-center gap-1.5 text-slate-800 font-semibold text-[11px]">
                        <Phone className="w-3 h-3 text-amber-600" />
                        <span>{school.phone.join(' · ')}</span>
                      </p>
                    </div>

                    <a
                      href={school.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 shrink-0 ${theme.btnBg}`}
                    >
                      <span>Visit School</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </a>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
