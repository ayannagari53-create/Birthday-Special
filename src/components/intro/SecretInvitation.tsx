import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SecretInvitationProps {
  onEnter: () => void;
}

export function SecretInvitation({ onEnter }: SecretInvitationProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="invitation"
      className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Soft ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-[#7545A8]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/3 h-[280px] w-[280px] rounded-full bg-[#F7C9D4]/12 blur-[90px]"
      />

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-2xl text-center flex flex-col items-center"
      >
        {/* Delicate celestial seal ornament */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C77B]/40 bg-[#2D1D3B]/70 shadow-[0_0_40px_rgba(232,199,123,0.18)]"
        >
          <Sparkles className="h-6 w-6 text-[#E8C77B]" aria-hidden="true" />
        </motion.div>

        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-4">
          {birthdayConfig.intro.eyebrow} · {birthdayConfig.recipient.birthdayDate}
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#FFF9FC] leading-[1.12] mb-6">
          {birthdayConfig.intro.headline}
        </h1>

        <p className="font-serif italic text-xl sm:text-2xl text-[#F7C9D4]/95 leading-relaxed max-w-xl mb-10">
          “{birthdayConfig.intro.message}”
        </p>

        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#E8C77B] via-[#F2D99B] to-[#E8C77B] px-8 py-4 text-sm sm:text-base font-semibold text-[#1B1024] shadow-[0_12px_36px_rgba(232,199,123,0.28)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B] whitespace-nowrap cursor-pointer"
          >
            <span>{birthdayConfig.intro.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <p className="text-xs text-[#C9B8F0]/75 tracking-wide">
            {birthdayConfig.intro.musicHint}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
