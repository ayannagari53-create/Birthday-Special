import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PreloaderProps {
  onReady?: () => void;
}

export function Preloader({ onReady }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    const minDuration = reducedMotion ? 150 : 900;
    const startTime = performance.now();

    const finish = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);
      window.setTimeout(() => {
        if (!mounted) return;
        setVisible(false);
        onReady?.();
      }, remaining);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(finish).catch(finish);
    } else {
      finish();
    }

    return () => {
      mounted = false;
    };
  }, [reducedMotion, onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#180E20]"
          aria-label="Preparing your birthday experience"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            {/* Custom Botanical & Star Crest Monogram */}
            <svg
              width="76"
              height="76"
              viewBox="0 0 76 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <motion.circle
                cx="38"
                cy="38"
                r="34"
                stroke="#E8C77B"
                strokeWidth="1"
                strokeOpacity="0.45"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.85, ease: 'easeOut' }}
              />
              <motion.circle
                cx="38"
                cy="38"
                r="26"
                stroke="#C9B8F0"
                strokeWidth="0.75"
                strokeDasharray="3 4"
                strokeOpacity="0.45"
              />
              <motion.path
                d="M38 18L41.5 34.5L58 38L41.5 41.5L38 58L34.5 41.5L18 38L34.5 34.5L38 18Z"
                fill="#E8C77B"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.95 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.15 }}
                style={{ transformOrigin: '38px 38px' }}
              />
            </svg>
            <p className="font-serif text-lg tracking-wide text-[#F7C9D4]/90">
              Unfolding something special…
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
