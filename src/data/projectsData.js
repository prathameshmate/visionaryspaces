const PORTFOLIO_BASE = '/assets/portfolio/';

const assetUrl = (filename) => encodeURI(`${PORTFOLIO_BASE}${filename}`);

function makeGalleryItem(
  id,
  filename,
  naturalWidth,
  naturalHeight,
  alt,
  marginRight,
  alignSelf
) {
  const ratio = naturalWidth / naturalHeight;
  const targetHeight = ratio >= 1.65 ? 360 : ratio >= 1.2 ? 400 : 500;

  return {
    id,
    image: assetUrl(filename),
    alt,
    naturalWidth,
    naturalHeight,
    width: Math.round(targetHeight * ratio),
    height: targetHeight,
    marginRight,
    alignSelf,
  };
}

export const GALLERY_ITEMS = [
  makeGalleryItem(
    1,
    'shilp-twin-towers-twilight.webp',
    4800,
    6000,
    'Shilp Twin Tower twilight lattice elevation',
    48,
    'center'
  ),
  makeGalleryItem(
    2,
    'suma-shilp-dusk-aerial.webp',
    2750,
    1536,
    'Suma Shilp aerial dusk perspective',
    40,
    'flex-start'
  ),
  makeGalleryItem(
    3,
    'shivalik-curv-golden-hour.webp',
    5000,
    3750,
    'Shivalik Curv golden hour facade render',
    48,
    'flex-end'
  ),
  makeGalleryItem(
    4,
    'suma-shilp-overcast-elevation.webp',
    2750,
    1536,
    'Suma Shilp frontal overcast elevation with twilight glow',
    40,
    'center'
  ),
  makeGalleryItem(
    5,
    'suma-shilp-monsoon-daylight.webp',
    2754,
    1536,
    'Suma Shilp misty monsoon daylight massing render',
    44,
    'flex-start'
  ),
  makeGalleryItem(
    6,
    'suma-shilp-blue-hour.webp',
    2754,
    1536,
    'Suma Shilp blue hour street perspective',
    44,
    'flex-end'
  ),
  makeGalleryItem(
    7,
    'suma-shilp-axial-daylight.webp',
    2750,
    1536,
    'Suma Shilp axial daylight elevation',
    48,
    'center'
  ),
];

export const GALLERY_SECTIONS = [
  {
    id: 'freelancing',
    number: '01',
    category: 'Freelancing Experience',
    heading: 'Beyond the Studio',
    items: [
      makeGalleryItem(
        's1-1',
        'section1/freelance-living-dining-fluted-wood.webp',
        2000,
        1125,
        'Freelancing living and dining interior with fluted wood wall',
        40,
        'center'
      ),
      makeGalleryItem(
        's1-2',
        'section1/freelance-blush-oak-kitchen.webp',
        2000,
        1125,
        'Freelancing pastel blush and oak modular galley kitchen',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's1-3',
        'section1/freelance-sage-bedroom-vanity.webp',
        2000,
        1125,
        'Freelancing sage wardrobe bedroom suite with semicircular mirror',
        40,
        'flex-end'
      ),
      makeGalleryItem(
        's1-4',
        'section1/freelance-bedroom-triptych-study.webp',
        2000,
        1125,
        'Freelancing bedroom triptych wall art and compact backlit study',
        44,
        'center'
      ),
    ],
  },
  {
    id: 'internship',
    number: '02',
    category: 'Internship Work',
    heading: 'Where It Began',
    items: [
      makeGalleryItem(
        's2-1',
        'section2/internship-sage-kitchen-breakfast-bar.webp',
        960,
        540,
        'Internship open-plan sage green and timber kitchen counter',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's2-2',
        'section2/internship-living-geometric-wall.webp',
        960,
        540,
        'Internship living room with geometric white wall relief',
        40,
        'center'
      ),
      makeGalleryItem(
        's2-3',
        'section2/internship-bedroom-vanity-study.webp',
        960,
        540,
        'Internship compact bedroom with integrated study and vanity mirror',
        44,
        'flex-end'
      ),
    ],
  },
  {
    id: 'just-do',
    number: '03',
    category: 'Just Do',
    heading: 'Remarkable Design Jury',
    items: [
      makeGalleryItem(
        's3-1',
        'shilp-twin-towers-twilight.webp',
        4800,
        6000,
        'Shilp Twin Tower twilight lattice elevation',
        44,
        'center'
      ),
      makeGalleryItem(
        's3-2',
        'shivalik-curv-golden-hour.webp',
        5000,
        3750,
        'Shivalik Curv golden hour facade render',
        44,
        'flex-end'
      ),
      makeGalleryItem(
        's3-3',
        'suma-shilp-dusk-aerial.webp',
        2750,
        1536,
        'Suma Shilp aerial dusk perspective',
        44,
        'flex-start'
      ),
    ],
  },
  {
    id: 'making',
    number: '04',
    category: 'The Making of an Architect',
    heading: 'The Work Beyond the Renders',
    items: [
      makeGalleryItem(
        's4-1',
        'suma-shilp-overcast-elevation.webp',
        2750,
        1536,
        'Suma Shilp frontal overcast elevation with twilight glow',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's4-2',
        'suma-shilp-monsoon-daylight.webp',
        2754,
        1536,
        'Suma Shilp misty monsoon daylight massing render',
        42,
        'center'
      ),
      makeGalleryItem(
        's4-3',
        'suma-shilp-blue-hour.webp',
        2754,
        1536,
        'Suma Shilp blue hour street perspective',
        42,
        'flex-end'
      ),
      makeGalleryItem(
        's4-4',
        'suma-shilp-axial-daylight.webp',
        2750,
        1536,
        'Suma Shilp axial daylight elevation',
        48,
        'center'
      ),
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'shilp-twin-tower',
    title: 'SHILP TWIN TOWER',
    category: 'High-Rise Commercial',
    href: 'https://drive.google.com/file/d/1GobYMo9ef-xJhY8aw8A6qIEoNFUiakGV/view?usp=sharing',
    aspectRatio: '4 / 5',
    objectPosition: 'center',
    image: assetUrl('shilp-twin-towers-twilight.webp'),
    alt: 'SHILP TWIN TOWER exterior architectural render',
    delay: 0,
  },
  {
    id: 'suma-shilp',
    title: 'SUMA SHILP',
    category: 'Commercial Architecture',
    href: 'https://drive.google.com/file/d/1UxRaMoFkjcJjbS5mRTvJcRpD9n4lxMqY/view?usp=sharing',
    aspectRatio: '16 / 10',
    objectPosition: 'center',
    image: assetUrl('suma-shilp-dusk-aerial.webp'),
    alt: 'SUMA SHILP architectural facade render',
    delay: 100,
  },
  {
    id: 'shivalik-curv',
    title: 'SHIVALIK CURV',
    category: 'Iconic Tower & Entrance',
    href: 'https://drive.google.com/file/d/1yuht9yE8_L_5J2laoGVUWRxDV3CrhNMY/view?usp=sharing',
    aspectRatio: '16 / 10',
    objectPosition: 'center',
    image: assetUrl('shivalik-curv-golden-hour.webp'),
    alt: 'SHIVALIK CURV golden hour tower render',
    delay: 200,
  },
];
