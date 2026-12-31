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

const PHOTO_POOL = {
  heroNewborn: {
    src: '/images/hero-newborn.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'Parent hands cradling sleeping newborn in knit swaddle',
  },
  newbornBlushWrap: {
    src: '/images/stock/newborn-blush-wrap.jpg',
    fullSrc: '/images/stock/newborn-blush-wrap.jpg',
    alt: 'Sleeping newborn baby wrapped in soft blush-cream knitwear',
  },
  newbornBlueKnit: {
    src: '/images/stock/newborn-blue-knit.jpg',
    fullSrc: '/images/stock/newborn-blue-knit.jpg',
    alt: 'Close-up of peacefully sleeping newborn in soft knit beanie',
  },
  newbornBw: {
    src: '/images/gallery/nb-2-bw.jpg',
    fullSrc: '/images/pricing-newborn-sleep.jpg',
    alt: 'Fine-art monochrome portrait of sleeping newborn',
  },
  newbornMacro: {
    src: '/images/gallery/nb-3-face.jpg',
    fullSrc: '/images/pricing-baby-macro.jpg',
    alt: 'Macro portrait of sleeping newborn cheeks and tiny lips',
  },
  newbornHands: {
    src: '/images/gallery/nb-4-hands.jpg',
    fullSrc: '/images/hero-newborn.jpg',
    alt: 'Tender parent hands cradling oatmeal knit swaddle',
  },
  motherWindow: {
    src: '/images/footer-video-poster.jpg',
    fullSrc: '/images/footer-video-poster.jpg',
    alt: 'Loving mother holding baby in soft sunlit studio window',
  },
  motherBw: {
    src: '/images/gallery/nb-7-mother-bw.jpg',
    fullSrc: '/images/footer-video-poster.jpg',
    alt: 'Classic black and white mother and infant embrace',
  },
  maternityBlush: {
    src: '/images/maternity-bump.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Expectant mother in flowing blush silk maternity gown',
  },
  maternityBlue: {
    src: '/images/stock/maternity-blue-gown.jpg',
    fullSrc: '/images/stock/maternity-blue-gown.jpg',
    alt: 'Expectant mother in flowing royal blue gown in golden hour light',
  },
  maternityRed: {
    src: '/images/stock/maternity-red-dress.jpg',
    fullSrc: '/images/stock/maternity-red-dress.jpg',
    alt: 'Pregnant mother in flowing crimson dress cradling baby bump',
  },
  maternityHands: {
    src: '/images/pricing-maternity-hands.jpg',
    fullSrc: '/images/pricing-maternity-hands.jpg',
    alt: 'Mother hands gently resting on baby bump',
  },
  maternityBw: {
    src: '/images/gallery/mat-2-bw.jpg',
    fullSrc: '/images/maternity-bump.jpg',
    alt: 'Classic monochrome maternity silhouette portrait',
  },
  sreemanthamSaree: {
    src: '/images/stock/sreemantham-saree.jpg',
    fullSrc: '/images/stock/sreemantham-saree.jpg',
    alt: 'Expectant mother in ornate purple silk saree for Sreemantham ceremony',
  },
  indianMomBaby: {
    src: '/images/stock/indian-mom-baby.jpg',
    fullSrc: '/images/stock/indian-mom-baby.jpg',
    alt: 'Smiling mother in maroon traditional saree holding baby in festive attire',
  },
  infantYellowKnit: {
    src: '/images/stock/infant-yellow-knit.jpg',
    fullSrc: '/images/stock/infant-yellow-knit.jpg',
    alt: 'Joyful 6-month-old baby smiling in cozy yellow sweater',
  },
  infantOliveOveralls: {
    src: '/images/stock/infant-olive-overalls.jpg',
    fullSrc: '/images/stock/infant-olive-overalls.jpg',
    alt: 'Smiling baby sitting happily in olive overalls in warm daylight',
  },
  babyBoyBalloons: {
    src: '/images/stock/baby-boy-balloons.jpg',
    fullSrc: '/images/stock/baby-boy-balloons.jpg',
    alt: 'Laughing toddler boy surrounded by pastel blue balloons and teddy prop',
  },
  babyBoySuspenders: {
    src: '/images/stock/baby-boy-suspenders.jpg',
    fullSrc: '/images/stock/baby-boy-suspenders.jpg',
    alt: 'Playful toddler boy in suspenders and bow tie holding balloons',
  },
  babyGirlCakesmash: {
    src: '/images/stock/baby-girl-cakesmash.jpg',
    fullSrc: '/images/stock/baby-girl-cakesmash.jpg',
    alt: 'Happy baby girl in pink tulle dress celebrating first birthday cake smash',
  },
  babyGirlLavender: {
    src: '/images/stock/baby-girl-lavender.jpg',
    fullSrc: '/images/stock/baby-girl-lavender.jpg',
    alt: 'Toddler girl in ruffled lavender dress behind birthday cake',
  },
};

const STUDIO_HIGHLIGHTS: GalleryPhoto[] = [
  PHOTO_POOL.heroNewborn,
  PHOTO_POOL.maternityBlush,
  PHOTO_POOL.newbornBlushWrap,
  PHOTO_POOL.babyGirlCakesmash,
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
      {
        title: 'Signature Maternity Portraits',
        photos: [
          PHOTO_POOL.maternityBlush,
          PHOTO_POOL.maternityBlue,
          PHOTO_POOL.maternityRed,
          PHOTO_POOL.sreemanthamSaree,
          PHOTO_POOL.maternityHands,
          PHOTO_POOL.maternityBw,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.motherWindow,
        ],
      },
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
          PHOTO_POOL.sreemanthamSaree,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.maternityRed,
          PHOTO_POOL.maternityBlush,
          PHOTO_POOL.maternityBlue,
          PHOTO_POOL.maternityHands,
          PHOTO_POOL.maternityBw,
          PHOTO_POOL.motherWindow,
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
      {
        title: 'Signature Newborn Portraits',
        photos: [
          PHOTO_POOL.newbornBlushWrap,
          PHOTO_POOL.heroNewborn,
          PHOTO_POOL.newbornBlueKnit,
          PHOTO_POOL.newbornBw,
          PHOTO_POOL.newbornMacro,
          PHOTO_POOL.newbornHands,
          PHOTO_POOL.motherWindow,
          PHOTO_POOL.motherBw,
        ],
      },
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
          PHOTO_POOL.infantYellowKnit,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.infantOliveOveralls,
          PHOTO_POOL.newbornBlushWrap,
          PHOTO_POOL.newbornBlueKnit,
          PHOTO_POOL.motherWindow,
          PHOTO_POOL.heroNewborn,
          PHOTO_POOL.motherBw,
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
          PHOTO_POOL.babyBoyBalloons,
          PHOTO_POOL.babyGirlCakesmash,
          PHOTO_POOL.babyBoySuspenders,
          PHOTO_POOL.babyGirlLavender,
          PHOTO_POOL.infantYellowKnit,
          PHOTO_POOL.infantOliveOveralls,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.newbornBlushWrap,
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
      'Soft sage woodland sets, pastel blue balloons, classic linen suspenders, and playful cake-smash backdrops tailored for baby boy milestones.',
    packageId: 'mini',
    subRoutes: [{ label: 'See Baby Girl Sets', path: '/pre-birthday-photoshoot/baby-girl' }],
    gallerySections: [
      {
        title: 'Baby Boy Studio Portraits',
        photos: [
          PHOTO_POOL.babyBoyBalloons,
          PHOTO_POOL.babyBoySuspenders,
          PHOTO_POOL.infantOliveOveralls,
          PHOTO_POOL.newbornBlueKnit,
          PHOTO_POOL.infantYellowKnit,
          PHOTO_POOL.heroNewborn,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.newbornBw,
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
      'Handcrafted blush rose arches, pastel tulle dresses, lavender cake smashes, and dreamy golden studio light celebrating your little girl turning one.',
    packageId: 'mini',
    subRoutes: [{ label: 'See Baby Boy Sets', path: '/pre-birthday-photoshoot/baby-boy' }],
    gallerySections: [
      {
        title: 'Baby Girl Studio Portraits',
        photos: [
          PHOTO_POOL.babyGirlCakesmash,
          PHOTO_POOL.babyGirlLavender,
          PHOTO_POOL.infantYellowKnit,
          PHOTO_POOL.newbornBlushWrap,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.maternityBlush,
          PHOTO_POOL.newbornMacro,
          PHOTO_POOL.motherWindow,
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
          PHOTO_POOL.babyGirlCakesmash,
          PHOTO_POOL.babyBoyBalloons,
          PHOTO_POOL.babyGirlLavender,
          PHOTO_POOL.babyBoySuspenders,
          PHOTO_POOL.indianMomBaby,
          PHOTO_POOL.infantYellowKnit,
          PHOTO_POOL.infantOliveOveralls,
          PHOTO_POOL.motherWindow,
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
