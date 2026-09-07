import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { schoolEvents } from '../../data/events';
import { SchoolEvent } from '../../types';
import { EventRSVPModal } from '../../components/widgets/EventRSVPModal';
import { Calendar, MapPin, Clock, Ticket, ArrowRight, Images, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const EventCardItem: React.FC<{
  evt: SchoolEvent;
  onRSVP: (e: SchoolEvent) => void;
}> = ({ evt, onRSVP }) => {
  const images = evt.carouselImages && evt.carouselImages.length > 0 ? evt.carouselImages : [evt.image];
  const [photoIndex, setPhotoIndex] = useState(0);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group">
      <div>
        {/* Card Image / Carousel Preview */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
          <img
            src={images[photoIndex]}
            alt={evt.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 text-slate-900 shadow-xs">
              {evt.category}
            </span>
            {evt.academicYear && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-xs text-amber-300 shadow-xs">
                {evt.academicYear}
              </span>
            )}
          </div>

          {/* Carousel Photo Counter Badge */}
          {images.length > 1 && (
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider bg-slate-950/80 backdrop-blur-xs text-white flex items-center gap-1 shadow-xs">
                <Images className="w-3 h-3 text-amber-400" />
                <span>{photoIndex + 1}/{images.length}</span>
              </span>
            </div>
          )}

          {/* Card Carousel Controls */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-10"
                title="Previous photo"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-10"
                title="Next photo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Content Details */}
        <div className="p-6 sm:p-7 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
            <Calendar className="w-3.5 h-3.5" />
            <span>{evt.formattedDate}</span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-950 line-clamp-2 hover:text-amber-700 transition-colors">
            <Link to={`/events/${evt.id}`}>
              {evt.title}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
            {evt.excerpt}
          </p>

          <div className="space-y-1 pt-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{evt.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">{evt.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
        <Link
          to={`/events/${evt.id}`}
          className="text-xs font-bold uppercase tracking-wider text-slate-800 hover:text-amber-700 flex items-center gap-1"
        >
          <span>View {images.length > 1 ? `Carousel (${images.length})` : 'Details'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {evt.registrationRequired && (
          <button
            onClick={() => onRSVP(evt)}
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center gap-1.5"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>RSVP</span>
          </button>
        )}
      </div>
    </div>
  );
};

export const EventsList: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('All Years');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);

  const academicYears = ['All Years', '2024 - 2025', '2023 - 2024', '2022 - 2023'];
  const categories = ['All', 'National Day', 'Academic', 'Cultural', 'Arts', 'Sports'];

  const filteredEvents = schoolEvents.filter((evt) => {
    const matchesYear = selectedYear === 'All Years' || evt.academicYear === selectedYear;
    const matchesCategory = selectedCategory === 'All' || evt.category === selectedCategory;
    return matchesYear && matchesCategory;
  });

  return (
    <div className="space-y-12 sm:space-y-16 pb-24">
      <PageHeader
        badge="Official School Archives"
        title="Events, Celebrations & Gallery"
        tagline="Browse authentic event photo carousels from 2024-2025, 2023-2024, and 2022-2023 across all ABS campuses."
        breadcrumbs={[{ label: 'Events & Carousel Gallery' }]}
        actions={
          <Link
            to="/book-a-visit"
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Campus Visit</span>
          </Link>
        }
      />

      {/* Dual Filter Controls (Academic Year & Category) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Academic Year Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-2xl max-w-2xl mx-auto">
          {academicYears.map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                selectedYear === yr
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border ${
                selectedCategory === cat
                  ? 'bg-amber-400 border-amber-400 text-slate-950 font-bold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Showing {filteredEvents.length} Events ({selectedYear === 'All Years' ? 'All Archives' : selectedYear})
          </p>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8">
            <p className="text-slate-600 font-medium">No events found for this filter combination.</p>
            <button
              onClick={() => {
                setSelectedYear('All Years');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => (
              <EventCardItem
                key={evt.id}
                evt={evt}
                onRSVP={(target) => {
                  setSelectedEvent(target);
                  setIsRSVPOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* RSVP Modal */}
      {selectedEvent && (
        <EventRSVPModal
          event={selectedEvent}
          isOpen={isRSVPOpen}
          onClose={() => {
            setIsRSVPOpen(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </div>
  );
};
