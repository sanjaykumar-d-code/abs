import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, Award, Globe, Heart } from 'lucide-react';
import { useToast } from '../common/ToastContext';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { showToast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'error');
      return;
    }
    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      showToast('Subscribed Successfully', `Thank you! Updates will be sent to ${newsletterEmail}`, 'success');
      setNewsletterEmail('');
    }, 600);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900 overflow-hidden" aria-label="School Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Brand Banner */}
        <div className="pb-12 border-b border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>ABS Gazette & Insights</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-tight">
              Stay Connected with the ABS Academic Community
            </h3>
            <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
              Receive our monthly editorial digest featuring pedagogical essays, student scientific breakthroughs, event invitations, and admissions schedules.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors"
                aria-label="Email address for newsletter"
                required
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all disabled:opacity-50"
              >
                <span>{isSubscribing ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[11px] text-slate-500 mt-2">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          
          {/* Brand & Address Column (Span 2 on desktop) */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="ABS Crest"
                className="h-14 w-auto bg-white p-1 rounded-xl shadow-xs"
              />
              <div>
                <span className="font-serif font-bold text-xl text-white tracking-wider block">ABS</span>
                <span className="text-xs text-amber-400 font-medium tracking-widest uppercase">Educate • Enlighten • Excel</span>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed pr-4">
              ABS is a premier international educational institution dedicated to cultivating intellectual rigor, ethical empathy, and global leadership from Early Childhood through Senior Secondary.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>[ABS CAMPUS ROAD, EDUCATION CORRIDOR, CITY, STATE - PIN CODE]</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>[+1 (800) ABS-EDUCATE / +91 (XX) XXXX-XXXX]</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>admissions@abs.edu | contact@abs.edu</span>
              </div>
            </div>
          </div>

          {/* Academics Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Academics</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/academics" className="hover:text-amber-400 transition-colors">Overview</Link></li>
              <li><Link to="/academics/early-years" className="hover:text-amber-400 transition-colors">Early Years</Link></li>
              <li><Link to="/academics/primary" className="hover:text-amber-400 transition-colors">Primary School</Link></li>
              <li><Link to="/academics/middle-school" className="hover:text-amber-400 transition-colors">Middle School</Link></li>
              <li><Link to="/academics/secondary" className="hover:text-amber-400 transition-colors">Secondary School</Link></li>
              <li><Link to="/academics/senior-secondary" className="hover:text-amber-400 transition-colors">Senior Secondary</Link></li>
            </ul>
          </div>

          {/* Experience Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Experience</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/student-life" className="hover:text-amber-400 transition-colors">Student Life</Link></li>
              <li><Link to="/student-life/arts" className="hover:text-amber-400 transition-colors">Arts & Culture</Link></li>
              <li><Link to="/student-life/athletics" className="hover:text-amber-400 transition-colors">Athletics & Sports</Link></li>
              <li><Link to="/student-life/innovation" className="hover:text-amber-400 transition-colors">STEM & Robotics</Link></li>
              <li><Link to="/student-life/community" className="hover:text-amber-400 transition-colors">Community Service</Link></li>
              <li><Link to="/student-life/wellbeing" className="hover:text-amber-400 transition-colors">Wellbeing & Safety</Link></li>
            </ul>
          </div>

          {/* Admissions & Campus */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Admissions</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/admissions" className="hover:text-amber-400 transition-colors">Admissions Process</Link></li>
              <li><Link to="/apply" className="hover:text-amber-400 transition-colors font-medium text-amber-300">Apply Online</Link></li>
              <li><Link to="/admissions/fees" className="hover:text-amber-400 transition-colors">Fee Schedule</Link></li>
              <li><Link to="/admissions/scholarships" className="hover:text-amber-400 transition-colors">Scholarships</Link></li>
              <li><Link to="/book-a-visit" className="hover:text-amber-400 transition-colors">Book a Campus Tour</Link></li>
              <li><Link to="/campus/facilities" className="hover:text-amber-400 transition-colors">Campus Facilities</Link></li>
            </ul>
          </div>

          {/* Portals & Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Portals & Info</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/portal/parent" className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>Parent Portal</Link></li>
              <li><Link to="/portal/student" className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>Student Portal</Link></li>
              <li><Link to="/journal" className="hover:text-amber-400 transition-colors">ABS Journal</Link></li>
              <li><Link to="/events" className="hover:text-amber-400 transition-colors">Events & Calendar</Link></li>
              <li><Link to="/alumni" className="hover:text-amber-400 transition-colors">Alumni Network</Link></li>
              <li><Link to="/careers" className="hover:text-amber-400 transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Trust Badges & Copyright */}
        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Accredited Global Curriculum</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <Globe className="w-4 h-4 text-blue-500" />
              <span>International Education Standards</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Child Safeguarding Certified</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span>&copy; {new Date().getFullYear()} ABS. All rights reserved.</span>
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Accessibility</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
