import { AnimatePresence, motion } from 'motion/react';
import { Eye, Mail, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { birthdayConfig } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HeartfeltLetterProps {
  resetToken: number;
}

export function HeartfeltLetter({ resetToken }: HeartfeltLetterProps) {
  const reducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [skipTyping, setSkipTyping] = useState(false);

  const fullBodyChars = useMemo(
    () => Array.from(birthdayConfig.letter.paragraphs.join('\n\n')),
    []
  );
  const totalChars = fullBodyChars.length;

  // Reset on Replay Experience
  useEffect(() => {
    setIsOpening(false);
    setIsOpen(false);
    setCharCount(0);
    setSkipTyping(false);
  }, [resetToken]);

  // Progressive typewriter effect when envelope opens
  useEffect(() => {
    if (!isOpen) return;
    if (reducedMotion || skipTyping) {
      setCharCount(totalChars);
      return;
    }

    if (charCount >= totalChars) return;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => Math.min(totalChars, prev + 3));
    }, 20);

    return () => window.clearTimeout(timer);
  }, [isOpen, charCount, totalChars, reducedMotion, skipTyping]);

  const isTypingComplete = charCount >= totalChars;
  const visibleText = useMemo(
    () => fullBodyChars.slice(0, charCount).join(''),
    [fullBodyChars, charCount]
  );
  const visibleParagraphs = visibleText.split('\n\n');

  const handleOpenEnvelope = () => {
    if (isOpening || isOpen) return;
    if (reducedMotion) {
      setIsOpen(true);
      setCharCount(totalChars);
      return;
    }
    setIsOpening(true);
    window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
    }, 420);
  };

  const handleReplayTyping = () => {
    setSkipTyping(false);
    setCharCount(0);
  };

  const handleCloseEnvelope = () => {
    setIsOpen(false);
    setIsOpening(false);
    setCharCount(0);
    setSkipTyping(false);
  };

  return (
    <section id="letter" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#E8C77B] mb-3">
            03 · {birthdayConfig.letter.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF9FC] tracking-tight">
            {birthdayConfig.letter.heading}
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-md"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="group relative w-full aspect-[4/3] rounded-2xl border border-[#E8C77B]/35 bg-gradient-to-br from-[#352148] via-[#2A193A] to-[#1E112B] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B] cursor-pointer overflow-hidden"
                aria-label="Open heartfelt birthday letter"
              >
                {/* Animated rising letter peek inside envelope */}
                <motion.div
                  aria-hidden="true"
                  animate={isOpening ? { y: -28, opacity: 1 } : { y: 12, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-x-6 top-6 bottom-8 rounded-lg bg-[#FFF9FC]/95 border border-[#E8C77B]/40 shadow-md"
                />

                {/* Decorative envelope flap lines */}
                <svg
                  viewBox="0 0 400 300"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M0 0 L200 155 L400 0"
                    fill="rgba(201, 184, 240, 0.08)"
                    stroke="rgba(232, 199, 123, 0.4)"
                    strokeWidth="1.5"
                    animate={
                      isOpening
                        ? { scaleY: -0.7, opacity: 0.45 }
                        : { scaleY: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: '200px 0px' }}
                  />
                  <path
                    d="M0 300 L145 170 M400 300 L255 170"
                    stroke="rgba(232, 199, 123, 0.18)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Wax Seal */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-5">
                  <motion.div
                    animate={isOpening ? { scale: 0.85, opacity: 0 } : { scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E8C77B]/70 bg-gradient-to-br from-[#8E3B63] to-[#5D2442] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105"
                  >
                    <Mail className="h-7 w-7 text-[#E8C77B]" aria-hidden="true" />
                  </motion.div>
                  <div className="space-y-1 text-center">
                    <p className="font-serif text-xl text-[#FFF9FC]">
                      For {birthdayConfig.recipient.name}
                    </p>
                    <p className="text-xs text-[#E8C77B]/90 tracking-wide">
                      {birthdayConfig.letter.envelopeLabel}
                    </p>
                  </div>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl"
            >
              <div className="paper-surface relative rounded-xl border border-[#E8C77B]/45 px-5 py-7 sm:px-11 sm:py-12 text-[#24172F] shadow-[0_24px_70px_rgba(0,0,0,0.48)]">
                {/* Subtle inner archival stationery border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-lg border border-[#7545A8]/15"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5 mb-6 border-b border-[#7545A8]/15">
                    <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#7545A8]">
                      {birthdayConfig.recipient.birthdayDate}
                    </span>

                    <div className="flex items-center gap-3">
                      {!isTypingComplete && (
                        <button
                          type="button"
                          onClick={() => setSkipTyping(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7545A8] hover:text-[#24172F] cursor-pointer py-1 px-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#7545A8]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Show Full Letter
                        </button>
                      )}
                      {isTypingComplete && !reducedMotion && (
                        <button
                          type="button"
                          onClick={handleReplayTyping}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7545A8]/80 hover:text-[#24172F] cursor-pointer py-1 px-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#7545A8]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Replay Typing
                        </button>
                      )}
                    </div>
                  </div>

                  <motion.p
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="font-handwriting text-3xl sm:text-4xl font-semibold text-[#7545A8] mb-5"
                  >
                    {birthdayConfig.letter.salutation}
                  </motion.p>

                  <div className="space-y-4 sm:space-y-5 font-handwriting text-[22px] sm:text-[26px] leading-[1.6] text-[#24172F]/90 min-h-[260px]">
                    {visibleParagraphs.map((para, index) => (
                      <p key={index}>
                        {para}
                        {!isTypingComplete &&
                          index === visibleParagraphs.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="inline-block w-0.5 h-6 ml-1 bg-[#7545A8] align-middle animate-pulse"
                            />
                          )}
                      </p>
                    ))}
                  </div>

                  {isTypingComplete && (
                    <motion.div
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-10 pt-6 border-t border-[#7545A8]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
                    >
                      <div className="space-y-1">
                        <p className="font-handwriting text-2xl sm:text-[26px] text-[#24172F]/85">
                          {birthdayConfig.letter.closing}
                        </p>
                        <p className="font-serif text-2xl sm:text-3xl font-semibold italic text-[#7545A8]">
                          {birthdayConfig.letter.signature}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleCloseEnvelope}
                        className="self-start sm:self-auto text-xs font-medium text-[#7545A8]/80 hover:text-[#24172F] underline underline-offset-4 cursor-pointer py-1.5 focus-visible:outline-2 focus-visible:outline-[#7545A8]"
                      >
                        Fold & Seal Envelope
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
