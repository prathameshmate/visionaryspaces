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
    heading: 'ABOUT ME :)',
    paragraphs: [
      {
        lead: 'I am an architect who sees design as an ongoing conversation between people, place, and purpose. For me, architecture is about understanding people and solving real problems to shape places that feel purposeful and lasting.',
      },
      {
        before: 'My process begins with observation and reflection. ',
        highlight:
          'Good design does not need to be loud; it needs to be honest, thoughtful, and timeless.',
        after: '',
      },
      {
        text: 'I enjoy every stage of a project, from the first concept sketch to technical coordination and on-site decisions. My experience spans residential, commercial, industrial, and high-rise projects, including design development, BIM, construction documentation, facade coordination, consultant coordination, and project execution.',
      },
      {
        before:
          'Detail-oriented and collaborative, I thrive where design, technology, and execution meet. ',
        highlight:
          'I believe the best ideas emerge when people work toward a shared vision.',
        after:
          ' I remain curious and constantly evolving, and aim to create spaces that are meaningful, technically sound, and built with integrity.',
      },
    ],
    profile: {
      fullName: 'PRANALI SUDAM MATE',
      details: [
        { label: 'DOB -', value: '9/10/2003', href: null },
        { label: 'CONTACT -', value: '9145027197', href: 'tel:+919145027197' },
        {
          label: 'EMAIL -',
          value: EMAIL_ADDRESS,
          href: `mailto:${EMAIL_ADDRESS}`,
        },
      ],
    },
    ctaLabel: 'Connect with me',
    ctaHref: '#contact',
  },
  services: {
    eyebrow: 'Services',
    heading: 'What I Do',
    items: [
      {
        title: 'Architectural Design',
        description:
          'Concept generation, spatial zoning, and context-responsive design shaped around people and site.',
      },
      {
        title: 'Design Development',
        description:
          'Refining schematic layouts into cohesive, buildable plans, materiality, and interior-exterior resolution.',
      },
      {
        title: 'BIM & Documentation',
        description:
          'Coordinated Revit modeling, multi-discipline integration, and accurate construction documentation packages.',
      },
      {
        title: 'Façade Development',
        description:
          'Envelope articulation, solar shading, glazing systems, and tectonic elevation studies.',
      },
      {
        title: 'Consultant Coordination',
        description:
          'Aligning structural, MEP, landscape, and specialist consultant workflows seamlessly across stages.',
      },
      {
        title: 'Technical Detailing',
        description:
          'Execution-ready working drawings, material junctions, and practical on-site construction resolution.',
      },
    ],
    ctaLabel: 'Explore Services',
    ctaHref: '#contact',
  },
  cta: {
    headingPrefix: 'Good design is ',
    headingEmphasis: 'invisible.',
    lines: ['It solves problems', 'Without drawing attention', 'to itself'],
    buttonLabel: 'Get in Touch',
    buttonHref: '#contact',
  },
  footer: {
    tagline:
      'Designer crafting distinctive identities and spaces with intention and restraint.',
    copyright: `© ${new Date().getFullYear()} Pranali Mate. All rights reserved.`,
  },
};
