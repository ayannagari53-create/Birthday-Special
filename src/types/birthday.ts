export interface MemoryPhoto {
  id: string;
  /** Path relative to public/, e.g. "/images/gallery/photo-1.jpg" */
  src: string;
  alt: string;
  caption: string;
  date: string;
  location?: string;
  /** Optional aspect orientation for masonry balance */
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface TimelineMemory {
  id: string;
  yearOrEra: string;
  title: string;
  description: string;
  /** Optional photo path relative to public/, e.g. "/images/memories/era-1.jpg" */
  imageSrc?: string;
  imageAlt?: string;
}

export interface AppreciationCardItem {
  id: string;
  title: string;
  compliment: string;
  message: string;
  memoryNote?: string;
}

export interface BirthdayConfig {
  recipient: {
    /** Her first name or nickname; leave as "Dear Sister" until finalized */
    name: string;
    /** Optional short pet name or subtitle used in intimate sections */
    affectionateTitle: string;
    birthdayDate: string;
    senderName: string;
  };
  intro: {
    eyebrow: string;
    headline: string;
    message: string;
    ctaLabel: string;
    musicHint: string;
  };
  celebration: {
    eyebrow: string;
    headlinePrefix: string;
    wishText: string;
    cakeInstruction: string;
    candleCount: number;
    afterBlowMessage: string;
  };
  memories: {
    eyebrow: string;
    heading: string;
    subheading: string;
    featuredPhoto: MemoryPhoto;
    galleryPhotos: MemoryPhoto[];
    timeline: TimelineMemory[];
  };
  letter: {
    eyebrow: string;
    heading: string;
    envelopeLabel: string;
    salutation: string;
    /** Array of paragraphs — clearly editable without invented family stories */
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  appreciation: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cards: AppreciationCardItem[];
    hiddenSurprise: {
      lockedHint: string;
      unlockedTitle: string;
      unlockedMessage: string;
    };
  };
  gift: {
    eyebrow: string;
    heading: string;
    closedHint: string;
    openButtonLabel: string;
    revealTitle: string;
    revealMessage: string;
    giftDetailLabel: string;
    giftDetailValue: string;
    /** Luxury wrapped gift box visual asset */
    giftBoxImageSrc?: string;
    /** Keepsake reveal image */
    keepsakeImageSrc?: string;
  };
  finale: {
    eyebrow: string;
    headline: string;
    message: string;
    highlights: string[];
    replayLabel: string;
  };
  music: {
    /** YouTube video ID for background song playback */
    youtubeVideoId?: string;
    /** Fallback path to local MP3 placed inside public/audio/birthday-music.mp3 */
    src: string;
    trackTitle: string;
    artistOrNote: string;
  };
}
