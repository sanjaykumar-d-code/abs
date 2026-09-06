import React, { useState } from 'react';
import { IntroAnimation } from './components/intro/IntroAnimation';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/common/ToastContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/about/About';
import { OurStory } from './pages/about/OurStory';
import { Leadership } from './pages/about/Leadership';
import { Faculty } from './pages/about/Faculty';

import { AcademicsOverview } from './pages/academics/AcademicsOverview';
import { EarlyYears, Primary, MiddleSchool, Secondary, SeniorSecondary } from './pages/academics/DivisionDetailPage';

import { CampusOverview } from './pages/campus/CampusOverview';
import { Facilities } from './pages/campus/Facilities';

import { StudentLifeOverview } from './pages/student-life/StudentLifeOverview';
import { Arts, Athletics, Innovation, Community, Wellbeing } from './pages/student-life/PillarDetailPage';

import { AdmissionsOverview } from './pages/admissions/AdmissionsOverview';
import { Fees } from './pages/admissions/Fees';
import { Scholarships } from './pages/admissions/Scholarships';
import { Apply } from './pages/admissions/Apply';
import { BookAVisit } from './pages/admissions/BookAVisit';

import { JournalList } from './pages/journal/JournalList';
import { JournalArticleDetail } from './pages/journal/JournalArticleDetail';

import { EventsList } from './pages/events/EventsList';
import { EventDetail } from './pages/events/EventDetail';

import { Alumni } from './pages/alumni/Alumni';
import { Careers } from './pages/careers/Careers';
import { Contact } from './pages/contact/Contact';

import { ParentPortal } from './pages/portal/ParentPortal';
import { StudentPortal } from './pages/portal/StudentPortal';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    // Only play once per browser session
    if (sessionStorage.getItem('abs-intro-seen')) return false;
    return true;
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem('abs-intro-seen', '1');
    setShowIntro(false);
  };

  return (
    <ToastProvider>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-amber-100 selection:text-amber-900">
          <Navbar />
          
          <main className="flex-1">
            <Routes>
              {/* 1. Public Core Routes */}
              <Route path="/" element={<Home />} />
              
              {/* About Division */}
              <Route path="/about" element={<About />} />
              <Route path="/about/story" element={<OurStory />} />
              <Route path="/about/leadership" element={<Leadership />} />
              <Route path="/about/faculty" element={<Faculty />} />

              {/* Academics Division */}
              <Route path="/academics" element={<AcademicsOverview />} />
              <Route path="/academics/early-years" element={<EarlyYears />} />
              <Route path="/academics/primary" element={<Primary />} />
              <Route path="/academics/middle-school" element={<MiddleSchool />} />
              <Route path="/academics/secondary" element={<Secondary />} />
              <Route path="/academics/senior-secondary" element={<SeniorSecondary />} />

              {/* Campus Division */}
              <Route path="/campus" element={<CampusOverview />} />
              <Route path="/campus/facilities" element={<Facilities />} />

              {/* Student Life Division */}
              <Route path="/student-life" element={<StudentLifeOverview />} />
              <Route path="/student-life/arts" element={<Arts />} />
              <Route path="/student-life/athletics" element={<Athletics />} />
              <Route path="/student-life/innovation" element={<Innovation />} />
              <Route path="/student-life/community" element={<Community />} />
              <Route path="/student-life/wellbeing" element={<Wellbeing />} />

              {/* Direct Route Aliases for Student Life */}
              <Route path="/arts" element={<Navigate to="/student-life/arts" replace />} />
              <Route path="/athletics" element={<Navigate to="/student-life/athletics" replace />} />
              <Route path="/innovation" element={<Navigate to="/student-life/innovation" replace />} />

              {/* Admissions Division */}
              <Route path="/admissions" element={<AdmissionsOverview />} />
              <Route path="/admissions/fees" element={<Fees />} />
              <Route path="/admissions/scholarships" element={<Scholarships />} />
              <Route path="/apply" element={<Apply />} />
              <Route path="/book-a-visit" element={<BookAVisit />} />

              {/* Journal & Editorial */}
              <Route path="/journal" element={<JournalList />} />
              <Route path="/journal/:slug" element={<JournalArticleDetail />} />

              {/* Events & Calendar */}
              <Route path="/events" element={<EventsList />} />
              <Route path="/events/:id" element={<EventDetail />} />

              {/* Institutional & Connect */}
              <Route path="/alumni" element={<Alumni />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />

              {/* Portals */}
              <Route path="/portal/parent" element={<ParentPortal />} />
              <Route path="/portal/student" element={<StudentPortal />} />

              {/* 404 Catch All */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </ToastProvider>
  );
};

export default App;
