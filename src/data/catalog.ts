export type ProductCategory = 'Lips' | 'Eyes' | 'Face';
export type ProductFinish = 'Matte' | 'Dewy' | 'Satin';
export type Undertone = 'Cool' | 'Neutral' | 'Warm';
export type SkinDepth = 'Fair' | 'Light' | 'Medium' | 'Tan' | 'Deep';
export type LookMood = 'Editorial Matte' | 'Luminous Skin' | 'Evening Vinyl';

export interface ProductShade {
  code: string;
  name: string;
  hex: string;
  undertone: Undertone;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  finish: ProductFinish;
  price: number;
  wearHours: string;
  size: string;
  keyIngredient: string;
  description: string;
  editorialNote?: string;
  imageUrl?: string;
  imageAlt: string;
  studioIllustration?: 'vinyl-ink' | 'cheek-heat';
  shades: ProductShade[];
}

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/hero_maybelline_campaign_1797005303968.jpg';
export const STUDIO_EDITORIAL_IMAGE = '/src/assets/images/editorial_nyc_studio_1797005305198.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'super-stay-matte-ink',
    name: 'Super Stay Matte Ink',
    subtitle: 'Liquid Lipstick',
    category: 'Lips',
    finish: 'Matte',
    price: 11.99,
    wearHours: '16-Hour Hold',
    size: '5.0 ml / 0.17 fl oz',
    keyIngredient: 'Elastic Micro-Flex Polymers',
    description:
      'Saturated liquid matte color engineered with an arrow-tip precision applicator for crisp lip architecture that resists transfer, feathering, and fading.',
    editorialNote: 'Bestseller',
    imageUrl: '/src/assets/images/product_matte_ink_lip_1797005304333.jpg',
    imageAlt: 'Maybelline Super Stay Matte Ink liquid lipstick tubes on travertine stone',
    shades: [
      { code: '20', name: 'Pioneer', hex: '#9E1B24', undertone: 'Cool' },
      { code: '65', name: 'Seductress', hex: '#B4796B', undertone: 'Neutral' },
      { code: '117', name: 'Groundbreaker', hex: '#9B412D', undertone: 'Warm' },
      { code: '50', name: 'Voyager', hex: '#5D1924', undertone: 'Cool' },
      { code: '15', name: 'Lover', hex: '#B66371', undertone: 'Neutral' },
    ],
  },
  {
    id: 'lash-sensational-sky-high',
    name: 'Lash Sensational Sky High',
    subtitle: 'Lengthening Mascara',
    category: 'Eyes',
    finish: 'Satin',
    price: 13.49,
    wearHours: '24-Hour Lift',
    size: '7.2 ml / 0.24 fl oz',
    keyIngredient: 'Bamboo Extract & Lengthening Fibers',
    description:
      'A flexible tower-cone brush reaches from root to tip while lightweight bamboo extract delivers weightless vertical lift without flaking or smudging.',
    editorialNote: 'Iconic Formula',
    imageUrl: '/src/assets/images/product_sky_high_mascara_1797005303923.jpg',
    imageAlt: 'Maybelline Lash Sensational Sky High mascara tube and precision wand on limestone',
    shades: [
      { code: '801', name: 'Very Black', hex: '#141416', undertone: 'Neutral' },
      { code: '802', name: 'Cosmic Black', hex: '#08080A', undertone: 'Cool' },
      { code: '803', name: 'True Brown', hex: '#4A3026', undertone: 'Warm' },
      { code: '804', name: 'Burgundy Haze', hex: '#5B222B', undertone: 'Cool' },
    ],
  },
  {
    id: 'fit-me-matte-poreless',
    name: 'Fit Me Matte + Poreless',
    subtitle: 'Liquid Foundation',
    category: 'Face',
    finish: 'Matte',
    price: 10.99,
    wearHours: '12-Hour Balance',
    size: '30 ml / 1.0 fl oz',
    keyIngredient: 'Oil-Absorbing Micro-Powders',
    description:
      'Breathable medium coverage calibrated for normal-to-oily skin. Blurs visible texture with fine mineral pigments that adapt seamlessly to natural undertones.',
    editorialNote: '40 Shades',
    imageUrl: '/src/assets/images/product_fitme_foundation_1797005304771.jpg',
    imageAlt: 'Maybelline Fit Me Matte + Poreless frosted glass foundation bottles',
    shades: [
      { code: '110', name: 'Porcelain', hex: '#F1D9C5', undertone: 'Neutral' },
      { code: '128', name: 'Warm Nude', hex: '#DEC0A3', undertone: 'Warm' },
      { code: '220', name: 'Natural Beige', hex: '#CEAA89', undertone: 'Neutral' },
      { code: '310', name: 'Sun Beige', hex: '#B98C64', undertone: 'Warm' },
      { code: '360', name: 'Mocha', hex: '#754C35', undertone: 'Cool' },
    ],
  },
  {
    id: 'lifter-gloss-hyaluronic',
    name: 'Lifter Gloss Serum',
    subtitle: 'Hyaluronic Lip Gloss',
    category: 'Lips',
    finish: 'Dewy',
    price: 10.49,
    wearHours: '8-Hour Hydration',
    size: '5.4 ml / 0.18 fl oz',
    keyIngredient: 'Cross-Linked Hyaluronic Acid',
    description:
      'Cushiony non-sticky serum gloss that visibly smooths lip surface lines with reflective micro-pearls and moisture-binding hyaluronic acid.',
    editorialNote: 'Hydrating',
    imageUrl: '/src/assets/images/product_lifter_gloss_1797005305370.jpg',
    imageAlt: 'Maybelline Lifter Gloss faceted glass serum bottles on honed marble',
    shades: [
      { code: '003', name: 'Moon', hex: '#E5BEB8', undertone: 'Cool' },
      { code: '004', name: 'Silk', hex: '#C78A86', undertone: 'Neutral' },
      { code: '008', name: 'Stone', hex: '#A97C73', undertone: 'Warm' },
      { code: '009', name: 'Topaz', hex: '#C98E71', undertone: 'Warm' },
      { code: '016', name: 'Rust', hex: '#8F403A', undertone: 'Warm' },
    ],
  },
  {
    id: 'super-stay-vinyl-ink',
    name: 'Super Stay Vinyl Ink',
    subtitle: 'No-Budge Lip Lacquer',
    category: 'Lips',
    finish: 'Satin',
    price: 12.99,
    wearHours: '16-Hour Shine',
    size: '4.2 ml / 0.14 fl oz',
    keyIngredient: 'Color Lock Resin Complex',
    description:
      'Shake-to-activate vinyl pigment technology that sets into a mirror-sheen lacquer film with zero transfer across cups, collars, and long studio nights.',
    editorialNote: 'New Formula',
    studioIllustration: 'vinyl-ink',
    imageAlt: 'Maybelline Super Stay Vinyl Ink lacquer bottle',
    shades: [
      { code: '50', name: 'Wicked', hex: '#B91C2E', undertone: 'Cool' },
      { code: '35', name: 'Cheeky', hex: '#B77872', undertone: 'Neutral' },
      { code: '10', name: 'Lippy', hex: '#9E5855', undertone: 'Warm' },
      { code: '20', name: 'Coy', hex: '#C97B84', undertone: 'Cool' },
      { code: '55', name: 'Royal', hex: '#631D28', undertone: 'Neutral' },
    ],
  },
  {
    id: 'cheek-heat-gel-cream',
    name: 'Cheek Heat Gel-Cream',
    subtitle: 'Sheer Water-Based Blush',
    category: 'Face',
    finish: 'Dewy',
    price: 9.99,
    wearHours: '10-Hour Flush',
    size: '8.0 ml / 0.27 fl oz',
    keyIngredient: 'Oil-Free Botanical Gel Matrix',
    description:
      'Weightless water-infused gel-cream pigments that melt effortlessly with fingertips for a sunlit, second-skin flush without disturbing base foundation.',
    editorialNote: 'Sheer Build',
    studioIllustration: 'cheek-heat',
    imageAlt: 'Maybelline Cheek Heat Gel-Cream blush tube',
    shades: [
      { code: '15', name: 'Nude Burn', hex: '#C87867', undertone: 'Warm' },
      { code: '20', name: 'Rose Flush', hex: '#D47B8B', undertone: 'Cool' },
      { code: '25', name: 'Fuchsia Spark', hex: '#BD4B73', undertone: 'Cool' },
      { code: '30', name: 'Coral Ember', hex: '#DF6D54', undertone: 'Warm' },
    ],
  },
];

export interface CuratedTrioRecommendation {
  foundationShadeCode: string;
  lipProductId: string;
  lipShadeCode: string;
  cheekShadeCode: string;
  rationale: string;
}

export function getRecommendedTrio(
  undertone: Undertone,
  depth: SkinDepth,
  mood: LookMood
): CuratedTrioRecommendation {
  const foundationByDepth: Record<SkinDepth, string> = {
    Fair: '110',
    Light: '128',
    Medium: '220',
    Tan: '310',
    Deep: '360',
  };

  const cheekByUndertone: Record<Undertone, string> = {
    Cool: depth === 'Deep' || depth === 'Tan' ? '25' : '20',
    Neutral: depth === 'Deep' || depth === 'Tan' ? '15' : '20',
    Warm: depth === 'Fair' || depth === 'Light' ? '30' : '15',
  };

  let lipProductId = 'super-stay-matte-ink';
  let lipShadeCode = '20';

  if (mood === 'Editorial Matte') {
    lipProductId = 'super-stay-matte-ink';
    if (undertone === 'Cool') lipShadeCode = depth === 'Deep' ? '50' : '20';
    else if (undertone === 'Warm') lipShadeCode = '117';
    else lipShadeCode = depth === 'Fair' || depth === 'Light' ? '15' : '65';
  } else if (mood === 'Luminous Skin') {
    lipProductId = 'lifter-gloss-hyaluronic';
    if (undertone === 'Cool') lipShadeCode = '003';
    else if (undertone === 'Warm') lipShadeCode = depth === 'Deep' || depth === 'Tan' ? '016' : '009';
    else lipShadeCode = '004';
  } else {
    lipProductId = 'super-stay-vinyl-ink';
    if (undertone === 'Cool') lipShadeCode = depth === 'Deep' ? '55' : '50';
    else if (undertone === 'Warm') lipShadeCode = '10';
    else lipShadeCode = '35';
  }

  const rationaleMap: Record<LookMood, string> = {
    'Editorial Matte': `Balances ${undertone.toLowerCase()} undertones with soft-focus Fit Me coverage, a sculpted Cheek Heat tint, and 16-hour velvety Matte Ink pigment.`,
    'Luminous Skin': `Pairs breathable Fit Me base balance with water-infused Cheek Heat luminosity and hyaluronic-rich Lifter Gloss reflection.`,
    'Evening Vinyl': `Anchors ${depth.toLowerCase()} skin tones with seamless Fit Me matte depth, diffused blush dimension, and transfer-proof Vinyl Ink shine.`,
  };

  return {
    foundationShadeCode: foundationByDepth[depth],
    lipProductId,
    lipShadeCode,
    cheekShadeCode: cheekByUndertone[undertone],
    rationale: rationaleMap[mood],
  };
}
