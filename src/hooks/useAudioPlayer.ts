import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAudioPlayerOptions {
  src: string;
  youtubeVideoId?: string;
  initialVolume?: number;
}

export interface AudioPlayerControls {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  usingFallbackSynth: boolean;
  togglePlay: () => void;
  startPlayback: () => void;
  pausePlayback: () => void;
  toggleMute: () => void;
  setVolume: (value: number) => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Gentle pentatonic celesta notes (Hz) as a resilient fallback if external YouTube/MP3 audio is unavailable
const CELESTA_MELODY = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  987.77, // B5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  698.46, // F5
  880.0,  // A5
  698.46, // F5
  587.33, // D5
  523.25, // C5
];

let ytScriptPromise: Promise<void> | null = null;

function loadYouTubeIframeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) {
    return Promise.resolve();
  }
  if (ytScriptPromise) return ytScriptPromise;

  ytScriptPromise = new Promise<void>((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube API'));
      document.head.appendChild(script);
    }
  });

  return ytScriptPromise;
}

export function useAudioPlayer({
  src,
  youtubeVideoId,
  initialVolume = 0.45,
}: UseAudioPlayerOptions): AudioPlayerControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytReadyRef = useRef(false);
  const ytFailedRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(initialVolume);
  const [usingFallbackSynth, setUsingFallbackSynth] = useState(false);
  const [mp3Available, setMp3Available] = useState<boolean | null>(null);

  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  }, []);

  const playCelestaNote = useCallback((freq: number) => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.2);
    overtone.stop(now + 2.2);
  }, []);

  const startSynth = useCallback(() => {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextCtor();
      const master = ctx.createGain();
      master.gain.value = (isMutedRef.current ? 0 : volumeRef.current) * 0.22;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }

    stopSynth();
    playCelestaNote(CELESTA_MELODY[noteIdxRef.current % CELESTA_MELODY.length]);
    noteIdxRef.current += 1;

    synthTimerRef.current = window.setInterval(() => {
      playCelestaNote(CELESTA_MELODY[noteIdxRef.current % CELESTA_MELODY.length]);
      noteIdxRef.current += 1;
    }, 950);
  }, [playCelestaNote, stopSynth]);

  // Check silently if the local fallback MP3 file exists
  useEffect(() => {
    if (youtubeVideoId) return;
    let active = true;
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = volume;
    audio.muted = isMuted;

    const handleCanPlay = () => {
      if (!active) return;
      setMp3Available(true);
      setUsingFallbackSynth(false);
    };

    const handleError = () => {
      if (!active) return;
      setMp3Available(false);
      setUsingFallbackSynth(true);
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.src = src;
    audioRef.current = audio;

    return () => {
      active = false;
      audio.pause();
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [src, youtubeVideoId]);

  // Initialize hidden YouTube IFrame Player if youtubeVideoId is provided
  useEffect(() => {
    if (!youtubeVideoId) return;

    let cancelled = false;
    ytReadyRef.current = false;
    ytFailedRef.current = false;

    const host = document.createElement('div');
    host.style.position = 'fixed';
    host.style.left = '-9999px';
    host.style.top = '-9999px';
    host.style.width = '200px';
    host.style.height = '200px';
    host.style.opacity = '0';
    host.style.pointerEvents = 'none';
    host.setAttribute('aria-hidden', 'true');

    const inner = document.createElement('div');
    host.appendChild(inner);
    document.body.appendChild(host);
    ytContainerRef.current = host;

    loadYouTubeIframeAPI()
      .then(() => {
        if (cancelled || !window.YT?.Player) return;

        ytPlayerRef.current = new window.YT.Player(inner, {
          height: '200',
          width: '200',
          videoId: youtubeVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: youtubeVideoId,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              setUsingFallbackSynth(false);
              event.target.setVolume(Math.round(volumeRef.current * 100));
              if (isMutedRef.current) {
                event.target.mute();
              } else {
                event.target.unMute();
              }
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.playVideo();
                setIsPlaying(true);
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === 1) {
                setIsPlaying(true);
                setUsingFallbackSynth(false);
              } else if (event.data === 2) {
                setIsPlaying(false);
              } else if (event.data === 0) {
                event.target.playVideo();
              }
            },
            onError: () => {
              if (cancelled) return;
              ytFailedRef.current = true;
              setUsingFallbackSynth(true);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                startSynth();
                setIsPlaying(true);
              }
            },
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        ytFailedRef.current = true;
        setUsingFallbackSynth(true);
        if (pendingPlayRef.current) {
          pendingPlayRef.current = false;
          startSynth();
          setIsPlaying(true);
        }
      });

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy errors
        }
        ytPlayerRef.current = null;
      }
      if (ytContainerRef.current) {
        ytContainerRef.current.remove();
        ytContainerRef.current = null;
      }
    };
  }, [youtubeVideoId, startSynth]);

  // Sync volume & mute across YouTube, HTML5 Audio, and Web Audio fallback
  useEffect(() => {
    const effectiveVol = isMuted ? 0 : volume;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.round(volume * 100));
        if (isMuted) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
      } catch {
        // ignore if player not ready
      }
    }
    if (audioRef.current) {
      audioRef.current.volume = effectiveVol;
      audioRef.current.muted = isMuted;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        effectiveVol * 0.22,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, [stopSynth]);

  const startPlayback = useCallback(() => {
    if (youtubeVideoId && !ytFailedRef.current) {
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.setVolume(Math.round(volumeRef.current * 100));
          if (isMutedRef.current) {
            ytPlayerRef.current.mute();
          } else {
            ytPlayerRef.current.unMute();
          }
          ytPlayerRef.current.playVideo();
          setUsingFallbackSynth(false);
          setIsPlaying(true);
          return;
        } catch {
          // fall through to pending or fallback
        }
      }
      // Player script still loading — queue play for onReady
      pendingPlayRef.current = true;
      setIsPlaying(true);
      return;
    }

    const audio = audioRef.current;
    if (mp3Available && audio) {
      audio
        .play()
        .then(() => {
          setUsingFallbackSynth(false);
          setIsPlaying(true);
        })
        .catch(() => {
          setUsingFallbackSynth(true);
          startSynth();
          setIsPlaying(true);
        });
    } else {
      setUsingFallbackSynth(true);
      startSynth();
      setIsPlaying(true);
    }
  }, [youtubeVideoId, mp3Available, startSynth]);

  const pausePlayback = useCallback(() => {
    pendingPlayRef.current = false;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }, [isPlaying, pausePlayback, startPlayback]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback(
    (value: number) => {
      const clamped = Math.max(0, Math.min(1, value));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  return {
    isPlaying,
    isMuted,
    volume,
    usingFallbackSynth,
    togglePlay,
    startPlayback,
    pausePlayback,
    toggleMute,
    setVolume,
  };
}
