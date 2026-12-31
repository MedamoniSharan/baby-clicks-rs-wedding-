export interface NavSubItem {
  label: string;
  path: string;
  tagline: string;
}

export interface NavItemConfig {
  label: string;
  path: string;
  children?: NavSubItem[];
}

export const NAV_STRUCTURE: NavItemConfig[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Maternity Photoshoot',
    path: '/maternity-photoshoot',
    children: [
      {
        label: 'Sreemantham',
        path: '/maternity-photoshoot/sreemantham',
        tagline: 'Traditional baby shower & floral blessings',
      },
    ],
  },
  {
    label: 'Newborn Baby Photoshoot',
    path: '/newborn-photoshoot',
    children: [
      {
        label: 'Annaprasana',
        path: '/newborn-photoshoot/annaprasana',
        tagline: 'First feeding ceremony & heirloom portraits',
      },
    ],
  },
  {
    label: 'Pre-Birthday Photoshoot',
    path: '/pre-birthday-photoshoot',
    children: [
      {
        label: 'Baby Boy',
        path: '/pre-birthday-photoshoot/baby-boy',
        tagline: 'Woodland, pastel & storybook studio sets',
      },
      {
        label: 'Baby Girl',
        path: '/pre-birthday-photoshoot/baby-girl',
        tagline: 'Blush floral arch, fairy tulle & dreamy themes',
      },
    ],
  },
  { label: 'Birthday Shoots', path: '/birthday-shoots' },
];

export interface CategoryPageContent {
  slug: string;
  eyebrow: string;
  titleMain: string;
  titleMuted: string;
  subtitle: string;
  packageId: string;
  idealWindow: string;
  duration: string;
  deliverables: string;
  heroImage: string;
  secondaryImage: string;
  highlights: string[];
  parentRoute?: { label: string; path: string };
  relatedRoutes?: { label: string; path: string; description: string; image: string }[];
}

export const CATEGORY_PAGES: Record<string, CategoryPageContent> = {
  '/maternity-photoshoot': {
    slug: '/maternity-photoshoot',
    eyebrow: 'Maternity Photoshoot',
    titleMain: 'Glowing silhouettes',
    titleMuted: 'in soft silk & light',
    subtitle:
      'Celebrate the quiet beauty of motherhood with bespoke draped couture gowns, warm natural window lighting, and intimate partner portraits.',
    packageId: 'maternity',
    idealWindow: 'Weeks 28 – 34',
    duration: '90 min studio',
    deliverables: '30 edited portraits',
    heroImage: '/images/maternity-bump.jpg',
    secondaryImage: '/images/pricing-maternity-hands.jpg',
    highlights: [
      '40+ complimentary blush, ivory & silk maternity gowns',
      'Gentle posing guidance for solo, partner & sibling portraits',
      'Soft natural daylight & fine-art backlit silhouettes',
      'Private online heirloom gallery with print-ready files',
    ],
    relatedRoutes: [
      {
        label: 'Sreemantham',
        path: '/maternity-photoshoot/sreemantham',
        description:
          'Preserve traditional floral blessings, silk sarees, and joyful family rituals.',
        image: '/images/pricing-maternity-hands.jpg',
      },
    ],
  },
  '/maternity-photoshoot/sreemantham': {
    slug: '/maternity-photoshoot/sreemantham',
    eyebrow: 'Maternity · Ceremony',
    titleMain: 'Sreemantham rituals',
    titleMuted: 'framed with warmth',
    subtitle:
      'From fresh jasmine garlands and glowing turmeric blessings to candid family laughter, we document your Sreemantham ceremony with timeless grace.',
    packageId: 'maternity',
    idealWindow: '7th or 9th month',
    duration: '3 – 4 hrs coverage',
    deliverables: '60+ curated frames',
    heroImage: '/images/pricing-maternity-hands.jpg',
    secondaryImage: '/images/maternity-bump.jpg',
    highlights: [
      'Candid ritual storytelling + posed traditional portraits',
      'Rich true-to-life skin & Kanjeevaram silk color grading',
      'Multi-generation family, elders & couple frames included',
      'Optional fine-art linen keepsake album delivery',
    ],
    parentRoute: { label: 'Maternity Photoshoot', path: '/maternity-photoshoot' },
  },
  '/newborn-photoshoot': {
    slug: '/newborn-photoshoot',
    eyebrow: 'Newborn Baby Photoshoot',
    titleMain: 'Tiny fingers &',
    titleMuted: 'peaceful first days',
    subtitle:
      'Our warm 26°C newborn sanctuary is designed around your baby’s comfort—complete with organic knit swaddles, unhurried feeding breaks, and gentle posing.',
    packageId: 'newborn',
    idealWindow: 'Days 5 – 14',
    duration: '3 hrs unhurried',
    deliverables: '45 fine-art portraits',
    heroImage: '/images/hero-newborn.jpg',
    secondaryImage: '/images/pricing-newborn-sleep.jpg',
    highlights: [
      'Warm 26°C sanitized studio tailored for sleepy newborns',
      'Hand-knitted organic oatmeal & blush cashmere wraps',
      'Macro detail frames of tiny eyelashes, lips & toes',
      'Includes parent & sibling cuddle portraits at no extra cost',
    ],
    relatedRoutes: [
      {
        label: 'Annaprasana',
        path: '/newborn-photoshoot/annaprasana',
        description:
          'Capture your little one’s sacred first solid-food milestone surrounded by loved ones.',
        image: '/images/pricing-baby-macro.jpg',
      },
    ],
  },
  '/newborn-photoshoot/annaprasana': {
    slug: '/newborn-photoshoot/annaprasana',
    eyebrow: 'Newborn · Milestone Ceremony',
    titleMain: 'Annaprasana',
    titleMuted: 'blessings & first smiles',
    subtitle:
      'Honor your baby’s auspicious first taste of rice with crisp candid coverage of every ritual, traditional silver vessels, and joyful family embraces.',
    packageId: 'newborn',
    idealWindow: '6th month',
    duration: '2.5 – 3 hrs coverage',
    deliverables: '50+ edited portraits',
    heroImage: '/images/pricing-baby-macro.jpg',
    secondaryImage: '/images/pricing-newborn-sleep.jpg',
    highlights: [
      'Traditional ceremony coverage at home, temple, or venue',
      'Dedicated baby solo portraits in ethnic silk attire',
      'Grandparents, parents & sibling group heirloom frames',
      'Express preview highlights delivered within 48 hours',
    ],
    parentRoute: { label: 'Newborn Baby Photoshoot', path: '/newborn-photoshoot' },
  },
  '/pre-birthday-photoshoot': {
    slug: '/pre-birthday-photoshoot',
    eyebrow: 'Pre-Birthday Photoshoot',
    titleMain: 'Almost one —',
    titleMuted: 'playful studio stories',
    subtitle:
      'Celebrate eleven wonderful months of giggles, curious crawls, and cake-smash fun with custom-styled studio backdrops designed for your little star.',
    packageId: 'mini',
    idealWindow: 'Months 10 – 11.5',
    duration: '90 min themed set',
    deliverables: '35 joyful portraits',
    heroImage: '/images/pricing-newborn-sleep.jpg',
    secondaryImage: '/images/hero-newborn.jpg',
    highlights: [
      '2 bespoke themed backdrops + custom balloon & floral styling',
      'Optional creamy pastel cake-smash & warm bubble-bath splash',
      'Matching studio outfits & heirloom wooden props included',
      'High-resolution digital invite frames ready for your party',
    ],
    relatedRoutes: [
      {
        label: 'Baby Boy',
        path: '/pre-birthday-photoshoot/baby-boy',
        description:
          'Sage woodland, hot-air balloon & classic linen pre-birthday themes for boys.',
        image: '/images/pricing-newborn-sleep.jpg',
      },
      {
        label: 'Baby Girl',
        path: '/pre-birthday-photoshoot/baby-girl',
        description:
          'Blush floral arches, soft tulle tutus & whimsical garden themes for girls.',
        image: '/images/pricing-baby-macro.jpg',
      },
    ],
  },
  '/pre-birthday-photoshoot/baby-boy': {
    slug: '/pre-birthday-photoshoot/baby-boy',
    eyebrow: 'Pre-Birthday · Baby Boy',
    titleMain: 'Little explorer',
    titleMuted: 'themes for baby boy',
    subtitle:
      'Soft sage, warm oat, sky blue, and playful storybook props crafted for joyful baby boy portraits before his very first birthday.',
    packageId: 'mini',
    idealWindow: 'Months 10 – 11.5',
    duration: '90 min studio',
    deliverables: '35 retouched frames',
    heroImage: '/images/pricing-newborn-sleep.jpg',
    secondaryImage: '/images/hero-newborn.jpg',
    highlights: [
      'Vintage wicker hot-air balloon & woodland storybook sets',
      'Linen rompers, knit suspenders & tiny crown accessories',
      'Clean pastel cake-smash + warm milk-bath finale',
      'Ready-to-print birthday welcome board portrait included',
    ],
    parentRoute: { label: 'Pre-Birthday Photoshoot', path: '/pre-birthday-photoshoot' },
    relatedRoutes: [
      {
        label: 'Baby Girl Themes',
        path: '/pre-birthday-photoshoot/baby-girl',
        description: 'Explore our blush floral & fairy-tale tulle sets for baby girls.',
        image: '/images/pricing-baby-macro.jpg',
      },
    ],
  },
  '/pre-birthday-photoshoot/baby-girl': {
    slug: '/pre-birthday-photoshoot/baby-girl',
    eyebrow: 'Pre-Birthday · Baby Girl',
    titleMain: 'Blush petals &',
    titleMuted: 'fairy-tale baby girl sets',
    subtitle:
      'Delicate rose arches, pastel silk dresses, floral swings, and dreamy golden studio light celebrating your little princess turning one.',
    packageId: 'mini',
    idealWindow: 'Months 10 – 11.5',
    duration: '90 min studio',
    deliverables: '35 retouched frames',
    heroImage: '/images/pricing-baby-macro.jpg',
    secondaryImage: '/images/maternity-bump.jpg',
    highlights: [
      'Handcrafted blush rose arch & floral crescent moon set',
      'Couture pastel tulle dresses & dainty floral headbands',
      'Buttercream pastel cake-smash + petal bubble-bath splash',
      'Print-ready birthday invitation portrait delivered early',
    ],
    parentRoute: { label: 'Pre-Birthday Photoshoot', path: '/pre-birthday-photoshoot' },
    relatedRoutes: [
      {
        label: 'Baby Boy Themes',
        path: '/pre-birthday-photoshoot/baby-boy',
        description: 'Explore our woodland & hot-air balloon sets for baby boys.',
        image: '/images/pricing-newborn-sleep.jpg',
      },
    ],
  },
  '/birthday-shoots': {
    slug: '/birthday-shoots',
    eyebrow: 'Birthday Shoots',
    titleMain: 'Milestone birthdays',
    titleMuted: 'full of laughter & wonder',
    subtitle:
      'Whether an intimate first birthday gathering or a grand themed celebration, we capture every candle wish, joyful clap, and family hug.',
    packageId: 'newborn',
    idealWindow: '1st Birthday & Beyond',
    duration: '2 – 4 hrs studio / venue',
    deliverables: '75+ edited memories',
    heroImage: '/images/hero-newborn.jpg',
    secondaryImage: '/images/pricing-baby-macro.jpg',
    highlights: [
      'Studio milestone portraits + live birthday event storytelling',
      'Pre-event solo & family portraits before guests arrive',
      'Cake cutting, decor details & candid guest emotions',
      'Custom heirloom album & full-resolution digital archive',
    ],
    relatedRoutes: [
      {
        label: 'Pre-Birthday Photoshoot',
        path: '/pre-birthday-photoshoot',
        description:
          'Book a themed pre-birthday session ahead of the party for invites and welcome boards.',
        image: '/images/pricing-newborn-sleep.jpg',
      },
    ],
  },
};
