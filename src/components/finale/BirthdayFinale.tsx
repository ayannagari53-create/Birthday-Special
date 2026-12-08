import { motion } from 'motion/react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface BirthdayFinaleProps {
  onReplay: () => void;
}

export function BirthdayFinale({ onReplay }: BirthdayFinaleProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="finale"
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-24 px-6 overflow-hidden border-t border-white/10"
    >
      {/* Gentle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[420px] w-[680px] rounded-full bg-gradient-to-t from-[#7545A8]/30 via-[#F7C9D4]/12 to-transparent blur-[120px]"
      />

      {/* Subtle floating decorative hearts (disabled under reduced-motion) */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[14, 28, 48, 68, 84].map((leftPct, i) => (
            <motion.div
              key={leftPct}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '-20%', opacity: [0, 0.45, 0] }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                delay: i * 1.4,
                ease: 'linear',
              }}
              style={{ left: `${leftPct}%` }}
              className="absolute bottom-0 text-[#F7C9D4]/40"
            >
              <Heart className="h-4 w-4 fill-current" />
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-4">
          06 · {birthdayConfig.finale.eyebrow}
        </p>

        <h2 className="font-serif text-4xl sm:text-6xl font-semibold text-[#FFF9FC] leading-tight mb-6">
          {birthdayConfig.finale.headline}
        </h2>

        <p className="text-base sm:text-xl text-[#FFF9FC]/85 leading-relaxed max-w-2xl mx-auto mb-10">
          {birthdayConfig.finale.message}
        </p>

        {/* Clean 3-column highlight strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 text-left">
          {birthdayConfig.finale.highlights.map((highlight, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/10 bg-[#1B1024]/70 px-5 py-4"
            >
              <span className="text-xs text-[#E8C77B] tabular-nums">0{idx + 1}</span>
              <p className="font-serif text-lg text-[#FFF9FC] mt-1">{highlight}</p>
            </div>
          ))}
        </div>

        <p className="font-handwriting text-3xl text-[#F7C9D4] mb-10">
          {birthdayConfig.recipient.senderName}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-2.5 rounded-xl border border-[#E8C77B]/50 bg-[#24172F]/90 px-7 py-3.5 text-sm font-medium text-[#FFF9FC] transition-colors hover:border-[#E8C77B] hover:bg-[#7545A8]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 text-[#E8C77B]" aria-hidden="true" />
          <span>{birthdayConfig.finale.replayLabel}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#F7C9D4]" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
