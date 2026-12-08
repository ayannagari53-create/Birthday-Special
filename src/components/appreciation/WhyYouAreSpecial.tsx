import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Lock, Sparkles, Unlock } from 'lucide-react';
import { TouchEvent, useEffect, useRef, useState } from 'react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WhyYouAreSpecialProps {
  resetToken: number;
}

export function WhyYouAreSpecial({ resetToken }: WhyYouAreSpecialProps) {
  const reducedMotion = useReducedMotion();
  const cards = birthdayConfig.appreciation.cards;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [seenIndices, setSeenIndices] = useState<Set<number>>(() => new Set([0]));
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setSeenIndices(new Set([0]));
  }, [resetToken]);

  const goToIndex = (index: number) => {
    const wrapped = (index + cards.length) % cards.length;
    setCurrentIndex(wrapped);
    setSeenIndices((prev) => {
      const next = new Set(prev);
      next.add(wrapped);
      return next;
    });
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    if (delta > 45) {
      goToIndex(currentIndex - 1);
    } else if (delta < -45) {
      goToIndex(currentIndex + 1);
    }
    touchStartXRef.current = null;
  };

  const allCardsRevealed = seenIndices.size >= cards.length;
  const currentCard = cards[currentIndex];

  return (
    <section id="appreciation" className="relative py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-3">
            04 · {birthdayConfig.appreciation.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF9FC] tracking-tight mb-3">
            {birthdayConfig.appreciation.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#C9B8F0]/80">
            {birthdayConfig.appreciation.subheading}
          </p>
        </div>

        {/* One-at-a-Time Interactive Card Deck */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto max-w-xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -24, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#C9B8F0]/25 bg-gradient-to-br from-[#2C1C3C] to-[#1B1024] p-7 sm:p-10 shadow-2xl min-h-[300px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#E8C77B]">
                    {currentCard.compliment}
                  </span>
                  <Heart
                    className="h-4 w-4 text-[#F7C9D4]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFF9FC] mb-4">
                  {currentCard.title}
                </h3>

                <p className="text-base sm:text-lg text-[#FFF9FC]/85 leading-relaxed">
                  {currentCard.message}
                </p>
              </div>

              {currentCard.memoryNote && (
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="font-handwriting text-xl text-[#F7C9D4]/90">
                    {currentCard.memoryNote}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goToIndex(currentIndex - 1)}
              aria-label="Previous appreciation card"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1B1024]/80 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FFF9FC] transition-colors hover:border-[#E8C77B]/60 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Appreciation card progress">
              {cards.map((card, idx) => {
                const isActive = idx === currentIndex;
                const isSeen = seenIndices.has(idx);
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Card ${idx + 1}: ${card.title}`}
                    onClick={() => goToIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#E8C77B]'
                        : isSeen
                        ? 'w-2.5 bg-[#F7C9D4]/75'
                        : 'w-2.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToIndex(currentIndex + 1)}
              aria-label="Next appreciation card"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7545A8] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FFF9FC] transition-colors hover:bg-[#8754BE] cursor-pointer whitespace-nowrap"
            >
              Reveal Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-[#C9B8F0]/70 tabular-nums">
            {seenIndices.size} of {cards.length} cards discovered
          </p>
        </div>

        {/* Hidden Surprise Unlocked Through Interaction */}
        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          className={`mx-auto mt-10 max-w-xl rounded-xl border p-5 sm:p-6 transition-colors duration-500 ${
            allCardsRevealed
              ? 'border-[#E8C77B]/60 bg-gradient-to-r from-[#2E1D3F] via-[#38214A] to-[#2E1D3F]'
              : 'border-white/10 bg-[#1B1024]/50'
          }`}
        >
          {allCardsRevealed ? (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-center space-y-2"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C77B]">
                <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                {birthdayConfig.appreciation.hiddenSurprise.unlockedTitle}
              </div>
              <p className="font-serif italic text-lg sm:text-xl text-[#FFF9FC] leading-relaxed">
                “{birthdayConfig.appreciation.hiddenSurprise.unlockedMessage}”
              </p>
            </motion.div>
          ) : (
            <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm text-[#C9B8F0]/75 text-center">
              <Lock className="h-4 w-4 text-[#E8C77B]/70 shrink-0" aria-hidden="true" />
              <span>{birthdayConfig.appreciation.hiddenSurprise.lockedHint}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#F7C9D4]/60 hidden sm:inline shrink-0" aria-hidden="true" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
