import { useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AudioPlayerControls } from '../../hooks/useAudioPlayer';
import { birthdayConfig } from '../../config/birthday';

interface MusicPlayerProps {
  audio: AudioPlayerControls;
  compact?: boolean;
}

export function MusicPlayer({ audio, compact = false }: MusicPlayerProps) {
  const [showVolume, setShowVolume] = useState(false);

  return (
    <div className="relative flex items-center gap-1.5">
      <button
        type="button"
        onClick={audio.togglePlay}
        aria-label={audio.isPlaying ? 'Pause background music' : 'Play background music'}
        className="inline-flex items-center gap-2 rounded-lg border border-[#E8C77B]/30 bg-[#24172F]/85 px-3 py-2 text-xs font-medium text-[#FFF9FC] transition-colors hover:border-[#E8C77B]/70 hover:bg-[#7545A8]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] whitespace-nowrap shrink-0 min-h-[40px]"
      >
        {audio.isPlaying ? (
          <Pause className="h-3.5 w-3.5 text-[#E8C77B]" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 text-[#E8C77B]" aria-hidden="true" />
        )}
        <span className={compact ? 'hidden sm:inline' : 'inline'}>
          {audio.isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setShowVolume((prev) => !prev)}
        aria-label="Toggle audio volume controls"
        aria-expanded={showVolume}
        className="inline-flex items-center justify-center rounded-lg border border-[#C9B8F0]/25 bg-[#24172F]/85 p-2 text-[#C9B8F0] transition-colors hover:border-[#E8C77B]/60 hover:text-[#FFF9FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C77B] min-h-[40px] min-w-[40px]"
      >
        {audio.isMuted || audio.volume === 0 ? (
          <VolumeX className="h-4 w-4 text-[#F7C9D4]" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#E8C77B]" aria-hidden="true" />
        )}
      </button>

      {showVolume && (
        <div
          role="dialog"
          aria-label="Music controls"
          className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-[#C9B8F0]/25 bg-[#1B1024]/95 p-4 shadow-2xl backdrop-blur-md z-50"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#FFF9FC] truncate flex items-center gap-1.5">
                <Music className="h-3.5 w-3.5 text-[#E8C77B] shrink-0" aria-hidden="true" />
                {birthdayConfig.music.trackTitle}
              </p>
              <p className="text-[11px] text-[#C9B8F0]/75 truncate mt-0.5">
                {audio.usingFallbackSynth
                  ? 'Soft Celesta Arrangement'
                  : birthdayConfig.music.artistOrNote}
              </p>
            </div>
            <button
              type="button"
              onClick={audio.toggleMute}
              className="text-xs font-medium text-[#E8C77B] hover:underline focus-visible:outline-2 focus-visible:outline-[#E8C77B] shrink-0 px-1.5 py-1"
            >
              {audio.isMuted ? 'Unmute' : 'Mute'}
            </button>
          </div>

          <div className="pt-3 flex items-center gap-3">
            <label htmlFor="music-volume-slider" className="text-xs text-[#C9B8F0]/80 shrink-0">
              Volume
            </label>
            <input
              id="music-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={audio.isMuted ? 0 : audio.volume}
              onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
              className="w-full accent-[#E8C77B] cursor-pointer"
            />
            <span className="text-xs text-[#FFF9FC]/80 tabular-nums w-8 text-right">
              {Math.round((audio.isMuted ? 0 : audio.volume) * 100)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
