export type ToonCategory = 'western' | 'anime' | 'modern';

export type ToonStyleId = 
  | 'simpsons' | 'family-guy' | 'south-park' | 'rick-morty' // Western
  | 'shounen' | 'ghibli' // Anime
  | 'pixar' | 'adventure-time' | 'steven-universe'; // Modern/Kids

export interface StyleOption {
  id: ToonStyleId;
  label: string;
  category: ToonCategory;
  emoji: string;
  description: string;
  promptModifier: string;
}

export const TOON_STYLES: StyleOption[] = [
  // 1. Batı Animasyonu (Stylized & Basit Geometri)
  {
    id: 'simpsons',
    label: 'The Simpsons',
    category: 'western',
    emoji: '🍩',
    description: 'Yellow skin, bulbous eyes, overbite.',
    promptModifier: 'Target Domain: The Simpsons (Matt Groening). Rules: Skin color #FFD90F. Cylindrical eye shapes. Overbite (no chin definition). 4 fingers. Simple geometric hair shapes. Bias Check: Ensure yellow skin tone is applied regardless of original ethnicity.'
  },
  {
    id: 'family-guy',
    label: 'Family Guy',
    category: 'western',
    emoji: '📺',
    description: 'Seth MacFarlane style. 3/4 view eyes.',
    promptModifier: 'Target Domain: Family Guy (Seth MacFarlane). Rules: Large, round eyes with distinct pupils. Bold, uniform line weight. Flat shading (no gradients). Stiff posture. Simplistic nose shapes.'
  },
  {
    id: 'south-park',
    label: 'South Park',
    category: 'western',
    emoji: '🏔️',
    description: 'Paper cutout style. Geometric & Simple.',
    promptModifier: 'Target Domain: South Park. Rules: Construction paper texture. Cutout animation style. Body is a simple rectangle/trapezoid. Head is a perfect circle or oval. Eyes are large touching ovals. No nose. Mouth is a simple line or flap.'
  },
  {
    id: 'rick-morty',
    label: 'Rick & Morty',
    category: 'western',
    emoji: '🧪',
    description: 'Squiggly pupils, bean mouths.',
    promptModifier: 'Target Domain: Rick and Morty (Justin Roiland). Rules: Irregular "scribble" pupils. Bean-shaped heads/mouths. Thin, noodle-like limbs. Desaturated color palette. Sci-fi grunge aesthetic.'
  },

  // 2. Anime ve Manga (Detaylı & Abartılı Duygusallık)
  {
    id: 'shounen',
    label: 'Shounen (Naruto/One Piece)',
    category: 'anime',
    emoji: '⚔️',
    description: 'Sharp lines, dynamic action.',
    promptModifier: 'Target Domain: Shounen Anime (Naruto/One Piece style). Rules: Sharp jawlines and chin. Large, expressive eyes with detailed highlights. Spiky or flowing hair physics. Dramatic shading (Cel-shading). Focus on dynamic expression.'
  },
  {
    id: 'ghibli',
    label: 'Studio Ghibli',
    category: 'anime',
    emoji: '🍃',
    description: 'Miyazaki style. Soft, emotional.',
    promptModifier: 'Target Domain: Studio Ghibli (Hayao Miyazaki). Rules: Realistic facial proportions but stylized. Soft watercolor-like color palette. Detailed, flowing hair. Emotive eyes. Nostalgic atmosphere. High attention to texture.'
  },

  // 3. Hedef Kitle Odaklı (Çocuk ve Modern Animasyon)
  {
    id: 'pixar',
    label: 'Disney / Pixar',
    category: 'modern',
    emoji: '🎬',
    description: '3D Render. High fidelity geometry.',
    promptModifier: 'Target Domain: Pixar 3D Animation. Rules: 3D Rendered look (CGI). Subsurface scattering on skin. Large, friendly eyes (neoteny). Soft, rounded geometric shapes. Cinema-quality lighting and depth of field.'
  },
  {
    id: 'adventure-time',
    label: 'Adventure Time',
    category: 'modern',
    emoji: '🐕',
    description: 'Noodle arms, dot eyes.',
    promptModifier: 'Target Domain: Adventure Time. Rules: Dot eyes (or white circles). Noodle-like limbs (no joints). No nose. Thin line weight. Bright, flat, pastel colors. Whimsical and minimal geometry.'
  },
  {
    id: 'steven-universe',
    label: 'Steven Universe',
    category: 'modern',
    emoji: '⭐',
    description: 'Pastel palette, CalArts style.',
    promptModifier: 'Target Domain: Steven Universe. Rules: CalArts style (bean mouth, rounded features). Pastel color palette with starry/gem aesthetic. Soft, curvy body shapes. Expressive, shiny eyes. Thick, smooth line art.'
  }
];

export interface AppState {
  originalImage: string | null; // Base64
  generatedImage: string | null; // Base64
  selectedStyle: ToonStyleId;
  isGenerating: boolean;
  error: string | null;
}