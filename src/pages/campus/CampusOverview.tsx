import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { InteractiveCampusMap } from '../../components/campus/InteractiveCampusMap';
import { campusStats, campusFacilities } from '../../data/campus';
import { Building2, Sparkles, Sun, ShieldCheck, MapPin, ArrowRight, Eye, Calendar } from 'lucide-react';

export const CampusOverview: React.FC = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      
      <PageHeader
        badge="25-Acre Masterplan"
        title="An Architectural Masterpiece for Modern Learning"
        tagline="Explore sustainable, light-filled educational pavilions, specialized research laboratories, and Olympic-grade athletic grounds."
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
              <p className="text-[11px] text-slate-500">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Hotspot Campus Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Interactive Tour</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Interactive Campus Masterplan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Select any hotspot to view high-resolution photography, facility capacity, and laboratory specifications.
          </p>
        </div>

        <InteractiveCampusMap />
      </section>

      {/* 3. Sustainable Design & Green Grounds Narrative */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Sun className="w-3.5 h-3.5 text-emerald-600" />
              <span>Eco-Architecture</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
              A Living Laboratory for Environmental Stewardship
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">
              Designed by award-winning architectural urbanists, the ABS campus is built around principles of biophilic design. Natural light fills 95% of all instructional spaces, while rooftop solar installations generate 65% of the campus power requirements.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { title: 'Zero Net Carbon Strategy', desc: 'Solar arrays, geothermal ventilation, and 100% LED lighting.' },
                { title: 'Rainwater Harvesting & Micro-Forest', desc: 'Over 2.5 million liters of water recycled annually for botanic gardens.' },
                { title: 'Acoustically Engineered Glass Enclosures', desc: 'Double-glazed sound isolation providing serene study spaces.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <strong className="text-slate-900 block">{item.title}</strong>
                    <span className="text-slate-500 text-xs">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/campus/facilities"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
              >
                <span>Explore All Facilities</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80"
                alt="ABS Knowledge Commons Library"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
