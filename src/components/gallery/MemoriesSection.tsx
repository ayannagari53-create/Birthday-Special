import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { TouchEvent, useCallback, useEffect, useRef, useState } from 'react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MemoryPhoto } from '../../types/birthday';
import { ResilientPhoto } from '../shared/ResilientPhoto';

export function MemoriesSection() {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'gallery' | 'timeline'>('gallery');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const allPhotos: MemoryPhoto[] = [
    birthdayConfig.memories.featuredPhoto,
    ...birthdayConfig.memories.galleryPhotos,
  ];

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
    );
  }, [allPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allPhotos.length
    );
  }, [allPhotos.length]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    if (delta > 48) {
      showPrev();
    } else if (delta < -48) {
      showNext();
    }
    touchStartXRef.current = null;
  };

  const activePhoto = lightboxIndex !== null ? allPhotos[lightboxIndex] : null;

  return (
    <section id="memories" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-3">
              02 · {birthdayConfig.memories.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF9FC] tracking-tight mb-3">
              {birthdayConfig.memories.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#C9B8F0]/80 leading-relaxed">
              {birthdayConfig.memories.subheading}
            </p>
          </div>

          {/* Interactive View Segmented Toggle */}
          <div
            role="tablist"
            aria-label="Memories display mode"
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#1B1024] p-1 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'gallery'}
              onClick={() => setViewMode('gallery')}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'gallery'
                  ? 'bg-[#7545A8] text-[#FFF9FC]'
                  : 'text-[#C9B8F0]/75 hover:text-[#FFF9FC]'
              }`}
            >
              Polaroid Gallery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'timeline'}
              onClick={() => setViewMode('timeline')}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-[#7545A8] text-[#FFF9FC]'
                  : 'text-[#C9B8F0]/75 hover:text-[#FFF9FC]'
              }`}
            >
              Memory Timeline
            </button>
          </div>
        </div>

        {/* Dedicated Featured Keepsake */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-[#E8C77B]/20 bg-[#1B1024]/75 p-5 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative lg:col-span-6 overflow-hidden rounded-xl aspect-[3/4] max-h-[520px] mx-auto w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] cursor-pointer"
            aria-label={`Open featured photo: ${birthdayConfig.memories.featuredPhoto.caption}`}
          >
            <ResilientPhoto
              src={birthdayConfig.memories.featuredPhoto.src}
              alt={birthdayConfig.memories.featuredPhoto.alt}
              label="Featured Keepsake Frame"
              date={birthdayConfig.memories.featuredPhoto.date}
              className="h-full w-full"
              imgClassName="object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1B1024]/80 px-3 py-1.5 text-xs font-medium text-[#FFF9FC] border border-white/15 opacity-90 group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5 text-[#E8C77B]" aria-hidden="true" />
              View
            </span>
          </button>

          <div className="lg:col-span-6 flex flex-col justify-center gap-4 lg:pl-4">
            <div className="flex items-center gap-2 text-xs text-[#E8C77B]">
              <span>{birthdayConfig.memories.featuredPhoto.date}</span>
              {birthdayConfig.memories.featuredPhoto.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{birthdayConfig.memories.featuredPhoto.location}</span>
                </>
              )}
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FFF9FC] leading-snug">
              A Dedicated Photograph
            </h3>
            <p className="font-handwriting text-2xl text-[#F7C9D4] leading-snug">
              “{birthdayConfig.memories.featuredPhoto.caption}”
            </p>
            <p className="text-xs text-[#C9B8F0]/70 leading-relaxed">
              Click any frame to open the full-screen gallery viewer. Swipe or use arrow keys to browse.
            </p>
          </div>
        </motion.div>

        {/* View Switcher Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'gallery' ? (
            <motion.div
              key="gallery-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {birthdayConfig.memories.galleryPhotos.map((photo, idx) => {
                const tiltClass =
                  idx % 3 === 0
                    ? 'md:-rotate-1'
                    : idx % 3 === 1
                    ? 'md:rotate-1'
                    : 'md:-rotate-[0.5deg]';

                return (
                  <motion.article
                    key={photo.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.55, delay: idx * 0.05 }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx + 1)}
                      className={`group w-full text-left paper-surface rounded-sm p-3.5 pb-6 shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-transform duration-300 ${tiltClass} hover:rotate-0 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B] cursor-pointer`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#24172F]">
                        <ResilientPhoto
                          src={photo.src}
                          alt={photo.alt}
                          label={`Polaroid ${idx + 1}`}
                          date={photo.date}
                          className="h-full w-full"
                          imgClassName="object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="pt-4 px-1">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#7545A8]/80 mb-1">
                          <span>{photo.date}</span>
                          {photo.location && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{photo.location}</span>
                            </>
                          )}
                        </div>
                        <p className="font-handwriting text-xl text-[#24172F] leading-snug">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="timeline-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-12 relative space-y-8 before:hidden md:before:block before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-gradient-to-b before:from-[#E8C77B]/50 before:via-[#C9B8F0]/30 before:to-transparent"
            >
              {birthdayConfig.memories.timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={item.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55 }}
                    className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center`}
                  >
                    <div
                      className={`${
                        isEven ? 'md:text-right md:pr-6' : 'md:order-2 md:pl-6'
                      }`}
                    >
                      <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#E8C77B]">
                        {item.yearOrEra}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#FFF9FC] mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#C9B8F0]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className={`${isEven ? 'md:pl-6' : 'md:order-1 md:pr-6'}`}>
                      <div className="overflow-hidden rounded-xl border border-[#C9B8F0]/20 bg-[#1B1024] aspect-[4/5] max-h-[380px] mx-auto w-full">
                        <ResilientPhoto
                          src={item.imageSrc}
                          alt={item.imageAlt || item.title}
                          label={item.title}
                          date={item.yearOrEra}
                          className="h-full w-full"
                          imgClassName="object-top"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox Modal with Mobile Swipe & Keyboard Support */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12091A]/95 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#24172F]/90 text-[#FFF9FC] transition-colors hover:border-[#E8C77B] hover:text-[#E8C77B] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photograph"
              className="hidden sm:inline-flex absolute left-6 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#24172F]/90 text-[#FFF9FC] transition-colors hover:border-[#E8C77B] hover:text-[#E8C77B] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
              <div className="w-full max-h-[70vh] aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-[#1B1024]">
                <ResilientPhoto
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  label={activePhoto.date}
                  date={activePhoto.location}
                  className="h-full w-full"
                  imgClassName="object-contain bg-[#12091A]"
                />
              </div>

              <div className="mt-5 text-center max-w-2xl px-2">
                <div className="flex items-center justify-center gap-2 text-xs text-[#E8C77B] mb-1.5 tabular-nums">
                  <span>
                    {lightboxIndex + 1} / {allPhotos.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.date}</span>
                  {activePhoto.location && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activePhoto.location}</span>
                    </>
                  )}
                </div>
                <p className="font-handwriting text-2xl sm:text-3xl text-[#FFF9FC]">
                  {activePhoto.caption}
                </p>
              </div>

              {/* Mobile Prev/Next Touch Bar */}
              <div className="mt-4 flex sm:hidden items-center gap-4">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-[#FFF9FC]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-[#FFF9FC]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photograph"
              className="hidden sm:inline-flex absolute right-6 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#24172F]/90 text-[#FFF9FC] transition-colors hover:border-[#E8C77B] hover:text-[#E8C77B] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
