import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const APPLICATIONS = [
  { id: 'villa', title: 'Villas & Independent Homes' },
  { id: 'apartments', title: 'Apartments & Gated Communities' },
  { id: 'resort', title: 'Hotels & Resorts' },
  { id: 'restaurant', title: 'Restaurants & Cafés' },
  { id: 'hospital', title: 'Hospitals & Clinics' },
  { id: 'school', title: 'Schools & Institutions' },
  { id: 'gym', title: 'Gyms & Wellness Centres' },
  { id: 'everyday', title: 'Everyday Applications' }
];

const AUTO_SCROLL_MS = 3000;

export default function ApplicationsCarousel() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Move one card left or right, looping back round at either end
  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;

    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction > 0 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => scrollByCard(1), AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const arrowClass =
    'btn-press absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-sky-200 text-[#0070cc] flex items-center justify-center shadow-lg hover:bg-[#0070cc] hover:text-white transition-colors cursor-pointer';

  return (
    <div
      className="relative z-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="relative flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {APPLICATIONS.map(({ id, title }) => (
          <figure
            key={id}
            className="group snap-start shrink-0 w-[75%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)] bg-white rounded-3xl border border-sky-100 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={`/images/applications/${id}.jpg`}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <figcaption className="flex-1 flex items-center justify-center px-3 py-3 text-center text-sm sm:text-base font-black text-[#081C3B] leading-snug">
              {title}
            </figcaption>
          </figure>
        ))}
      </div>

      <button type="button" onClick={() => scrollByCard(-1)} className={`${arrowClass} left-1`} aria-label="Previous application">
        <ChevronLeft className="w-5 h-5" strokeWidth={2.6} />
      </button>
      <button type="button" onClick={() => scrollByCard(1)} className={`${arrowClass} right-1`} aria-label="Next application">
        <ChevronRight className="w-5 h-5" strokeWidth={2.6} />
      </button>
    </div>
  );
}
