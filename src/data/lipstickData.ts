export type ShadeUndertone = 'Warm' | 'Cool' | 'Neutral';

export interface LipstickShade {
  id: string;
  name: string;
  hex: string;
  secondaryHex: string;
  undertone: ShadeUndertone;
  finishNote: string;
  description: string;
  moodNote: string;
}

export interface AppFeature {
  number: string;
  title: string;
  description: string;
  iconName: 'camera' | 'palette' | 'image' | 'upload' | 'compass';
  featured?: boolean;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LIPSTICK_SHADES: LipstickShade[] = [
  {
    id: 'classic-red',
    name: 'Classic Red',
    hex: '#B31B2C',
    secondaryHex: '#8C1120',
    undertone: 'Neutral',
    finishNote: 'Timeless Crimson',
    description:
      'A balanced true-red lip color with clear, vibrant pigment that stands out cleanly in daytime or evening portraits.',
    moodNote: 'Statement & evening wear',
  },
  {
    id: 'rose-pink',
    name: 'Rose Pink',
    hex: '#C95C78',
    secondaryHex: '#A6415C',
    undertone: 'Cool',
    finishNote: 'Petal Rose',
    description:
      'A mid-tone floral rose lipstick shade that brings gentle warmth and natural definition to everyday portrait photos.',
    moodNote: 'Everyday effortless polish',
  },
  {
    id: 'nude-brown',
    name: 'Nude Brown',
    hex: '#9E6B5A',
    secondaryHex: '#7D5142',
    undertone: 'Warm',
    finishNote: 'Toasted Cocoa',
    description:
      'An understated earthy nude brown shade designed for soft, neutral lip definition without overpowering natural features.',
    moodNote: 'Minimalist neutral look',
  },
  {
    id: 'berry-wine',
    name: 'Berry Wine',
    hex: '#7A2048',
    secondaryHex: '#561332',
    undertone: 'Cool',
    finishNote: 'Crushed Mulberry',
    description:
      'A rich purple-tinted berry wine hue with plum depth, ideal for testing dramatic and refined lip color contrasts on photos.',
    moodNote: 'Rich editorial depth',
  },
  {
    id: 'coral-peach',
    name: 'Coral Peach',
    hex: '#D96B52',
    secondaryHex: '#B84E37',
    undertone: 'Warm',
    finishNote: 'Sunlit Terracotta',
    description:
      'A bright, warm coral-peach lipstick color that adds fresh radiance and luminous energy to sunlit portrait shots.',
    moodNote: 'Warm seasonal brightness',
  },
  {
    id: 'mauve',
    name: 'Mauve',
    hex: '#9A6379',
    secondaryHex: '#77485B',
    undertone: 'Cool',
    finishNote: 'Muted Lavender Rose',
    description:
      'A dusty rose-violet mauve shade blending soft pink with subtle purple undertones for a poised, contemporary finish.',
    moodNote: 'Subtle violet-rose balance',
  },
  {
    id: 'deep-maroon',
    name: 'Deep Maroon',
    hex: '#5E1624',
    secondaryHex: '#400D17',
    undertone: 'Neutral',
    finishNote: 'Velvet Garnet',
    description:
      'A bold, darkened burgundy-maroon lipstick shade crafted for high-contrast looks and classic vintage-inspired styling.',
    moodNote: 'Bold high-contrast look',
  },
  {
    id: 'soft-pink',
    name: 'Soft Pink',
    hex: '#D88FA0',
    secondaryHex: '#B97082',
    undertone: 'Neutral',
    finishNote: 'Blush Satin',
    description:
      'A delicate pastel-leaning blush pink lip color offering a gentle tint for subtle, natural-looking virtual makeup trials.',
    moodNote: 'Light daytime freshness',
  },
];

export const APP_FEATURES: AppFeature[] = [
  {
    number: '01',
    title: 'Virtual Lipstick Try-On',
    description:
      'Preview how digital lipstick shades appear on your own lips before deciding on a color, without applying physical cosmetics.',
    iconName: 'palette',
    featured: true,
  },
  {
    number: '02',
    title: 'Multiple Lipstick Shades',
    description:
      'Switch effortlessly across classic reds, soft pinks, warm nudes, corals, mauves, and deep berry hues in one organized shade library.',
    iconName: 'compass',
  },
  {
    number: '03',
    title: 'Photo-Based Lipstick Preview',
    description:
      'Generate a clean edited preview image directly from your portrait photo so you can inspect the full look calmly at your own pace.',
    iconName: 'image',
  },
  {
    number: '04',
    title: 'Easy Photo Upload',
    description:
      'Capture a new photo inside the app or select an existing portrait straight from your phone gallery in just a couple of taps.',
    iconName: 'upload',
  },
  {
    number: '05',
    title: 'Personalized Beauty Exploration',
    description:
      'Experiment freely with shades you have never worn before and discover lip colors that match your personal aesthetic and wardrobe.',
    iconName: 'camera',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Capture or Upload Your Photo',
    description:
      'Start with a clear front-facing photo. Capture a fresh shot with your camera or choose an existing portrait from your mobile gallery.',
    detail: 'Supports gallery photos and direct in-app photo capture',
  },
  {
    stepNumber: '02',
    title: 'Select Your Favorite Lipstick Shade',
    description:
      'Browse curated lipstick colors—from Classic Red and Nude Brown to Rose Pink and Berry Wine—and choose the shade you want to test.',
    detail: 'Curated shades spanning warm, cool, and neutral palettes',
  },
  {
    stepNumber: '03',
    title: 'Process Your Photo and Explore Your New Look',
    description:
      'Tap to apply the selected shade digitally to your lips and generate an edited preview image showing how the lipstick looks on your face.',
    detail: 'Clean photo-processed preview without live AR guesswork',
  },
];

export const WHY_CHOOSE_BENEFITS: { title: string; detail: string }[] = [
  {
    title: 'Explore different lipstick colors before choosing a look',
    detail:
      'Test bold reds, muted mauves, or soft neutrals visually on your own portrait before committing to a new shade.',
  },
  {
    title: 'Experiment with shades digitally',
    detail:
      'Try out multiple lipstick shades cleanly with zero physical swatches, makeup remover, or mess.',
  },
  {
    title: 'Easy photo-based experience',
    detail:
      'Upload a favorite gallery photo or capture a single clear portrait, then browse shades calmly without holding your camera steady.',
  },
  {
    title: 'Discover shades that complement your preferred style',
    detail:
      'See how different lip colors pair with your outfit, lighting, and personal look across your own photos.',
  },
  {
    title: 'Convenient virtual beauty exploration',
    detail:
      'Carry an effortless lipstick color changer in your pocket to test creative makeup ideas whenever inspiration strikes.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-tyron-lipstick',
    question: 'What is Tyron Lipstick?',
    answer:
      'Tyron Lipstick is a virtual lipstick try-on mobile app designed for photo-based beauty exploration. It lets you capture or upload a photo, select a lipstick shade, and generate an edited preview image showing how that color looks on your lips.',
  },
  {
    id: 'how-does-it-work',
    question: 'How does the virtual lipstick try-on app work?',
    answer:
      'The workflow takes three clear steps: first, capture a new portrait or upload an existing photo from your gallery; second, pick a lipstick shade from the color palette; third, process the image to view your edited photo with the digital lipstick applied.',
  },
  {
    id: 'try-different-colors',
    question: 'Can I try different lipstick colors on my photo?',
    answer:
      'Yes. You can apply and preview a wide variety of lipstick shades on your photo—including Classic Red, Rose Pink, Nude Brown, Berry Wine, Coral Peach, Mauve, Deep Maroon, and Soft Pink—to explore different looks.',
  },
  {
    id: 'live-camera-support',
    question: 'Does Tyron Lipstick support live camera makeup?',
    answer:
      'No. Tyron Lipstick is not a live camera or real-time AR filter app. Instead, it uses a photo-based workflow where you upload or capture a still photo, select your chosen shade, and process the image to generate a clean edited preview.',
  },
  {
    id: 'upload-existing-photo',
    question: 'Can I upload an existing photo?',
    answer:
      'Yes. You can pick any clear portrait photo stored in your phone gallery or take a fresh picture right when you are ready to test a new lipstick shade.',
  },
  {
    id: 'available-for-android',
    question: 'Is Tyron Lipstick available for Android?',
    answer:
      'Yes, Tyron Lipstick is available for Android devices and can be downloaded through Google Play.',
  },
  {
    id: 'how-to-download',
    question: 'How can I download Tyron Lipstick?',
    answer:
      'Click any Download App or Google Play button on this website to go straight to the official Tyron Lipstick listing on Google Play and install it on your Android device.',
  },
];

export const EDUCATIONAL_SECTIONS = [
  {
    title: 'Lipstick Shade Categories at a Glance',
    body: 'Lipstick shades typically fall into four versatile families: reds (ranging from bright scarlet to deep maroon), pinks and roses (from sheer blush to vivid petal pink), nudes and browns (soft beige, caramel, and cocoa tones), and berries or mauves (plum, wine, and violet-rose blends). Exploring shades across families helps you move comfortably beyond familiar habits.',
  },
  {
    title: 'Warm, Cool, and Neutral Lipstick Shades',
    body: 'Every lipstick color carries an undertone. Warm shades lean toward peach, coral, terracotta, or golden-brown bases. Cool shades feature blue, plum, berry, or crisp rose undertones. Neutral shades sit gracefully between warm and cool, making colors like balanced true red or soft dusty rose adaptable across different lighting.',
  },
  {
    title: 'How Photo-Based Virtual Lipstick Try-On Works',
    body: 'Unlike real-time camera filters that flicker as you move, a photo-based virtual lipstick tester works with a single still portrait. Once you capture or upload a photo and choose a shade, the app isolates the lip region and blends the selected pigment digitally onto your photo—producing a steady preview image you can inspect calmly.',
  },
  {
    title: 'Tips for Experimenting with Digital Lipstick Looks',
    body: 'Use a front-facing portrait taken in soft, even natural daylight so shadows do not distort how the lip color reads. Test contrasting pairs side-by-side—for example, try a warm Coral Peach alongside a cool Mauve or deep Berry Wine—to see which direction fits the outfit or occasion you have in mind.',
  },
];
