export type ArtworkVariant = 'bahrain-london' | 'classic-market';
export type LogoPlacement = 'top-left' | 'top-right' | 'none';

export interface PostConfig {
  artwork: ArtworkVariant;
  accentColor: string;
  logoPlacement: LogoPlacement;
  showHandle: boolean;
  handle: string;
  kicker: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const FABRIC_COLORS = [
  { name: 'Fabric Crimson', hex: '#DE353B' },
  { name: 'Deep Red', hex: '#DC343A' },
  { name: 'Brand Charcoal', hex: '#1E1E1E' },
] as const;

export const ARTWORK_ASSETS: Record<
  ArtworkVariant,
  { src: string; label: string; description: string }
> = {
  'bahrain-london': {
    src: '/src/assets/images/fabric_xmas_ornament_agency_1797955340001.jpg',
    label: 'Bahrain & London Globe',
    description: 'Includes bow, gold cap, London & Manama skyline inside the ornament.',
  },
  'classic-market': {
    src: '/src/assets/images/fabric_xmas_ornament_1797955340684.jpg',
    label: 'Classic Market Globe',
    description: 'Traditional snowy Christmas market scene matching the reference interior.',
  },
};

export const DEFAULT_POST_CONFIG: PostConfig = {
  artwork: 'bahrain-london',
  accentColor: '#DE353B',
  logoPlacement: 'top-left',
  showHandle: true,
  handle: '@fabricdigital',
  kicker: 'Warm Wishes! Festive Season Is Here',
  headlineLine1: 'Merry Christmas',
  headlineLine2: '& Happy Holidays',
  subtitleLine1: 'Crafting websites, mobile apps & digital',
  subtitleLine2: 'experiences from Bahrain to London.',
  ctaLabel: 'Visit fabricit.com',
  ctaUrl: 'https://www.fabricit.com/index.php',
};

export const REFERENCE_IMAGE_PATH = '/assets/aistudio/image_6__2__7e95ebc6.png';
export const FABRIC_LOGO_COLOR_SVG = '/assets/fabric/fabric-logo-color.svg';

export const DEFAULT_INSTAGRAM_CAPTION = `Wishing our clients, partners, and friends across Bahrain, London, and around the world a very Merry Christmas and a bright New Year. 🎄✨

Thank you for letting us craft memorable websites, mobile apps, and digital experiences with you throughout the year. Here’s to fresh ideas and bold digital moments ahead!

Explore our work → fabricit.com

#FabricDigital #MerryChristmas #SeasonsGreetings #HappyHolidays #DigitalAgency #Bahrain #London #WebDesign #MobileApps #UXUI`;
