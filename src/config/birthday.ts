import { BirthdayConfig } from '../types/birthday';

/**
 * ============================================================================
 * CENTRALIZED BIRTHDAY SURPRISE CONFIGURATION
 * ============================================================================
 * Edit this single file to personalize every name, date, photograph, caption,
 * heartfelt letter, appreciation card, gift reveal, and music track.
 *
 * PHOTO INSTRUCTIONS:
 *   1. Place your real photographs inside `public/images/gallery/` and
 *      `public/images/memories/`.
 *   2. Update the `src` paths below (e.g. "/images/gallery/photo-01.jpg").
 *   3. Until real photos are added, the site renders graceful archival
 *      keepsake frames so nothing ever appears broken.
 *
 * MUSIC INSTRUCTIONS:
 *   1. Place an appropriately licensed MP3 file at `public/audio/birthday-music.mp3`.
 *   2. If no MP3 file is present yet, a soft built-in Web Audio celesta melody
 *      plays automatically when she interacts with the music controls.
 * ============================================================================
 */
export const birthdayConfig: BirthdayConfig = {
  recipient: {
    // Replace with her first name or nickname when ready:
    name: 'My Dear Sister',
    affectionateTitle: 'To the light of our family',
    birthdayDate: 'Your Special Day',
    senderName: 'With all my love, Your Sibling',
  },

  intro: {
    eyebrow: 'A Private Keepsake',
    headline: 'A Little World Made Just for You',
    message: 'Someone special has prepared something just for you...',
    ctaLabel: 'Enter Your Surprise',
    musicHint: 'Sound turns on gently when you enter',
  },

  celebration: {
    eyebrow: 'The Celebration',
    headlinePrefix: 'Happy Birthday,',
    wishText:
      'May this new year bring you quiet mornings filled with warmth, laughter that stays long after the moment passes, and every joy you so effortlessly give to everyone around you.',
    cakeInstruction: 'Tap any candle flame to make a wish, or blow them all out together.',
    candleCount: 5,
    afterBlowMessage:
      'Every candle has carried your wish upward. Here is to your brightest chapter yet.',
  },

  memories: {
    eyebrow: 'Our Memories',
    heading: 'Moments Held in Time',
    subheading:
      'Every photograph holds a moment of grace, warmth, and the quiet joy you bring into our lives.',
    featuredPhoto: {
      id: 'featured-memory',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.26_AM_ed12e4f0.jpeg',
      alt: 'My sister seated gracefully in an ornate armchair wearing a cream and gold embroidered outfit',
      caption: 'Grace, poise, and a smile that lights up every room you walk into.',
      date: 'Featured Keepsake',
      location: 'Pure Elegance',
      aspect: 'portrait',
    },
    galleryPhotos: [
      {
        id: 'gal-1',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.57.02_AM_78dce85c.jpeg',
        alt: 'My sister smiling outdoors in a purple and white embroidered dress',
        caption: 'Radiant in purple — catching the light with that effortless smile.',
        date: 'Chapter I',
        location: 'Golden Hour',
        aspect: 'portrait',
      },
      {
        id: 'gal-2',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.22_AM_95276688.jpeg',
        alt: 'My sister standing by the family medal cabinet in cream and gold attire',
        caption: 'Surrounded by proud milestones — and you are still our favorite blessing.',
        date: 'Chapter II',
        location: 'Home',
        aspect: 'portrait',
      },
      {
        id: 'gal-3',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.24_AM_bb460786.jpeg',
        alt: 'Portrait of my sister in cream and gold embroidery',
        caption: 'Calm strength and gentle kindness, captured in a single frame.',
        date: 'Chapter III',
        location: 'Celebration',
        aspect: 'portrait',
      },
      {
        id: 'gal-4',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.27_AM_f8cb40c5.jpeg',
        alt: 'Full-length smiling portrait of my sister beneath the family trophy shelf',
        caption: 'A smile that turns ordinary evenings at home into cherished memories.',
        date: 'Chapter IV',
        location: 'Family Moments',
        aspect: 'portrait',
      },
      {
        id: 'gal-5',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.28_AM__1__c8fd4b58.jpeg',
        alt: 'Candid side-glance portrait of my sister in cream and gold',
        caption: 'Thoughtful, poised, and uniquely you in every little detail.',
        date: 'Chapter V',
        location: 'Memories',
        aspect: 'portrait',
      },
      {
        id: 'gal-6',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.28_AM_0d92e55e.jpeg',
        alt: 'Warm portrait of my sister facing the camera',
        caption: 'Here is to countless more moments of happiness, growth, and laughter ahead.',
        date: 'Chapter VI',
        location: 'Always',
        aspect: 'portrait',
      },
    ],
    timeline: [
      {
        id: 'tl-1',
        yearOrEra: 'Always Proud',
        title: 'Home & Milestones',
        description:
          'Standing right where so many proud family memories live — a reminder of how far you have come and how bright your path is.',
        imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.27_AM_f8cb40c5.jpeg',
        imageAlt: 'Portrait beneath the family trophy shelf',
      },
      {
        id: 'tl-2',
        yearOrEra: 'Pure Sunshine',
        title: 'Everyday Joy',
        description:
          'Your smile brings warmth to the simplest days and makes every shared moment unforgettable.',
        imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.57.02_AM_78dce85c.jpeg',
        imageAlt: 'Smiling outdoors in purple embroidered dress',
      },
      {
        id: 'tl-3',
        yearOrEra: 'Timeless Grace',
        title: 'Who You Are Today',
        description:
          'Kind-hearted, resilient, and shining with an elegance that comes straight from within.',
        imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.26_AM_ed12e4f0.jpeg',
        imageAlt: 'Seated portrait in ornate armchair',
      },
      {
        id: 'tl-4',
        yearOrEra: 'Today & Beyond',
        title: 'This Birthday & Always',
        description:
          'May every year ahead bring you deeper happiness, fulfilled dreams, and endless reasons to smile.',
        imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.21.28_AM_0d92e55e.jpeg',
        imageAlt: 'Warm birthday portrait',
      },
    ],
  },

  letter: {
    eyebrow: 'A Letter From My Heart',
    heading: 'Words Saved Just for Today',
    envelopeLabel: 'Tap the wax seal to open your letter',
    salutation: 'Dear Sister, ❤️',
    paragraphs: [
      'Happy Birthday to one of the most special people in my life!',
      "I don't think I say this often, but I'm really lucky to have you as my sister. Life wouldn't be the same without your presence, your silly moments, your little fights, and all the memories we've made together.",
      "Sometimes we fight, sometimes we annoy each other, and sometimes we don't even agree on the smallest things. But no matter what happens, you'll always have a special place in my heart.",
      'I may not express it every day, but I genuinely wish to see you happy, successful, and smiling in every phase of your life. You deserve all the happiness, love, success, and beautiful things this world has to offer.',
      'As you step into another year of your life, I hope all your dreams slowly turn into reality. May you always have reasons to smile, strength to face every challenge, and people around you who truly care about you.',
      "And remember, no matter how old we get or how busy life becomes, you'll always be my little sister, and I'll always be cheering for you.",
      'Thank you for being you. Thank you for being my sister.',
      'Once again, Happy Birthday! May this year bring you countless beautiful memories and everything your heart wishes for.',
    ],
    closing: 'With lots of love,',
    signature: 'Your Brother ❤️',
  },

  appreciation: {
    eyebrow: 'Why You Are Special',
    heading: 'Little Truths About You',
    subheading: 'Reveal each card one by one to unlock a hidden note waiting at the end.',
    cards: [
      {
        id: 'card-1',
        title: 'Your Gentle Kindness',
        compliment: '01 · Heart of Gold',
        message:
          'One of the things I admire most about you is your kind heart. You have a beautiful way of caring for people, making them feel important, and spreading happiness through even the smallest gestures. Never change that beautiful part of yourself. The world needs more people like you.',
      },
      {
        id: 'card-2',
        title: 'Your Quiet Resilience',
        compliment: '02 · Unshakeable Grace',
        message:
          "I know life isn't always easy, but I admire the way you keep moving forward. You have a strength that you might not even realize, and I'm genuinely proud of the person you're becoming. Always believe in yourself, because I know you can achieve amazing things.",
      },
      {
        id: 'card-3',
        title: 'Your Contagious Laughter',
        compliment: '03 · Pure Sunshine',
        message:
          "Your laughter has a special way of making everything better. Even the most ordinary moments become beautiful memories when you're around. Never lose that happiness, that craziness, and that wonderful smile. Life is simply more fun with you in it.",
      },
      {
        id: 'card-4',
        title: 'Your Thoughtful Eye',
        compliment: '04 · Details That Matter',
        message:
          "It's the little things about you that make you so special. The way you remember small details, care about people, and make an effort even when nobody asks you to. These little things might seem ordinary to you, but they mean a lot to the people around you, especially me.",
      },
      {
        id: 'card-5',
        title: 'Simply Being You',
        compliment: '05 · Irreplaceable',
        message:
          "Honestly, I don't need a special reason to appreciate you. Just being my sister makes you irreplaceable in my life. I'm grateful for every memory, every laugh, every little argument, and every moment we've shared. No matter how much life changes, you'll always be someone incredibly special to me.",
      },
    ],
    hiddenSurprise: {
      lockedHint: 'Reveal all 5 appreciation cards above to unlock a hidden message.',
      unlockedTitle: 'Secret Note Unlocked',
      unlockedMessage:
        'No matter how old we get, you will always have your brother cheering loudest for your happiness.',
    },
  },

  gift: {
    eyebrow: 'The Final Gift',
    heading: 'Something Wrapped With Care.',
    closedHint: 'A Little Something Just For You ❤️',
    openButtonLabel: 'Open Your Gift 🎁',
    revealTitle: 'A Promise & A Surprise',
    revealMessage:
      'More than anything wrapped in paper and ribbon, this is a promise from your brother: a special celebration day planned around everything that makes you smile, and a lifetime of cheering you on.',
    giftDetailLabel: 'Included Keepsake',
    giftDetailValue: 'One unforgettable celebration day — planned just the way you like it',
    giftBoxImageSrc: '/src/assets/images/luxury_birthday_gift_box_1796698920014.jpg',
    keepsakeImageSrc: '/src/assets/images/opened_gift_keepsake_bouquet_1796698919207.jpg',
  },

  finale: {
    eyebrow: 'Birthday Finale',
    headline: 'Happy Birthday, Always',
    message:
      'Thank you for walking through this little world made for you. Keep shining, keep dreaming, and know how deeply you are loved.',
    highlights: [
      'A Year of New Adventures',
      'Endless Warmth & Laughter',
      'Always Loved Beyond Measure',
    ],
    replayLabel: 'Replay the Surprise',
  },

  music: {
    youtubeVideoId: '2Bc9ET7XGDg',
    src: '/audio/birthday-music.mp3',
    trackTitle: 'Love Story',
    artistOrNote: 'Indila',
  },
};
