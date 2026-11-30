import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SWIPE_THRESHOLD_PX = 40;
const DRAG_START_PX = 6;

/**
 * Square photo slider: the visitor moves it with the left/right arrows, the dots,
 * touch swipe or mouse drag. Every slide links to the given page.
 */
export default function ImageSlider({ images, alt, to, fit = 'cover' }) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(null);
  const didDrag = useRef(false);
  const total = images.length;

  const goTo = (next) => setIndex((next + total) % total);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    startX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (!didDrag.current) {
      if (Math.abs(dx) < DRAG_START_PX) return;
      // Capture only once it is a real drag, so plain clicks still open the link
      didDrag.current = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };

  const endDrag = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (e.type === 'pointerup' && Math.abs(dx) > SWIPE_THRESHOLD_PX) {
      goTo(index + (dx < 0 ? 1 : -1));
    }
    startX.current = null;
    setDragX(0);
    setIsDragging(false);
  };

  return (
    <div className="relative w-full aspect-square overflow-hidden select-none">
      <div
        className={`flex h-full touch-pan-y ${isDragging ? 'cursor-grabbing' : 'transition-transform duration-500 ease-out'}`}
        style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(e) => {
          if (!didDrag.current) endDrag(e);
        }}
        onClickCapture={(e) => {
          if (didDrag.current) e.preventDefault();
        }}
      >
        {images.map((src, i) => (
          <Link
            key={src}
            to={to}
            draggable={false}
            tabIndex={i === index ? 0 : -1}
            aria-hidden={i !== index}
            className="w-full h-full flex-shrink-0"
          >
            <img
              src={src}
              alt={`${alt} - photo ${i + 1} of ${total}`}
              draggable={false}
              className={`w-full h-full ${fit === 'contain' ? 'object-contain bg-[#dddcda]' : 'object-cover'}`}
              loading="lazy"
            />
          </Link>
        ))}
      </div>

      {/* Previous / Next arrows */}
      {[
        { step: -1, Icon: ChevronLeft, side: 'left-2', label: 'Previous photo' },
        { step: 1, Icon: ChevronRight, side: 'right-2', label: 'Next photo' }
      ].map(({ step, Icon, side, label }) => (
        <button
          key={label}
          type="button"
          onClick={() => goTo(index + step)}
          aria-label={label}
          className={`absolute top-1/2 -translate-y-1/2 ${side} btn-press w-9 h-9 rounded-full bg-white/95 text-[#081C3B] border border-slate-200 shadow-lg flex items-center justify-center hover:bg-[#081C3B] hover:text-white transition-colors cursor-pointer`}
        >
          <Icon className="w-5 h-5" strokeWidth={2.6} />
        </button>
      ))}

      {/* Slide dots */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/40 backdrop-blur-xs rounded-full px-2.5 py-1.5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/60'}`}
          />
        ))}
      </div>
    </div>
  );
}
