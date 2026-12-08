import { useEffect, useState } from 'react';
import { AudioPlayerControls } from '../../hooks/useAudioPlayer';
import { birthdayConfig } from '../../config/birthday';
import { MusicPlayer } from './MusicPlayer';

interface NavigationBarProps {
  audio: AudioPlayerControls;
  entered: boolean;
}

const NAV_ITEMS = [
  { id: 'celebration', label: 'Celebration' },
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'appreciation', label: 'Special' },
  { id: 'gift', label: 'Gift' },
];

export function NavigationBar({ audio, entered }: NavigationBarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('celebration');

  useEffect(() => {
    if (!entered) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveId(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [entered]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!entered) {
    return (
      <header className="fixed top-0 inset-x-0 z-40 h-14 flex items-center justify-end px-4 sm:px-8 pointer-events-none">
        <div className="pointer-events-auto">
          <MusicPlayer audio={audio} compact />
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#1B1024]/85 backdrop-blur-md">
      {/* Hairline Journey Progress Indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#F7C9D4] via-[#E8C77B] to-[#C9B8F0] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="mx-auto max-w-6xl h-14 px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Wordmark */}
        <a
          href="#celebration"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('celebration');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#FFF9FC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C77B]"
        >
          {birthdayConfig.recipient.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Birthday journey sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b ${
                  isActive
                    ? 'text-[#E8C77B] border-[#E8C77B]'
                    : 'text-[#FFF9FC]/75 border-transparent hover:text-[#FFF9FC] hover:border-[#F7C9D4]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Persistent Music Control */}
        <div className="flex items-center shrink-0">
          <MusicPlayer audio={audio} compact />
        </div>
      </div>
    </header>
  );
}
