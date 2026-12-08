import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { triggerCelebrationConfetti } from '../../lib/confetti';
import { ResilientPhoto } from '../shared/ResilientPhoto';

interface GiftRevealProps {
  resetToken: number;
}

export function GiftReveal({ resetToken }: GiftRevealProps) {
  const reducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    setIsOpening(false);
    setOpened(false);
  }, [resetToken]);

  const handleOpenGift = () => {
    if (opened || isOpening) return;
    if (reducedMotion) {
      setOpened(true);
      return;
    }

    setIsOpening(true);
    triggerCelebrationConfetti({ originX: 0.5, originY: 0.55, count: 145 });

    window.setTimeout(() => {
      setOpened(true);
      setIsOpening(false);
    }, 480);
  };

  return (
    <section id="gift" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      {/* Soft glowing backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[520px] rounded-full bg-gradient-to-tr from-[#F7C9D4]/15 via-[#E8C77B]/12 to-[#7545A8]/25 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-3">
          05 · {birthdayConfig.gift.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF9FC] tracking-tight mb-4">
          {birthdayConfig.gift.heading}
        </h2>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed-gift"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.08, filter: 'blur(6px)' }
              }
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10 flex flex-col items-center gap-7"
            >
              <p className="font-serif italic text-xl sm:text-2xl text-[#F7C9D4] max-w-md">
                {birthdayConfig.gift.closedHint}
              </p>

              {/* Prominent Luxury Gift Box Image with Subtle Floating Motion */}
              <button
                type="button"
                onClick={handleOpenGift}
                aria-label={birthdayConfig.gift.openButtonLabel}
                className="group relative w-full max-w-md sm:max-w-lg cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#E8C77B]"
              >
                {/* Warm radial aura behind image */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#F7C9D4]/20 via-[#E8C77B]/25 to-[#C9B8F0]/20 blur-2xl opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />

                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : isOpening
                      ? { scale: 1.06, y: -12, opacity: 0.9 }
                      : { y: [0, -8, 0] }
                  }
                  transition={
                    isOpening
                      ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                      : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="relative overflow-hidden rounded-2xl border border-[#E8C77B]/35 bg-[#1B1024] shadow-[0_24px_65px_rgba(0,0,0,0.55)] aspect-[4/3]"
                >
                  <ResilientPhoto
                    src={birthdayConfig.gift.giftBoxImageSrc}
                    alt="Blush pink and cream birthday gift box tied with a champagne gold satin ribbon and delicate roses"
                    label="Wrapped Birthday Gift"
                    date={birthdayConfig.recipient.birthdayDate}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Subtle dark edge vignette for seamless midnight blend */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1024]/50 via-transparent to-transparent"
                  />

                  {/* Golden unwrapping flash when clicked */}
                  {isOpening && !reducedMotion && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.75, 0] }}
                      transition={{ duration: 0.48 }}
                      className="pointer-events-none absolute inset-0 bg-radial from-[#FFF9FC]/80 via-[#E8C77B]/45 to-transparent"
                    />
                  )}
                </motion.div>
              </button>

              <button
                type="button"
                onClick={handleOpenGift}
                disabled={isOpening}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#E8C77B] via-[#F2D99B] to-[#E8C77B] px-8 py-4 text-sm sm:text-base font-semibold text-[#1B1024] shadow-[0_12px_34px_rgba(232,199,123,0.3)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B] cursor-pointer whitespace-nowrap"
              >
                {birthdayConfig.gift.openButtonLabel}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 mx-auto max-w-2xl rounded-2xl border border-[#E8C77B]/45 bg-gradient-to-b from-[#2F1D41] to-[#1B1024] p-6 sm:p-10 shadow-[0_25px_80px_rgba(232,199,123,0.18)]"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C77B] mb-4">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Unwrapped For You
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#FFF9FC] mb-4">
                {birthdayConfig.gift.revealTitle}
              </h3>

              <p className="text-base sm:text-lg text-[#FFF9FC]/90 leading-relaxed mb-8">
                {birthdayConfig.gift.revealMessage}
              </p>

              {birthdayConfig.gift.keepsakeImageSrc && (
                <div className="mb-8 overflow-hidden rounded-xl border border-[#E8C77B]/30 aspect-[16/9] w-full max-w-xl mx-auto shadow-xl">
                  <ResilientPhoto
                    src={birthdayConfig.gift.keepsakeImageSrc}
                    alt="Opened cream and blush keepsake gift box filled with pink peonies, lavender, and champagne gold ribbons"
                    label="Birthday Keepsake Bouquet"
                    date={birthdayConfig.recipient.birthdayDate}
                    className="h-full w-full"
                  />
                </div>
              )}

              <div className="rounded-xl border border-[#E8C77B]/30 bg-[#24172F]/80 px-6 py-4 inline-block max-w-full">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9B8F0]/80 mb-1">
                  {birthdayConfig.gift.giftDetailLabel}
                </p>
                <p className="font-serif text-lg sm:text-xl text-[#E8C77B]">
                  {birthdayConfig.gift.giftDetailValue}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
