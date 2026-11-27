import React from 'react';
import AnimatedSection from './AnimatedSection';

const ITEMS = [
  { id: 'salt', image: '/images/problems/badge_no_salt.png', label: 'Salt', note: 'No salt bags or refills' },
  { id: 'resin', image: '/images/problems/badge_no_resin.png', label: 'Resin', note: 'No resin to replace' },
  { id: 'backwash', image: '/images/problems/badge_no_backwash.png', label: 'Backwash', note: 'No backwash required' }
];

export default function WhyChooseBounten() {
  return (
    <section id="about" className="scroll-mt-14 sm:scroll-mt-16 md:scroll-mt-20 w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <AnimatedSection animation="fade-up" duration={700}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#050d1f] via-[#0a2248] to-[#0b3a70] border border-white/10 shadow-xl shadow-[#00275c]/20">

          {/* Soft light accents */}
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/80 to-transparent" />
          <div className="absolute -top-32 right-1/4 w-96 h-72 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-5 sm:p-7 lg:p-8">

            {/* Heading & description */}
            <div className="lg:col-span-5 space-y-3">
              <span className="block text-[11px] font-black uppercase tracking-[0.25em] text-sky-300">
                The Bounten Difference
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white">
                Why Choose{' '}
                <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                  Bounten Water Softeners?
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Powered by advanced electrolysis technology, Bounten helps combat hard-water scaling without salt, resin or added chemicals. It helps protect pipes and appliances, reduce scale deposits, improve cleaning efficiency and support better hair and skin care.
              </p>
            </div>

            {/* 3 "NO" tiles */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-2.5 sm:gap-4">
              {ITEMS.map(({ id, image, label, note }) => (
                <div
                  key={id}
                  className="group flex flex-col items-center text-center rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm px-2 py-5 sm:py-6 hover:bg-white/[0.1] hover:border-sky-300/40 hover-lift transition-all duration-300"
                >
                  {/* Product photo */}
                  <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-white ring-4 ring-white/15 shadow-lg shadow-black/30 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={image}
                      alt={`No ${label}`}
                      className="w-full h-full object-cover select-none"
                      loading="lazy"
                    />
                  </div>

                  <span className="mt-3.5 text-[10px] font-black uppercase tracking-[0.3em] text-sky-300">
                    No
                  </span>
                  <h3 className="text-sm sm:text-xl font-black text-white tracking-tight">
                    {label}
                  </h3>
                  <p className="mt-1 text-[10px] sm:text-xs text-slate-400 leading-snug">
                    {note}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
