import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { WhyYouAreSpecial } from './components/appreciation/WhyYouAreSpecial';
import { BirthdayCelebration } from './components/birthday/BirthdayCelebration';
import { BirthdayFinale } from './components/finale/BirthdayFinale';
import { MemoriesSection } from './components/gallery/MemoriesSection';
import { GiftReveal } from './components/gift/GiftReveal';
import { SecretInvitation } from './components/intro/SecretInvitation';
import { HeartfeltLetter } from './components/letter/HeartfeltLetter';
import { NavigationBar } from './components/shared/NavigationBar';
import { Preloader } from './components/shared/Preloader';
import { SparkleCursor } from './components/shared/SparkleCursor';
import { StarfieldCanvas } from './components/shared/StarfieldCanvas';
import { birthdayConfig } from './config/birthday';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { triggerCelebrationConfetti } from './lib/confetti';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [resetToken, setResetToken] = useState(0);
  const reducedMotion = useReducedMotion();

  const audio = useAudioPlayer({
    src: birthdayConfig.music.src,
    youtubeVideoId: birthdayConfig.music.youtubeVideoId,
    initialVolume: 0.45,
  });

  const handleEnterSurprise = () => {
    audio.startPlayback();
    setEntered(true);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    window.setTimeout(() => {
      triggerCelebrationConfetti({ originX: 0.5, originY: 0.35, count: 90 });
    }, 350);
  };

  const handleReplay = () => {
    setResetToken((prev) => prev + 1);
    setEntered(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="relative min-h-screen midnight-velvet text-[#FFF9FC]">
      <Preloader />
      <StarfieldCanvas intensity={entered ? 'finale' : 'normal'} />
      <SparkleCursor />
      <NavigationBar audio={audio} entered={entered} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {!entered ? (
            <motion.div
              key="invitation-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.55 }}
            >
              <SecretInvitation onEnter={handleEnterSurprise} />
            </motion.div>
          ) : (
            <motion.div
              key="journey-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.65 }}
            >
              <BirthdayCelebration resetToken={resetToken} />
              <MemoriesSection />
              <HeartfeltLetter resetToken={resetToken} />
              <WhyYouAreSpecial resetToken={resetToken} />
              <GiftReveal resetToken={resetToken} />
              <BirthdayFinale onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
