import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { studentLifePillars, schoolHouses } from '../../data/studentLife';
import { 
  Sparkles, 
  Palette, 
  Trophy, 
  Cpu, 
  HeartHandshake, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Globe 
} from 'lucide-react';

export const StudentLifeOverview: React.FC = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      
      <PageHeader
        badge="Co-Curricular & Community"
        title="A Vibrant Tapestry of Arts, Athletics & Leadership"
        tagline="Student life at ABS is rich, dynamic, and purposeful. Discover our competitive house system, varsity athletics, symphony orchestra, and innovation incubator."
        breadcrumbs={[{ label: 'Student Life Overview' }]}
        actions={
          <Link
            to="/apply"
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <span>Join the Community</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {/* ========================================================================= */}
      {/* 1. HOUSE SYSTEM SHOWCASE */}
      {/* ========================================================================= */}
      <section id="houses" data-anchor="houses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Tradition & Belonging</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            The ABS Four-House System
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Every scholar belongs to one of our historic houses, fostering cross-grade camaraderie, healthy spirited competition, and leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {schoolHouses.map((house, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all text-center space-y-3"
            >
              <div className={`w-12 h-12 rounded-2xl ${house.color} text-white mx-auto flex items-center justify-center font-bold text-lg shadow-md`}>
                {house.name.charAt(0)}
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-950">{house.name}</h3>
              <p className="text-xs font-semibold text-amber-700">{house.motto}</p>
              <p className="text-[11px] text-slate-500 font-medium">Emblem: {house.emblem}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SPORTS & ATHLETICS */}
      {/* ========================================================================= */}
      <section id="athletics" data-anchor="athletics" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-amber-700" />
            <span>Athletics & Physical Mastery</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Sports & Athletic Distinction
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Professional sports coaching, expansive cricket and football grounds, basketball arenas, and track & field training producing district and state champions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-card">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-slate-950">Championship Sports Programs</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every ABS student participates in structured athletic training tailored for fitness, teamwork, and resilience. Specialized coaching is available in cricket, basketball, football, chess, yoga, karate, and archery.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {['Annual Sports Meet', 'Inter-School Trophies', 'NIS-Certified Mentors', 'Morning Fitness & Yoga'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-video shadow-md border border-slate-200">
            <img src="/assets/infra/sports_ground.jpg" alt="ABS Athletics" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. VISUAL & PERFORMING ARTS */}
      {/* ========================================================================= */}
      <section id="arts" data-anchor="arts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold uppercase tracking-wider">
            <Palette className="w-3.5 h-3.5 text-purple-700" />
            <span>Creative Expression</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Visual & Performing Arts
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Orchestral performances, classical Carnatic and Western music, theatrical productions, and fine arts exhibitions celebrating creative imagination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Music & Orchestra',
              desc: 'Classical vocal music, keyboard, guitar, drums, and choir ensembles performing at annual symposiums.',
              icon: <Palette className="w-6 h-6 text-purple-600" />
            },
            {
              title: 'Dance & Theatre',
              desc: 'Bharatanatyam, contemporary dance, and grand theatrical plays performed in the school auditorium.',
              icon: <Sparkles className="w-6 h-6 text-amber-600" />
            },
            {
              title: 'Fine Arts & Craft',
              desc: 'Oil painting, clay modeling, origami, calligraphy, and annual art galas displaying student masterpieces.',
              icon: <Palette className="w-6 h-6 text-rose-600" />
            }
          ].map((item, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 mx-auto flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-950">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. ROBOTICS, CODING & STEM */}
      {/* ========================================================================= */}
      <section id="innovation" data-anchor="innovation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-blue-700" />
            <span>Futuristic STEM</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Robotics, Coding & Innovation Incubator
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Hands-on prototyping, autonomous robotic challenges, AI literacy, and app development competitions.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-card space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-bold text-slate-950">Next-Gen Maker Spaces</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Equipped with LEGO Mindstorms, Arduino microcontrollers, Raspberry Pi systems, and 3D printing equipment. ABS students compete regularly in national robotics challenges, winning premier honors for innovative engineering designs.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Python, Scratch & AI Fundamentals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Autonomous Drone & Rover Prototyping</span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-video shadow-md border border-slate-200">
              <img src="/assets/infra/computer_lab.jpg" alt="Robotics & Maker Lab" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. COMMUNITY SERVICE & LEADERSHIP */}
      {/* ========================================================================= */}
      <section id="community" data-anchor="community" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-700" />
            <span>Ethical Citizenship</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Community Service & Student Leadership
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Instilling empathetic leadership through Model United Nations (MUN), student council governance, and environmental eco-drives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: 'Student Prefectorial Council',
              desc: 'Elected Head Boy, Head Girl, Sports Captains, and House Prefects who actively organize assemblies, inter-house debates, and peer mentorship.',
              icon: <Users className="w-6 h-6 text-amber-600" />
            },
            {
              title: 'Model United Nations (MUN)',
              desc: 'Annual ABS MUN conferences training students in global diplomacy, parliamentary procedure, critical geopolitical resolution, and public speaking.',
              icon: <Globe className="w-6 h-6 text-blue-600" />
            },
            {
              title: 'Green Earth Sustainability Drives',
              desc: 'Tree plantation initiatives, plastic-free campus campaigns, organic vegetable patches, and cleanliness drives across local communities.',
              icon: <HeartHandshake className="w-6 h-6 text-emerald-600" />
            }
          ].map((item, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-950">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
