import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Filter,
  Droplets,
  Link2,
  Maximize2,
  Zap,
  Check,
  ArrowRight
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { PRODUCTS_DATA } from '../data/products';

const SERIES = [
  {
    id: 'pro',
    name: 'Zoftner Pro',
    eyebrow: 'With Bag Filter',
    tagline: 'All models come with a bag filter.',
    description:
      'Engineered for households and commercial spaces seeking complete scale prevention along with heavy sediment, silt, and turbidity filtration in one integrated package.',
    to: '/products?cat=Zoftner+Pro',
    features: [
      { icon: ShieldCheck, label: 'Complete Protection' },
      { icon: Filter, label: 'Sediment & Turbidity Filtration' },
      { icon: Droplets, label: 'Scale Prevention' }
    ],
    animation: 'fade-right',
    delay: 100,
    theme: {
      card: 'from-[#06142e] via-[#0a2d5e] to-[#0066b8] hover:shadow-sky-900/40',
      glow: 'bg-sky-400/30',
      accent: 'text-sky-300',
      line: 'via-sky-300',
      icon: 'bg-sky-400/15 text-sky-200 ring-sky-300/30',
      button: 'bg-white text-[#06142e] hover:bg-sky-50'
    }
  },
  {
    id: 'quick-fix',
    name: 'Zoftner Quick Fix',
    eyebrow: 'Without Bag Filter',
    tagline: 'All models come without a bag filter.',
    description:
      'Streamlined, compact electrolytic conditioners and appliance descalers designed for direct inline plumbing connections where pre-filtration is already present.',
    to: '/products?cat=Zoftner+Quick+Fix',
    features: [
      { icon: Link2, label: 'Direct Inline Setup' },
      { icon: Maximize2, label: 'Compact & Space-Saving' },
      { icon: Zap, label: 'Effective Descaling' }
    ],
    animation: 'fade-left',
    delay: 200,
    theme: {
      card: 'from-[#05070d] via-[#111a2e] to-[#26344f] hover:shadow-slate-900/40',
      glow: 'bg-amber-300/20',
      accent: 'text-amber-300',
      line: 'via-amber-300',
      icon: 'bg-amber-300/10 text-amber-200 ring-amber-200/30',
      button: 'bg-gradient-to-r from-amber-200 to-amber-400 text-[#111a2e] hover:from-amber-100 hover:to-amber-300'
    }
  }
];

export default function ProductSeriesCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
      {SERIES.map(({ theme, ...series }) => (
        <AnimatedSection
          key={series.id}
          animation={series.animation}
          delay={series.delay}
          duration={800}
          className="h-full"
        >
          <div
            className={`group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br ${theme.card} border border-white/10 shadow-lg hover:shadow-2xl hover-lift transition-all duration-300 flex flex-col p-6 sm:p-7 lg:p-8`}
          >
            {/* Decorative accents */}
            <div className={`absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${theme.line} to-transparent`} />
            <div className={`absolute -right-20 -top-24 w-72 h-72 rounded-full blur-3xl ${theme.glow} pointer-events-none transition-transform duration-700 group-hover:scale-125`} />
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border border-white/10 pointer-events-none" />
            <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full border border-white/10 pointer-events-none" />

            <div className="relative flex flex-col h-full gap-5">
              {/* Title & model count */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className={`block text-[11px] font-black uppercase tracking-[0.2em] ${theme.accent}`}>
                    {series.eyebrow}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {series.name}
                  </h3>
                </div>
                <div className="flex-shrink-0 text-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-2">
                  <div className={`text-2xl sm:text-3xl font-black leading-none ${theme.accent}`}>
                    {PRODUCTS_DATA.filter((p) => p.category === series.name).length}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/70 mt-1">
                    Models
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="flex items-center gap-2 text-sm font-bold text-white">
                  <Check className={`w-4 h-4 flex-shrink-0 ${theme.accent}`} strokeWidth={3} />
                  <span>{series.tagline}</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {series.description}
                </p>
              </div>

              {/* Feature tiles */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mt-auto">
                {series.features.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center gap-2 rounded-2xl bg-white/[0.07] border border-white/10 px-2 py-3.5 hover:bg-white/[0.12] transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ring-1 flex items-center justify-center ${theme.icon}`}>
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold text-white leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to={series.to}
                className={`btn-press w-full inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-6 rounded-full font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition-all ${theme.button}`}
              >
                <span>Explore {series.name} Models</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
