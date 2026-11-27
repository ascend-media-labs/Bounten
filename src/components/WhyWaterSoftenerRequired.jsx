import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

// Custom faceted mineral crystals SVG icon matching the reference design
function MineralCrystalsIcon({ className = "w-6 h-6 text-[#0070cc]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Central prominent crystal shard */}
      <polygon points="12,2 15,8 12,21 9,8" />
      <line x1="12" y1="2" x2="12" y2="21" />
      {/* Left crystal shard */}
      <polygon points="6,9 9,13 6,21 3,14" />
      <line x1="6" y1="9" x2="6" y2="21" />
      {/* Right crystal shard */}
      <polygon points="18,9 21,14 18,21 15,13" />
      <line x1="18" y1="9" x2="18" y2="21" />
    </svg>
  );
}

export default function WhyWaterSoftenerRequired() {
  return (
    <section className="w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <AnimatedSection animation="fade-up" duration={700}>
        {/* Section Title */}
        <h2 className="mb-3.5 sm:mb-4 text-center text-2xl sm:text-3xl md:text-4xl font-black text-[#081C3B] tracking-tight leading-snug">
          Why is a <span className="text-[#0070cc]">Water Softener</span> Required..?
        </h2>

        <div className="relative rounded-3xl bg-gradient-to-r from-white via-sky-50/60 to-[#eaf5fc] border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Content Area (Editable Text & Icons) */}
            <div className="lg:col-span-8 p-5 sm:p-6 lg:p-7 xl:p-8 flex flex-col justify-center space-y-4 sm:space-y-4.5 relative z-10">
              
              {/* Core Feature Bullet Points */}
              <div className="space-y-3 sm:space-y-3.5 pt-0.5">
                {/* Point 1: Mineral reduction */}
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#e1f2fc] text-[#0070cc] flex items-center justify-center flex-shrink-0 shadow-2xs mt-0.5">
                    <MineralCrystalsIcon className="w-6 h-6 text-[#0070cc]" />
                  </div>
                  <p className="text-xs sm:text-sm md:text-base xl:text-lg text-slate-700 leading-relaxed font-normal">
                    A water softener reduces hardness-causing minerals like calcium and magnesium, preventing scale build-up in pipes, taps and appliances.
                  </p>
                </div>

                {/* Point 2: Protection of plumbing & surfaces */}
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#e1f2fc] text-[#0070cc] flex items-center justify-center flex-shrink-0 shadow-2xs mt-0.5">
                    <ShieldCheck className="w-6 h-6 text-[#0070cc]" strokeWidth={2} />
                  </div>
                  <p className="text-xs sm:text-sm md:text-base xl:text-lg text-slate-700 leading-relaxed font-normal">
                    It helps protect plumbing, improve cleaning efficiency and keep surfaces free from hard-water deposits.
                  </p>
                </div>
              </div>

              {/* Bottom Warning Alert Box (Salt / Resin / Chemicals) */}
              <div className="pt-1">
                <div className="inline-flex items-center gap-3 sm:gap-3.5 bg-[#ffeceb] border border-[#fecaca]/80 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-2xs max-w-full">
                  <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-[#dc2626] flex-shrink-0" strokeWidth={2.2} />
                  <span className="text-[#991b1b] font-bold text-xs sm:text-sm md:text-[15px] leading-snug">
                    But conventional water softeners use Salt / Resin / Chemicals.
                  </span>
                </div>
              </div>

            </div>

            {/* Right Photo Area (Shower, Tap & Floor Limescale) */}
            <div className="lg:col-span-4 relative aspect-square lg:self-center w-full max-w-[260px] sm:max-w-xs mx-auto lg:mr-8 lg:justify-self-end overflow-hidden">
              <img
                src="/images/problems/softener_required_scale.webp"
                alt="Hard water limescale build-up on a shower head, basin tap and floor tiles"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>

          </div>

        </div>
      </AnimatedSection>
    </section>
  );
}

