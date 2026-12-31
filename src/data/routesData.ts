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

export interface GalleryPhoto {
  src: string;
  fullSrc: string;
  alt: string;
}

export interface GallerySectionBlock {
  title: string;
  photos: GalleryPhoto[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CategoryPageContent {
  slug: string;
  eyebrow: string;
  pageTitle: string;
  idealTimeHeading: string;
  description: string;
  packageId: string;
  gallerySections: GallerySectionBlock[];
  faqs: FaqItem[];
  prevRoute: { label: string; path: string };
  nextRoute: { label: string; path: string };
  subRoutes?: { label: string; path: string }[];
}

const NEWBORN_SECTION_A: GalleryPhoto[] = [
  {
    src: '/images/gallery/nb-1.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'Parent hands cradling sleeping newborn in knit swaddle',
  },
  {
    src: '/images/gallery/nb-2-bw.jpg',
    fullSrc: '/images/pricing-newborn-sleep.jpg',
    alt: 'Fine-art monochrome portrait of sleeping newborn',
  },
  {
    src: '/images/gallery/nb-3-face.jpg',
    fullSrc: '/images/pricing-baby-macro.jpg',
    alt: 'Macro close-up of sleeping newborn cheek and lips',
  },
  {
    src: '/images/gallery/nb-6-mother.jpg',
    fullSrc: '/images/footer-video-poster.jpg',
    alt: 'Loving mother holding newborn by sunlit window',
  },
  {
    src: '/images/gallery/nb-4-hands.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'Delicate hands holding baby wrapped in oatmeal knit',
  },
  {
    src: '/images/gallery/nb-5-mirror.jpg',
    fullSrc: '/images/pricing-newborn-sleep.jpg',
    alt: 'Newborn nestled among soft blush rose petals',
  },
  {
    src: '/images/gallery/nb-7-mother-bw.jpg',
    fullSrc: '/images/footer-video-poster.jpg',
    alt: 'Timeless black and white mother and baby portrait',
  },
  {
    src: '/images/gallery/nb-8-rosy.jpg',
    fullSrc: '/images/pricing-baby-macro.jpg',
    alt: 'Rosy warm-light portrait of sleeping infant',
  },
];

const MATERNITY_SECTION_A: GalleryPhoto[] = [
  {
    src: '/images/gallery/mat-1.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Expectant mother in flowing blush silk maternity gown',
  },
  {
    src: '/images/gallery/mat-2-bw.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Classic monochrome maternity silhouette portrait',
  },
  {
    src: '/images/gallery/mat-3-hands.jpg',
    fullSrc: '/images/pricing-maternity-hands.jpg',
    alt: 'Expectant mother hands gently resting on baby bump',
  },
  {
    src: '/images/gallery/mat-4-silk.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Draped pastel chiffon maternity studio portrait',
  },
  {
    src: '/images/gallery/mat-5-drape.jpg',
    fullSrc: '/images/pricing-maternity-hands.jpg',
    alt: 'Soft window-lit close-up of silk maternity gown',
  },
  {
    src: '/images/gallery/mat-6-bw.jpg',
    fullSrc: '/images/pricing-maternity-hands.jpg',
    alt: 'Editorial black and white maternity hands detail',
  },
  {
    src: '/images/gallery/nb-6-mother.jpg',
    fullSrc: '/images/footer-video-poster.jpg',
    alt: 'Mother holding baby in warm golden studio light',
  },
  {
    src: '/images/gallery/nb-1.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'First days after maternity—newborn in knit swaddle',
  },
];

const STUDIO_HIGHLIGHTS: GalleryPhoto[] = [
  {
    src: '/images/gallery/nb-1.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'Baby Clicks Studio natural blush floral setup',
  },
  {
    src: '/images/gallery/mat-1.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Complimentary silk couture maternity wardrobe',
  },
  {
    src: '/images/gallery/nb-3-face.jpg',
    fullSrc: '/images/pricing-baby-macro.jpg',
    alt: 'Warm 26°C newborn cozy posing session',
  },
  {
    src: '/images/gallery/mat-3-hands.jpg',
    fullSrc: '/images/pricing-maternity-hands.jpg',
    alt: 'Soft daylight portrait window setup',
  },
];

export const CATEGORY_PAGES: Record<string, CategoryPageContent> = {
  '/maternity-photoshoot': {
    slug: '/maternity-photoshoot',
    eyebrow: 'Maternity Photoshoot',
    pageTitle: 'Glowing Silhouettes of Motherhood',
    idealTimeHeading: 'Ideal Time: Weeks 28 – 34 of Pregnancy',
    description:
      'Our maternity sessions celebrate the quiet strength and radiance of expecting mothers with 40+ complimentary couture silk gowns and soft natural light.',
    packageId: 'maternity',
    subRoutes: [{ label: 'Sreemantham Ceremony', path: '/maternity-photoshoot/sreemantham' }],
    gallerySections: [
      { title: 'Signature Maternity Portraits', photos: MATERNITY_SECTION_A },
      { title: 'Baby Clicks Studio Wardrobe & Light', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'When is the best time to book a maternity photoshoot?',
        answer:
          'Between 28 and 34 weeks is ideal—your bump is beautifully defined while you are still comfortable posing in flowing gowns.',
      },
      {
        question: 'Are maternity gowns and accessories included?',
        answer:
          'Yes. Every maternity session includes complimentary access to our curated studio wardrobe of 40+ blush, ivory, and silk gowns.',
      },
      {
        question: 'Can my partner and older children join the shoot?',
        answer:
          'Absolutely! Family and partner portraits are included in all maternity sessions at no additional fee.',
      },
    ],
    prevRoute: { label: 'Birthday Shoots', path: '/birthday-shoots' },
    nextRoute: { label: 'Sreemantham', path: '/maternity-photoshoot/sreemantham' },
  },

  '/maternity-photoshoot/sreemantham': {
    slug: '/maternity-photoshoot/sreemantham',
    eyebrow: 'Maternity · Sreemantham',
    pageTitle: 'Sreemantham Blessings & Tradition',
    idealTimeHeading: 'Ideal Time: 7th or 9th Month Ceremony',
    description:
      'From fresh jasmine garlands and glowing turmeric blessings to joyful family embraces, we capture every cherished moment of your Sreemantham.',
    packageId: 'maternity',
    gallerySections: [
      {
        title: 'Sreemantham & Traditional Portraits',
        photos: [
          MATERNITY_SECTION_A[2],
          MATERNITY_SECTION_A[0],
          MATERNITY_SECTION_A[4],
          MATERNITY_SECTION_A[3],
          MATERNITY_SECTION_A[1],
          MATERNITY_SECTION_A[5],
          MATERNITY_SECTION_A[6],
          MATERNITY_SECTION_A[7],
        ],
      },
      { title: 'Family Rituals & Silk Details', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'Do you cover Sreemantham ceremonies at home or a banquet hall?',
        answer:
          'Yes, our team travels to your home, temple, or celebration venue across the city with compact natural-fill lighting.',
      },
      {
        question: 'Do you capture both candid rituals and posed family group photos?',
        answer:
          'Yes—we document every traditional blessing unobtrusively and dedicate time for multi-generation couple and elders portraits.',
      },
    ],
    prevRoute: { label: 'Maternity Photoshoot', path: '/maternity-photoshoot' },
    nextRoute: { label: 'Newborn Baby Photoshoot', path: '/newborn-photoshoot' },
  },

  '/newborn-photoshoot': {
    slug: '/newborn-photoshoot',
    eyebrow: 'Newborn Baby Photoshoot',
    pageTitle: 'Precious Beginnings Captured Forever',
    idealTimeHeading: 'Ideal Time: 5–15 days old (can be done up to 30 days)',
    description:
      'Our newborn photography preserves the innocence, tiny details, and pure love of your little one’s first days in a warm 26°C sanctuary.',
    packageId: 'newborn',
    subRoutes: [{ label: 'Annaprasana Ceremony', path: '/newborn-photoshoot/annaprasana' }],
    gallerySections: [
      { title: 'Signature Newborn Portraits', photos: NEWBORN_SECTION_A },
      { title: 'Tiny Details & Baby Clicks Studio', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'When should we schedule our newborn photoshoot?',
        answer:
          'Ideally while you are in your 2nd or 3rd trimester so we can reserve your due-date window, and photograph baby between 5 and 15 days old.',
      },
      {
        question: 'Is the studio safe and warm enough for a newborn?',
        answer:
          'Yes. Our studio is heated to a cozy 26°C, sanitized before every session, and stocked with organic cashmere wraps and a private feeding lounge.',
      },
      {
        question: 'How long does a newborn session take?',
        answer:
          'Sessions are completely unhurried (around 2.5 to 3 hours) to allow plenty of time for feeding, soothing, and cuddle breaks.',
      },
    ],
    prevRoute: { label: 'Sreemantham', path: '/maternity-photoshoot/sreemantham' },
    nextRoute: { label: 'Annaprasana', path: '/newborn-photoshoot/annaprasana' },
  },

  '/newborn-photoshoot/annaprasana': {
    slug: '/newborn-photoshoot/annaprasana',
    eyebrow: 'Newborn · Annaprasana',
    pageTitle: 'Annaprasana First Feeding Milestones',
    idealTimeHeading: 'Ideal Time: 6th Month First Solid Food Ceremony',
    description:
      'Celebrate your baby’s sacred Annaprasana ritual with joyful candid photography, traditional silver vessel details, and loving family portraits.',
    packageId: 'newborn',
    gallerySections: [
      {
        title: 'Annaprasana Portraits & Milestones',
        photos: [
          NEWBORN_SECTION_A[5],
          NEWBORN_SECTION_A[2],
          NEWBORN_SECTION_A[7],
          NEWBORN_SECTION_A[0],
          NEWBORN_SECTION_A[6],
          NEWBORN_SECTION_A[3],
          NEWBORN_SECTION_A[1],
          NEWBORN_SECTION_A[4],
        ],
      },
      { title: 'Heirloom Family Frames', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'Can we book Annaprasana coverage at home or temple?',
        answer:
          'Yes! We photograph Annaprasana ceremonies at family homes, temples, and function venues, plus solo portraits in traditional pattu attire.',
      },
      {
        question: 'When will we receive our sneak-peek photos?',
        answer:
          'We deliver 5–8 edited preview portraits within 48 hours so you can share the milestone with family right away.',
      },
    ],
    prevRoute: { label: 'Newborn Baby Photoshoot', path: '/newborn-photoshoot' },
    nextRoute: { label: 'Pre-Birthday Photoshoot', path: '/pre-birthday-photoshoot' },
  },

  '/pre-birthday-photoshoot': {
    slug: '/pre-birthday-photoshoot',
    eyebrow: 'Pre-Birthday Photoshoot',
    pageTitle: 'Almost One — Playful Studio Stories',
    idealTimeHeading: 'Ideal Time: 10 – 11.5 Months Old',
    description:
      'Capture curious crawls, big toothless grins, and custom cake-smash fun ahead of your baby’s first birthday celebration.',
    packageId: 'mini',
    subRoutes: [
      { label: 'Baby Boy Sets', path: '/pre-birthday-photoshoot/baby-boy' },
      { label: 'Baby Girl Sets', path: '/pre-birthday-photoshoot/baby-girl' },
    ],
    gallerySections: [
      {
        title: 'Pre-Birthday & Cake Smash Portraits',
        photos: [
          NEWBORN_SECTION_A[2],
          NEWBORN_SECTION_A[5],
          NEWBORN_SECTION_A[0],
          NEWBORN_SECTION_A[7],
          NEWBORN_SECTION_A[3],
          NEWBORN_SECTION_A[1],
          NEWBORN_SECTION_A[4],
          NEWBORN_SECTION_A[6],
        ],
      },
      { title: 'Studio Props & Backdrops', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'How early before the 1st birthday should we shoot?',
        answer:
          'Book 3–4 weeks before the birthday party so your edited portraits are ready for invitations, welcome boards, and slideshows.',
      },
      {
        question: 'Do you provide themed outfits and cake-smash backdrops?',
        answer:
          'Yes! Each pre-birthday session includes two curated themes plus matching outfits and props for both baby boys and baby girls.',
      },
    ],
    prevRoute: { label: 'Annaprasana', path: '/newborn-photoshoot/annaprasana' },
    nextRoute: { label: 'Baby Boy', path: '/pre-birthday-photoshoot/baby-boy' },
  },

  '/pre-birthday-photoshoot/baby-boy': {
    slug: '/pre-birthday-photoshoot/baby-boy',
    eyebrow: 'Pre-Birthday · Baby Boy',
    pageTitle: 'Little Explorer Themes for Baby Boy',
    idealTimeHeading: 'Ideal Time: 10 – 11.5 Months Old',
    description:
      'Soft sage woodland sets, hot-air balloons, classic linen rompers, and pastel cake-smash backdrops tailored for baby boy milestones.',
    packageId: 'mini',
    subRoutes: [{ label: 'See Baby Girl Sets', path: '/pre-birthday-photoshoot/baby-girl' }],
    gallerySections: [
      {
        title: 'Baby Boy Studio Portraits',
        photos: [
          NEWBORN_SECTION_A[0],
          NEWBORN_SECTION_A[1],
          NEWBORN_SECTION_A[3],
          NEWBORN_SECTION_A[5],
          NEWBORN_SECTION_A[2],
          NEWBORN_SECTION_A[4],
          NEWBORN_SECTION_A[6],
          NEWBORN_SECTION_A[7],
        ],
      },
      { title: 'Props, Linen & Cake Smash', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'What themes are popular for Baby Boy pre-birthday shoots?',
        answer:
          'Our most requested themes are Hot-Air Balloon Explorer, Sage Woodland Prince, Classic Vintage Car, and Minimalist Linen Cake Smash.',
      },
      {
        question: 'Are outfits provided for baby boys?',
        answer:
          'Yes—knit suspenders, linen rompers, bowties, and soft knitted crowns are included in studio sizes 6–18 months.',
      },
    ],
    prevRoute: { label: 'Pre-Birthday Photoshoot', path: '/pre-birthday-photoshoot' },
    nextRoute: { label: 'Baby Girl', path: '/pre-birthday-photoshoot/baby-girl' },
  },

  '/pre-birthday-photoshoot/baby-girl': {
    slug: '/pre-birthday-photoshoot/baby-girl',
    eyebrow: 'Pre-Birthday · Baby Girl',
    pageTitle: 'Blush Petals & Fairy-Tale Baby Girl Sets',
    idealTimeHeading: 'Ideal Time: 10 – 11.5 Months Old',
    description:
      'Handcrafted blush rose arches, pastel silk dresses, floral swings, and dreamy golden studio light celebrating your little girl turning one.',
    packageId: 'mini',
    subRoutes: [{ label: 'See Baby Boy Sets', path: '/pre-birthday-photoshoot/baby-boy' }],
    gallerySections: [
      {
        title: 'Baby Girl Studio Portraits',
        photos: [
          NEWBORN_SECTION_A[7],
          NEWBORN_SECTION_A[2],
          NEWBORN_SECTION_A[4],
          MATERNITY_SECTION_A[0],
          NEWBORN_SECTION_A[5],
          NEWBORN_SECTION_A[3],
          NEWBORN_SECTION_A[0],
          NEWBORN_SECTION_A[6],
        ],
      },
      { title: 'Floral Arches & Tulle Wardrobe', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'What outfits and headbands are included for Baby Girl?',
        answer:
          'Our studio features blush tulle dresses, floral lace rompers, pearl crowns, and handmade flower headbands tailored for 1-year-olds.',
      },
      {
        question: 'Can we add a floral milk bath after the cake smash?',
        answer:
          'Yes! Warm chamomile & rose-petal tub splashes are a parent favorite and keep clean-up fun and tear-free.',
      },
    ],
    prevRoute: { label: 'Baby Boy', path: '/pre-birthday-photoshoot/baby-boy' },
    nextRoute: { label: 'Birthday Shoots', path: '/birthday-shoots' },
  },

  '/birthday-shoots': {
    slug: '/birthday-shoots',
    eyebrow: 'Birthday Shoots',
    pageTitle: 'Milestone Birthdays Full of Wonder',
    idealTimeHeading: 'Ideal Time: 1st Birthday & Annual Milestones',
    description:
      'From intimate cake cuttings to grand family birthday celebrations, we preserve every joyful laugh, decor detail, and loving hug.',
    packageId: 'newborn',
    subRoutes: [{ label: 'Pre-Birthday Photoshoot', path: '/pre-birthday-photoshoot' }],
    gallerySections: [
      {
        title: 'Birthday Celebration Portraits',
        photos: [
          NEWBORN_SECTION_A[5],
          NEWBORN_SECTION_A[0],
          MATERNITY_SECTION_A[6],
          NEWBORN_SECTION_A[2],
          NEWBORN_SECTION_A[7],
          NEWBORN_SECTION_A[4],
          NEWBORN_SECTION_A[6],
          NEWBORN_SECTION_A[1],
        ],
      },
      { title: 'Studio & Event Highlights', photos: STUDIO_HIGHLIGHTS },
    ],
    faqs: [
      {
        question: 'Do you cover both birthday parties and studio birthday portraits?',
        answer:
          'Yes—we offer dedicated studio milestone portraits as well as full event photography coverage at party venues.',
      },
      {
        question: 'How many edited photos do we receive?',
        answer:
          'Studio birthday sessions include 35–45 retouched portraits, while event coverage delivers 75+ curated high-resolution memories.',
      },
    ],
    prevRoute: { label: 'Baby Girl', path: '/pre-birthday-photoshoot/baby-girl' },
    nextRoute: { label: 'Maternity Photoshoot', path: '/maternity-photoshoot' },
  },
};
