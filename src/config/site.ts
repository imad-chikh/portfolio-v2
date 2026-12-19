import type { SocialLink } from '@/lib/types';

/**
 * SITE & BRANDING CONFIG
 * Personal details, contact info and SEO. Colors/fonts live in src/styles/tokens.css.
 */
export const site = {
  name: 'Imad Eddine Chikh',
  shortName: 'Imad',
  /** Monogram shown in the logo tile */
  initials: 'ic',
  role: 'Mobile engineer — Flutter',
  url: 'https://imadchikh.com',
  email: 'imadedinchikh@gmail.com',
  /** Shown on case study pages (as in the CV) */
  phone: '+213 793 66 68 43',
  bookingUrl: 'https://calendly.com/imadedinchikh/let-s-talk-30-min',
  cvUrl: '/cv/Imad-Eddine-Chikh-CV.pdf', // file lives in /public/cv
  replyTime: 'Replies within 24 hours',

  availability: {
    enabled: true,
    label: 'Available for part-time & freelance work',
    shortLabel: 'Open to part-time & freelance',
  },

  /** Primary call-to-action in the header */
  headerCta: { label: 'Hire me', href: '#contact' },

  socials: [
    { label: 'GitHub', href: 'https://github.com/imad-chikh' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/imad-eddine-chikh-133795218/' },
    { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01fc1692cd7e81e4d1' },
  ] satisfies SocialLink[],

  seo: {
    title: 'Imad Eddine Chikh — Flutter mobile engineer',
    description:
      'Flutter mobile engineer with 3 years shipping cross-platform apps for fintech, logistics and e-commerce. Six apps on the App Store and Play Store, one past 500k downloads.',
  },
} as const;
