import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { academicDivisions } from '../../data/academics';
import { 
  Sparkles, 
  GraduationCap, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  Clock, 
  Layers, 
  Cpu, 
  HeartHandshake, 
  BarChart3, 
  Lightbulb 
} from 'lucide-react';

export const AcademicsOverview: React.FC = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      
      <PageHeader
        badge="Academic Architecture"
        title="Inquiry-Led, Rigorous & Holistic Learning"
        tagline="From foundational sensory discovery at age 3 to competitive exam distinctions and collegiate research at age 18, discover the intellectual trajectory at ABS."
        breadcrumbs={[{ label: 'Academics Overview' }]}
        actions={
          <Link
            to="/apply"
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <span>Enroll for 2026–27</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {/* ========================================================================= */}
      {/* 1. CURRICULUM & PEDAGOGY PILLARS */}
      {/* ========================================================================= */}
      <section id="curriculum" data-anchor="curriculum" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            <span>Academic Philosophy</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Curriculum & Educational Framework
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our curriculum blends rigorous CBSE conceptual benchmarks with experiential inquiry, developing cognitive flexibility, empirical reasoning, and lifelong scholarship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-950">Inquiry-Led Mastery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Students construct knowledge by formulating hypotheses, testing theories empirically in modern laboratories, and defending their conclusions.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-950">Subject Specialist Mentors</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every academic division features passionate master educators with advanced postgraduate credentials and extensive CBSE board experience.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-950">Personalized Trajectory</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              With low teacher-student ratios, students receive individualized diagnostic support, competitive exam coaching, and career counseling.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. LEARNING JOURNEY ACROSS 5 DIVISIONS */}
      {/* ========================================================================= */}
      <section id="journey" data-anchor="journey" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Educational Progression</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Learning Journey: Pre-KG to Class XII
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A cohesive developmental arc that nurtures curiosity in early childhood and culminates in board examination distinction and university placement.
          </p>
        </div>

        <div className="space-y-8">
          {academicDivisions.map((div, idx) => (
            <div
              key={div.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto">
                  <img
                    src={div.heroImage}
                    alt={div.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-900 text-white shadow-sm">
                      Stage 0{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                        {div.gradeRange}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">({div.ageRange})</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                      {div.name}
                    </h3>

                    <p className="text-xs sm:text-sm font-serif italic text-amber-800">
                      &ldquo;{div.tagline}&rdquo;
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {div.overview}
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">Curriculum Highlights</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {div.curriculumHighlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span className="font-semibold">{h.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <div>
                      Faculty Lead: <strong className="text-slate-900">{div.facultyLead.name}</strong> ({div.facultyLead.qualifications})
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TEACHING PEDAGOGY & DIGITAL INNOVATION */}
      {/* ========================================================================= */}
      <section id="teaching" data-anchor="teaching" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-purple-700" />
            <span>Digital Pedagogy</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Teaching & Digital Innovation
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Integrating artificial intelligence, smart classroom touch panels, robotics kits, and coding from primary school onwards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'AI & STEM Robotics Incubator',
              desc: 'Hands-on coding, autonomous robotics, Arduino, and 3D printing modules enabling young minds to prototype inventive solutions.',
              icon: <Cpu className="w-6 h-6 text-purple-600" />
            },
            {
              title: 'Interactive Smart Digital Classrooms',
              desc: 'Concept visualization via animated 3D modules, digital dissection tables, and interactive problem-solving studios.',
              icon: <Lightbulb className="w-6 h-6 text-amber-600" />
            },
            {
              title: 'Empirical Laboratory Discovery',
              desc: 'Experimental learning that moves far beyond rote textbooks into empirical scientific investigation and data analysis.',
              icon: <Award className="w-6 h-6 text-blue-600" />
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

      {/* ========================================================================= */}
      {/* 4. ACADEMIC SUPPORT & ENRICHMENT */}
      {/* ========================================================================= */}
      <section id="support" data-anchor="support" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-700" />
            <span>Inclusive Excellence</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Academic Support & Student Mentorship
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Personalized remedial scaffolding, special learning guidance, and competitive entrance coaching ensuring every child shines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-4">
            <h3 className="font-serif text-xl font-bold text-slate-950">Remedial Support & Diagnostic Mentorship</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Targeted small-group clinics after school hours to assist students in mastering difficult mathematical theorems, language grammar, or scientific concepts without academic stress.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero-Judgment Diagnostic Assessments</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>One-on-One Faculty Office Hours</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-card space-y-4">
            <h3 className="font-serif text-xl font-bold text-slate-950">Olympiad & Competitive Exam Coaching</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Specialized coaching tracks for National Science Olympiad (NSO), Math Olympiad (IMO), NTSE, JEE, NEET, and CUET foundations integrated seamlessly with CBSE curriculum.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Weekly Mock Testing & In-Depth Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>National Top-Ranker Alumni Mentorship</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ASSESSMENT & CONTINUOUS PROGRESS */}
      {/* ========================================================================= */}
      <section id="assessment" data-anchor="assessment" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2 border-b border-slate-200 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <BarChart3 className="w-3.5 h-3.5 text-blue-700" />
            <span>Growth Tracking</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-950">
            Assessment & Progress Tracking
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Continuous comprehensive evaluation focused on competency mastery rather than rote pressure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Continuous Holistic Assessment', desc: 'Term tests, project portfolios, laboratory vivas, and oral presentation rubrics.' },
            { label: 'Clobas Real-Time Parent App', desc: 'Instant marks updates, attendance tracking, report cards, and teacher notes on mobile.' },
            { label: '100% Board Pass Centum Record', desc: 'Proven decade-long track record of top CBSE marks and Tamil Nadu state centums.' }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-card text-center space-y-2">
              <h3 className="font-serif text-lg font-bold text-slate-950">{item.label}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
