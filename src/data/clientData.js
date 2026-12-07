const clientPortrait = '/assets/portfolio/client-portrait.jpeg';
const contactBg = '/assets/portfolio/contact-bg.webp';

const INSTAGRAM_URL =
  'https://www.instagram.com/pranali_mate_?lqvp=MzdpbHQzenRoZjRn';
const LINKEDIN_URL =
  'https://www.linkedin.com/in/pranali-mate-9206922bb?utm_source=share_via&utm_content=profile&utm_medium=member_android';
const EMAIL_ADDRESS = 'matepranali9@gmail.com';

export const CLIENT_DATA = {
  clientName: 'Architect Pranali Mate',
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
    eyebrow: 'Architecture',
    heading: 'Architecture Portfolio',
    subtitle: 'From Concept to Construction',
    ctaLabel: 'View Selected Work',
    ctaHref: '#work',
    posterLines: {
      top: 'design is so simple.',
      middle: 'that is why',
      bottom: 'it is so complicated.',
      signature: [
        'pranali mate',
        'architect',
        'selected works',
      ],
    },
  },
  about: {
    eyebrow: 'About Me',
    paragraphs: [
      'I am an architect who sees design as an ongoing conversation between people, place, and purpose. For me, architecture is about understanding people and solving real problems to shape places that feel purposeful and lasting.',
      'My process begins with observation and reflection. Good design does not need to be loud; it needs to be honest, thoughtful, and timeless.',
      'I enjoy every stage of a project, from the first concept sketch to technical coordination and on-site decisions. My experience spans residential, commercial, industrial, and high-rise projects, including design development, BIM, construction documentation, facade coordination, consultant coordination, and project execution.',
      'Detail-oriented and collaborative, I thrive where design, technology, and execution meet. I believe the best ideas emerge when people work toward a shared vision. I remain curious and constantly evolving, and aim to create spaces that are meaningful, technically sound, and built with integrity.',
    ],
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
