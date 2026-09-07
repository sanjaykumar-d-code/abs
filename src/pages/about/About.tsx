import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { Sparkles, ShieldCheck, Target, Eye, Award, CheckCircle2, ArrowRight, HeartHandshake, Compass, Users } from 'lucide-react';
import { leadershipTeam } from '../../data/faculty';

export const About: React.FC = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      
      <PageHeader
        badge="About ABS"
        title="Vision, Heritage & Academic Philosophy"
        tagline="Cultivating transformative scholarship, ethical leadership, and creative mastery from Early Years to Pre-University."
        breadcrumbs={[{ label: 'About ABS' }]}
        actions={
          <Link
            to="/apply"
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <span>Apply to ABS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {/* 1. Vision & Mission Statements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
              <Eye className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">Our Vision</span>
            <h2 className="font-serif text-3xl font-bold text-white">
              To Be a Beacon of World-Class Intellect & Character
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              To be an internationally distinguished center of holistic learning where curiosity is ignited, individual passions are mastered, and scholars are prepared to lead with wisdom, resilience, and compassion on the global stage.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-amber-50/70 text-slate-900 border border-amber-200/90 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-200 text-amber-900 flex items-center justify-center border border-amber-300">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800 block">Our Mission</span>
            <h2 className="font-serif text-3xl font-bold text-slate-950">
              Educate, Enlighten, and Excel
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              We empower every child through rigorous inquiry-driven academics, state-of-the-art technological innovation, majestic cultural arts, and compassionate pastoral mentorship—nurturing curious minds into confident, ethical leaders.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Core Educational Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Guiding Principles</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            The Core Values That Define ABS
          </h2>
          <p className="text-slate-600 text-sm">
            Six foundational pillars that guide every classroom lesson, athletic contest, and community initiative.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Intellectual Rigor', desc: 'Uncompromising dedication to deep conceptual understanding, critical reasoning, and empirical inquiry.', icon: <Sparkles className="w-5 h-5 text-amber-600" /> },
            { title: 'Moral Integrity & Honor', desc: 'Leading with honesty, humility, and steadfast personal accountability in all human endeavors.', icon: <ShieldCheck className="w-5 h-5 text-emerald-600" /> },
            { title: 'Empathetic Global Citizenship', desc: 'Deep respect for diverse cultures, active social responsibility, and compassionate community service.', icon: <HeartHandshake className="w-5 h-5 text-blue-600" /> },
            { title: 'Courageous Innovation', desc: 'The bravery to take creative risks, embrace iterative failure, and pioneer novel technological solutions.', icon: <Compass className="w-5 h-5 text-orange-600" /> },
            { title: 'Aesthetic Fluency', desc: 'Appreciation and active practice of orchestral music, fine visual arts, and dramatic performance.', icon: <Award className="w-5 h-5 text-purple-600" /> },
            { title: 'Unwavering Collaboration', desc: 'Fostering collective joy, mutual support, and lifelong bonds through our House system and team athletics.', icon: <Users className="w-5 h-5 text-rose-600" /> }
          ].map((val, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                {val.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-950">{val.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Leadership Spotlight Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white aspect-[3/4]">
                <img
                  src={leadershipTeam[0].image}
                  alt={leadershipTeam[0].name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">From the Executive Principal</span>
              <h3 className="font-serif text-3xl font-bold text-slate-950">
                &ldquo;We Prepare Scholars Not Just for University, But for Life.&rdquo;
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                {leadershipTeam[0].bio}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                {leadershipTeam[0].quote}
              </p>
              <div className="pt-2">
                <h4 className="font-serif font-bold text-slate-950 text-base">{leadershipTeam[0].name}</h4>
                <p className="text-xs text-amber-700 font-semibold">{leadershipTeam[0].role}</p>
                <p className="text-[11px] text-slate-500">{leadershipTeam[0].qualifications}</p>
              </div>
              <div className="pt-4">
                <Link
                  to="/about/leadership"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                >
                  <span>Meet Full Leadership Team</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Quick Links to Story, Faculty, Careers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Link
            to="/about/story"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all group space-y-2"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">Heritage</span>
            <h4 className="font-serif text-xl font-bold text-slate-950 group-hover:text-amber-700 transition-colors">
              Our Founding Story &rarr;
            </h4>
            <p className="text-xs text-slate-500">Explore our history, founding patrons, and milestone evolution.</p>
          </Link>

          <Link
            to="/about/faculty"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all group space-y-2"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">Faculty</span>
            <h4 className="font-serif text-xl font-bold text-slate-950 group-hover:text-amber-700 transition-colors">
              Faculty Directory &rarr;
            </h4>
            <p className="text-xs text-slate-500">Meet our master educators, researchers, and department heads.</p>
          </Link>

          <Link
            to="/careers"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all group space-y-2"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">Opportunities</span>
            <h4 className="font-serif text-xl font-bold text-slate-950 group-hover:text-amber-700 transition-colors">
              Careers at ABS &rarr;
            </h4>
            <p className="text-xs text-slate-500">Join our distinguished faculty and staff community.</p>
          </Link>
        </div>
      </section>

    </div>
  );
};
