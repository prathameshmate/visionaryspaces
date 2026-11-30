import clientPortrait from '../assets/client-portrait.jpg';
import contactBg from '../assets/contact-bg.jpg';

const INSTAGRAM_URL =
  'https://www.instagram.com/pranali_mate_?lqvp=MzdpbHQzenRoZjRn';
const LINKEDIN_URL =
  'https://www.linkedin.com/in/pranali-mate-9206922bb?utm_source=share_via&utm_content=profile&utm_medium=member_android';
const EMAIL_ADDRESS = 'matepranali9@gmail.com';

export const CLIENT_DATA = {
  brandName: 'VisionarySpaces',
  clientName: 'Pranali Mate',
  roleTitle: 'The Designer',
  email: EMAIL_ADDRESS,
  social: {
    instagram: INSTAGRAM_URL,
    linkedin: LINKEDIN_URL,
    email: `mailto:${EMAIL_ADDRESS}`,
  },
  images: {
    portrait: clientPortrait,
    portraitAlt: 'Pranali Mate — Designer portrait',
    contactBackground: contactBg,
  },
  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Design & Brand Strategy',
    heading: 'Editorial Portfolio',
    subtitle: 'Refined portfolio for creatives',
    ctaLabel: 'View Selected Work',
    ctaHref: '#work',
  },
  about: {
    eyebrow: 'About',
    quote:
      '"Good design is invisible. It solves problems without drawing attention to itself."',
    description:
      'Bringing a strategic and thoughtful approach to every project, my work is rooted in the belief that the most enduring spaces and identities are built on clarity, consistency, and restraint.',
    ctaLabel: 'Connect with me',
    ctaHref: '#contact',
  },
  services: {
    eyebrow: 'Services',
    heading: 'What I Do',
    items: [
      {
        title: 'Brand Strategy',
        description:
          'Positioning and narrative frameworks that create lasting differentiation.',
      },
      {
        title: 'Visual Identity',
        description:
          'Distinctive design systems built on strategic foundations.',
      },
      {
        title: 'Art Direction',
        description:
          'Creative guidance that brings brand visions to life with precision.',
      },
    ],
    ctaLabel: 'Explore Services',
    ctaHref: '#contact',
  },
  cta: {
    headingPrefix: "Let's create something ",
    headingEmphasis: 'meaningful.',
    description:
      "I'd love to hear about what you're building and how we can collaborate.",
    buttonLabel: 'Get in Touch',
    buttonHref: '#contact',
  },
  footer: {
    tagline:
      'Designer crafting distinctive identities and spaces with intention and restraint.',
    copyright: '© 2026 Pranali Mate. All rights reserved.',
    studioLabel: 'VisionarySpaces',
  },
};
