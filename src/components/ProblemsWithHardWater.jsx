import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  X,
  CheckCircle2,
  AlertCircle,
  Droplets,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import WhatsAppIcon from './WhatsAppIcon';
import { HARD_WATER_PROBLEMS } from '../data/problems';
import { COMPANY_CONFIG } from '../data/config';

export default function ProblemsWithHardWater() {
  const [selectedProblem, setSelectedProblem] = useState(null);

  // Close modal on Escape key and prevent body scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProblem(null);
      }
    };

    if (selectedProblem) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProblem]);

  return (
    <section
      id="problems"
      className="scroll-mt-14 sm:scroll-mt-16 md:scroll-mt-20 w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12 relative"
    >
      <div className="relative rounded-3xl bg-gradient-to-b from-white via-sky-50/20 to-white p-4 sm:p-6 md:p-8 lg:px-12 border border-slate-200/80 shadow-xs overflow-hidden">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up" duration={700}>
          <div className="relative z-10 max-w-2xl mx-auto text-center mb-3.5 sm:mb-4.5">
            <h2 className="text-xl min-[400px]:text-2xl sm:text-3xl md:text-4xl font-black text-[#081C3B] tracking-tight leading-[1.12]">
              Problems with{' '}
              <span className="text-[#0284c7]">Hard Water</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base mt-1.5 font-normal leading-relaxed">
              Hard water may look clear, but it can cause daily problems at home.
            </p>
            <div className="w-12 h-1 bg-[#0284c7] rounded-full mt-2 mx-auto"></div>
          </div>
        </AnimatedSection>

        {/* 4 Problems Cards Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
          {HARD_WATER_PROBLEMS.map((problem, idx) => (
            <AnimatedSection
              key={problem.id}
              animation="zoom"
              delay={idx * 90}
              duration={600}
              className="h-full"
            >
              <div
                onClick={() => setSelectedProblem(problem)}
                className={`group relative w-full h-full max-sm:h-auto max-sm:aspect-[4/3] flex flex-col rounded-2xl max-sm:rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl hover-lift transition-all duration-300 cursor-pointer ${problem.themeClass.glow}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProblem(problem);
                  }
                }}
                aria-label={`View details about ${problem.title}`}
              >
                {/* Mobile: text on top of the photo. Tablet and desktop: caption bar below it */}
                <div className="relative w-full aspect-[1732/908] lg:aspect-[12/5] max-sm:absolute max-sm:inset-0 max-sm:h-full max-sm:aspect-auto overflow-hidden bg-slate-100">
                  <img
                    src={problem.cardImage}
                    alt={problem.title}
                    className="w-full h-full block object-cover object-[center_30%] transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Mobile shading so the white text stays readable */}
                  <div className="sm:hidden absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-950/35 to-slate-950/10 pointer-events-none" />
                </div>

                {/* Name and summary on the left, arrow on the right (on mobile the arrow drops to the bottom) */}
                <div className="flex-1 flex items-center gap-3 px-4 py-3 lg:px-5 text-left max-sm:relative max-sm:flex-col max-sm:items-start max-sm:p-4">
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="text-base lg:text-xl font-medium text-[#081C3B] max-sm:text-xl max-sm:text-white max-sm:max-w-[80%] max-sm:drop-shadow-md leading-snug [font-family:'Playfair_Display',Georgia,serif]">
                      {problem.title}
                    </h3>
                    <p className="card-summary text-xs sm:text-[13px] lg:text-sm text-slate-500 max-sm:text-white max-sm:font-medium max-sm:max-w-[75%] max-sm:drop-shadow leading-snug">
                      {problem.cardSummary}
                    </p>
                  </div>
                  <span className="shrink-0 w-9 h-9 max-sm:w-10 max-sm:h-10 rounded-full border border-slate-300 text-[#081C3B] max-sm:border-white max-sm:text-white max-sm:bg-slate-950/30 flex items-center justify-center group-hover:bg-[#081C3B] group-hover:border-[#081C3B] group-hover:text-white transition-colors duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal Dialog */}
      {selectedProblem && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProblem(null);
            }}
          >
            <div
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-labelledby="problem-modal-title"
            >
              {/* Modal Colored Header Strip */}
              <div className={`h-2.5 w-full bg-gradient-to-r ${selectedProblem.themeClass.headerBg}`} />

              {/* Modal Header */}
              <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${selectedProblem.themeClass.badge}`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{selectedProblem.category}</span>
                  </span>
                  <h3
                    id="problem-modal-title"
                    className="text-xl sm:text-2xl font-black text-[#081C3B] tracking-tight pt-1"
                  >
                    {selectedProblem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal">
                    Daily impacts of hard water & how Bounten Zoftner resolves it permanently.
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProblem(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors flex-shrink-0"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
                
                {/* 3 Core Symptoms Grid (Matching the Card) */}
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    <span>Observed Symptoms at Home</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {selectedProblem.points.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${selectedProblem.themeClass.checkIcon}`}
                        />
                        <span className="text-xs font-semibold text-slate-800 leading-snug">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* In-Depth Problem Analysis */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Why This Happens
                  </h4>
                  <div className="space-y-2">
                    {selectedProblem.detailedPoints.map((dp, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 space-y-1"
                      >
                        <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                          <span>{dp.heading}</span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal pl-4">
                          {dp.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* The Chemical / Physical Cause */}
                <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-1.5">
                  <div className="text-xs font-bold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>The Underlying Scientific Cause</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {selectedProblem.scientificCause}
                  </p>
                </div>

                {/* The Bounten Non-Chemical Zoftner Solution */}
                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 space-y-2">
                  <div className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>How Bounten Solves This Permanently</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                    {selectedProblem.bountenSolution}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emerald-900">
                    <span className="bg-white/90 px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                      ✓ 100% Salt-Free
                    </span>
                    <span className="bg-white/90 px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                      ✓ Zero Chemicals
                    </span>
                    <span className="bg-white/90 px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                      ✓ Retains Essential Minerals
                    </span>
                    <span className="bg-white/90 px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                      ✓ Zero Maintenance & No Refills
                    </span>
                  </div>
                </div>

                {/* Recommended Models */}
                <div className="text-xs text-slate-500 flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-slate-100">
                  <span>
                    Recommended Solution: <strong className="text-slate-800">{selectedProblem.recommendedModels}</strong>
                  </span>
                  <span className="text-emerald-700 font-medium">Suitable for Independent Homes, Villas & Apartments</span>
                </div>

              </div>

              {/* Modal Footer Actions */}
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(selectedProblem.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Consult Expert on WhatsApp</span>
                </a>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Link
                    to="/products"
                    onClick={() => setSelectedProblem(null)}
                    className="btn-press flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-[#081C3B] hover:bg-[#0c2340] text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all"
                  >
                    <span>View Softeners</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  
                  <button
                    onClick={() => setSelectedProblem(null)}
                    className="btn-press px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

