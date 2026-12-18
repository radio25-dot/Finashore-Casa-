import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X, MapPin } from 'lucide-react';
import { StoryHighlight } from '../data/finashoreData';
import { FinashoreLogo, SafeImage, VerifiedBadge } from './FinashoreBrand';

interface StoryViewerModalProps {
  highlight: StoryHighlight | null;
  onClose: () => void;
  onNavigateCta: (tab: 'services' | 'careers' | 'contact') => void;
}

export function StoryViewerModal({
  highlight,
  onClose,
  onNavigateCta,
}: StoryViewerModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
    setIsPaused(false);
  }, [highlight]);

  useEffect(() => {
    if (!highlight) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (slideIndex < highlight.slides.length - 1) {
          setSlideIndex((prev) => prev + 1);
        } else {
          onClose();
        }
      }
      if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [highlight, slideIndex, onClose]);

  useEffect(() => {
    if (!highlight || isPaused) return;
    const timer = window.setTimeout(() => {
      if (slideIndex < highlight.slides.length - 1) {
        setSlideIndex((prev) => prev + 1);
      } else {
        onClose();
      }
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [highlight, slideIndex, isPaused, onClose]);

  if (!highlight) return null;

  const slide = highlight.slides[slideIndex];
  if (!slide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Story À la une : ${highlight.label}`}
    >
      {/* Close backdrop button on desktop */}
      <button
        type="button"
        onClick={onClose}
        className="hidden sm:flex fixed top-5 right-5 z-50 min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Fermer la story"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Story container (9:16 mobile/desktop Instagram Story frame) */}
      <div className="relative w-full h-full sm:h-[88vh] sm:max-h-[780px] sm:max-w-[430px] sm:rounded-2xl overflow-hidden bg-slate-900 shadow-2xl flex flex-col">
        {/* Progress bars */}
        <div className="absolute top-0 inset-x-0 z-30 p-3 pt-4 bg-gradient-to-b from-black/75 via-black/35 to-transparent">
          <div className="flex items-center gap-1.5 mb-3">
            {highlight.slides.map((s, idx) => (
              <div
                key={s.id}
                className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className={`h-full bg-white transition-all duration-300 ${
                    idx < slideIndex
                      ? 'w-full'
                      : idx === slideIndex
                        ? 'w-full opacity-95'
                        : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <FinashoreLogo compact />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-white truncate">
                    finashore.casablanca
                  </span>
                  <VerifiedBadge className="w-3.5 h-3.5" />
                </div>
                <p className="text-xs text-slate-200 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{slide.location}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-white/90 hover:text-white rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label={isPaused ? 'Reprendre' : 'Mettre en pause'}
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="sm:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-white/90 hover:text-white rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Fermer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Visual Background */}
        <div className="relative flex-1 w-full h-full">
          {slide.image ? (
            <SafeImage
              src={slide.image}
              alt={slide.title}
              fallbackTitle={slide.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col justify-center px-8 bg-gradient-to-br from-[#0B2A6B] via-[#0F3D91] to-[#0284C7] text-white">
              <p className="text-xs font-medium tracking-wide text-sky-200 mb-3">
                {slide.accentCard?.kicker}
              </p>
              <p className="font-display text-4xl font-bold tracking-tight tabular-nums mb-4">
                {slide.accentCard?.metric}
              </p>
              <p className="text-sm text-sky-100 leading-relaxed">
                {slide.accentCard?.caption}
              </p>
            </div>
          )}

          {/* Tap zones for previous/next */}
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => Math.max(0, prev - 1))}
            className="absolute inset-y-20 left-0 w-1/3 z-20 cursor-pointer focus:outline-none"
            aria-label="Slide précédente"
          />
          <button
            type="button"
            onClick={() => {
              if (slideIndex < highlight.slides.length - 1) {
                setSlideIndex((prev) => prev + 1);
              } else {
                onClose();
              }
            }}
            className="absolute inset-y-20 right-0 w-2/3 z-20 cursor-pointer focus:outline-none"
            aria-label="Slide suivante"
          />

          {/* Bottom Scrim + Story Caption & Action */}
          <div className="absolute bottom-0 inset-x-0 z-30 p-5 pb-7 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white">
            <h3 className="font-display text-lg font-bold leading-snug mb-1.5">
              {slide.title}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              {slide.subtitle}
            </p>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateCta(slide.ctaTab);
                }}
                className="flex-1 min-h-[44px] px-4 py-2.5 bg-white text-slate-900 font-semibold text-sm rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {slide.ctaLabel}
              </button>
              {highlight.slides.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={slideIndex === 0}
                    onClick={() => setSlideIndex((p) => Math.max(0, p - 1))}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/15 text-white disabled:opacity-35 hover:bg-white/25 transition-colors"
                    aria-label="Précédent"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (slideIndex < highlight.slides.length - 1) {
                        setSlideIndex((p) => p + 1);
                      } else {
                        onClose();
                      }
                    }}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors"
                    aria-label="Suivant"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
