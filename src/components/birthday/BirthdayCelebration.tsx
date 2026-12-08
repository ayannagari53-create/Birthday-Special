import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Flame, PartyPopper, RotateCcw, Wind } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { triggerCelebrationConfetti } from '../../lib/confetti';

interface BirthdayCelebrationProps {
  resetToken: number;
}

export function BirthdayCelebration({ resetToken }: BirthdayCelebrationProps) {
  const reducedMotion = useReducedMotion();
  const candleCount = Math.max(3, Math.min(7, birthdayConfig.celebration.candleCount));

  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: candleCount }, () => true)
  );
  const [hasCelebratedWish, setHasCelebratedWish] = useState(false);

  // Reset candles on full experience replay
  useEffect(() => {
    setLitCandles(Array.from({ length: candleCount }, () => true));
    setHasCelebratedWish(false);
  }, [resetToken, candleCount]);

  const allBlownOut = useMemo(() => litCandles.every((lit) => !lit), [litCandles]);
  const litRemaining = useMemo(() => litCandles.filter(Boolean).length, [litCandles]);

  const toggleCandle = (index: number) => {
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      const nowAllOut = next.every((v) => !v);
      if (nowAllOut && !hasCelebratedWish) {
        setHasCelebratedWish(true);
        triggerCelebrationConfetti({ originX: 0.5, originY: 0.5, count: 110 });
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    setLitCandles(Array.from({ length: candleCount }, () => false));
    setHasCelebratedWish(true);
    triggerCelebrationConfetti({ originX: 0.5, originY: 0.48, count: 120 });
  };

  const relightCandles = () => {
    setLitCandles(Array.from({ length: candleCount }, () => true));
    setHasCelebratedWish(false);
  };

  const scrollToMemories = () => {
    document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Evenly distribute candle X coordinates across top tier of SVG cake (center x=160)
  const candlePositions = useMemo(() => {
    const span = 120;
    const startX = 160 - span / 2;
    return Array.from({ length: candleCount }, (_, i) =>
      candleCount === 1 ? 160 : startX + (span / (candleCount - 1)) * i
    );
  }, [candleCount]);

  return (
    <section
      id="celebration"
      className="relative min-h-screen pt-24 pb-20 px-6 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Warm celebratory glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full bg-gradient-to-tr from-[#7545A8]/25 via-[#F7C9D4]/15 to-[#E8C77B]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl w-full text-center flex flex-col items-center">
        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-4"
        >
          01 · {birthdayConfig.celebration.eyebrow}
        </motion.p>

        <motion.h2
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] text-[#FFF9FC] mb-5"
        >
          <span>{birthdayConfig.celebration.headlinePrefix} </span>
          <span className="bg-gradient-to-r from-[#F7C9D4] via-[#E8C77B] to-[#C9B8F0] bg-clip-text text-transparent">
            {birthdayConfig.recipient.name}
          </span>
        </motion.h2>

        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="text-base sm:text-lg text-[#FFF9FC]/80 max-w-2xl leading-relaxed mb-10"
        >
          {birthdayConfig.celebration.wishText}
        </motion.p>

        {/* Interactive Birthday Cake Stage */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-lg rounded-2xl border border-[#C9B8F0]/20 bg-[#1B1024]/70 p-6 sm:p-8 shadow-2xl backdrop-blur-sm"
        >
          <div className="relative mx-auto w-full max-w-[320px]">
            <svg
              viewBox="0 0 320 260"
              className="w-full h-auto overflow-visible"
              role="group"
              aria-label="Interactive birthday cake with clickable candles"
            >
              <defs>
                <linearGradient id="cakeTierTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F7C9D4" />
                  <stop offset="100%" stopColor="#E6A6B8" />
                </linearGradient>
                <linearGradient id="cakeTierBottom" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#C9B8F0" />
                  <stop offset="100%" stopColor="#8E67C2" />
                </linearGradient>
                <linearGradient id="goldStand" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#B89446" />
                  <stop offset="50%" stopColor="#F2D99B" />
                  <stop offset="100%" stopColor="#B89446" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7C2" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#E8C77B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E8C77B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Cake Pedestal Stand */}
              <ellipse cx="160" cy="236" rx="115" ry="12" fill="url(#goldStand)" opacity="0.9" />
              <rect x="148" y="214" width="24" height="22" rx="4" fill="url(#goldStand)" />
              <ellipse cx="160" cy="214" rx="124" ry="14" fill="#FFF9FC" opacity="0.95" />
              <ellipse cx="160" cy="214" rx="120" ry="11" fill="#F2E7F7" />

              {/* Bottom Cake Tier */}
              <rect x="64" y="152" width="192" height="60" rx="12" fill="url(#cakeTierBottom)" />
              {/* Frosting scallop top edge on bottom tier */}
              <path
                d="M64 162 Q80 176 96 162 Q112 176 128 162 Q144 176 160 162 Q176 176 192 162 Q208 176 224 162 Q240 176 256 162 L256 152 L64 152 Z"
                fill="#FFF9FC"
                opacity="0.92"
              />
              {/* Champagne gold pearls */}
              {[84, 108, 134, 160, 186, 212, 236].map((cx) => (
                <circle key={cx} cx={cx} cy="204" r="3" fill="#E8C77B" />
              ))}

              {/* Top Cake Tier */}
              <rect x="88" y="96" width="144" height="56" rx="10" fill="url(#cakeTierTop)" />
              {/* Cream drip on top tier */}
              <path
                d="M88 106 Q102 122 116 106 Q130 120 144 106 Q158 122 172 106 Q186 120 200 106 Q216 122 232 106 L232 96 L88 96 Z"
                fill="#FFF9FC"
                opacity="0.95"
              />
              {/* Delicate gold ribbon line */}
              <rect x="88" y="144" width="144" height="4" fill="#E8C77B" opacity="0.85" />

              {/* Interactive Candles */}
              {candlePositions.map((cx, index) => {
                const isLit = litCandles[index];
                return (
                  <g
                    key={index}
                    onClick={() => toggleCandle(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCandle(index);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isLit
                        ? `Blow out candle ${index + 1}`
                        : `Relight candle ${index + 1}`
                    }
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Invisible generous hit target for mobile touch (>=44px) */}
                    <rect x={cx - 16} y="24" width="32" height="74" fill="transparent" />

                    {/* Candle Body */}
                    <rect
                      x={cx - 5}
                      y="58"
                      width="10"
                      height="38"
                      rx="3"
                      fill={index % 2 === 0 ? '#FFF9FC' : '#F7C9D4'}
                      stroke="#E8C77B"
                      strokeWidth="1"
                    />
                    {/* Gold spiral accent */}
                    <path
                      d={`M${cx - 4} 68 L${cx + 4} 65 M${cx - 4} 78 L${cx + 4} 75 M${cx - 4} 88 L${cx + 4} 85`}
                      stroke="#E8C77B"
                      strokeWidth="1.2"
                      opacity="0.8"
                    />
                    {/* Wick */}
                    <line
                      x1={cx}
                      y1="52"
                      x2={cx}
                      y2="58"
                      stroke="#24172F"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    {/* Flame or gentle smoke */}
                    {isLit ? (
                      <g>
                        <circle cx={cx} cy="40" r="18" fill="url(#flameGlow)" />
                        <path
                          d={`M${cx} 25 C${cx + 6} 35 ${cx + 6} 47 ${cx} 50 C${cx - 6} 47 ${cx - 6} 35 ${cx} 25 Z`}
                          fill="#E8C77B"
                          className={reducedMotion ? '' : 'animate-candle'}
                          style={{ transformOrigin: `${cx}px 50px` }}
                        />
                        <path
                          d={`M${cx} 32 C${cx + 3} 38 ${cx + 3} 45 ${cx} 48 C${cx - 3} 45 ${cx - 3} 38 ${cx} 32 Z`}
                          fill="#FFF9FC"
                          className={reducedMotion ? '' : 'animate-candle'}
                          style={{ transformOrigin: `${cx}px 48px` }}
                        />
                      </g>
                    ) : (
                      <motion.path
                        initial={{ opacity: 0.7, y: 4 }}
                        animate={{ opacity: 0, y: -16 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                        d={`M${cx} 50 Q${cx - 4} 42 ${cx + 2} 34 Q${cx + 5} 28 ${cx - 1} 22`}
                        fill="none"
                        stroke="#C9B8F0"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 space-y-4">
            <AnimatePresence mode="wait">
              {allBlownOut ? (
                <motion.div
                  key="wished"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1"
                >
                  <p className="font-serif text-xl sm:text-2xl text-[#E8C77B]">
                    Wish Made
                  </p>
                  <p className="text-sm text-[#FFF9FC]/85">
                    {birthdayConfig.celebration.afterBlowMessage}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="waiting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1"
                >
                  <p className="text-sm text-[#C9B8F0]">
                    {birthdayConfig.celebration.cakeInstruction}
                  </p>
                  <p className="text-xs text-[#E8C77B]/90 tabular-nums">
                    {litRemaining} of {candleCount} candles glowing
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {!allBlownOut ? (
                <button
                  type="button"
                  onClick={blowAllCandles}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E8C77B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1B1024] transition-colors hover:bg-[#F2D99B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] cursor-pointer whitespace-nowrap"
                >
                  <Wind className="h-4 w-4" aria-hidden="true" />
                  Blow Out Candles
                </button>
              ) : (
                <button
                  type="button"
                  onClick={relightCandles}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8C77B]/40 bg-[#2D1D3B] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFF9FC] transition-colors hover:border-[#E8C77B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] cursor-pointer whitespace-nowrap"
                >
                  <Flame className="h-4 w-4 text-[#E8C77B]" aria-hidden="true" />
                  Relight Candles
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  triggerCelebrationConfetti({ originX: 0.5, originY: 0.55, count: 95 })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-[#C9B8F0]/30 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFF9FC] transition-colors hover:border-[#F7C9D4]/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] cursor-pointer whitespace-nowrap"
              >
                <PartyPopper className="h-4 w-4 text-[#F7C9D4]" aria-hidden="true" />
                Launch Confetti
              </button>

              {hasCelebratedWish && !allBlownOut && (
                <button
                  type="button"
                  onClick={relightCandles}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#C9B8F0]/80 hover:text-[#FFF9FC] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={scrollToMemories}
          className="mt-10 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C9B8F0]/80 hover:text-[#E8C77B] transition-colors cursor-pointer py-2"
        >
          <span>Continue to Our Memories</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
