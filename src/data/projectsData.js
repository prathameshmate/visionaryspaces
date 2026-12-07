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
    'Shilp Twin Towers - Final - SKILLHOUSE (16).jpg.webp',
    4800,
    6000,
    'Shilp Twin Tower twilight lattice elevation',
    48,
    'center'
  ),
  makeGalleryItem(
    2,
    '1.webp',
    2750,
    1536,
    'Suma Shilp aerial dusk perspective',
    40,
    'flex-start'
  ),
  makeGalleryItem(
    3,
    'Final_Render-cam-3.jpg.webp',
    5000,
    3750,
    'Shivalik Curv golden hour facade render',
    48,
    'flex-end'
  ),
  makeGalleryItem(
    4,
    '2.webp',
    2750,
    1536,
    'Suma Shilp frontal twilight elevation',
    40,
    'center'
  ),
  makeGalleryItem(
    5,
    '3-1.webp',
    2754,
    1536,
    'Suma Shilp misty morning massing render',
    44,
    'flex-start'
  ),
  makeGalleryItem(
    6,
    '3-2.webp',
    2754,
    1536,
    'Suma Shilp dusk street perspective',
    44,
    'flex-end'
  ),
  makeGalleryItem(
    7,
    '4.webp',
    2750,
    1536,
    'Suma Shilp symmetrical daylight elevation',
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
        'section1/47d8650e-c4e3-4547-bea7-6acc2f67bb70-5.jpg.webp',
        2000,
        1125,
        'Freelancing living and dining interior with fluted wood wall',
        40,
        'center'
      ),
      makeGalleryItem(
        's1-2',
        'section1/47d8650e-c4e3-4547-bea7-6acc2f67bb70-9.jpg.webp',
        2000,
        1125,
        'Freelancing pastel blush and oak modular galley kitchen',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's1-3',
        'section1/47d8650e-c4e3-4547-bea7-6acc2f67bb70-14.jpg.webp',
        2000,
        1125,
        'Freelancing sage wardrobe bedroom suite with semicircular mirror',
        40,
        'flex-end'
      ),
      makeGalleryItem(
        's1-4',
        'section1/47d8650e-c4e3-4547-bea7-6acc2f67bb70-20.jpg.webp',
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
        'section2/K1.webp',
        960,
        540,
        'Internship open-plan sage green and timber kitchen counter',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's2-2',
        'section2/L1.webp',
        960,
        540,
        'Internship living room with geometric white wall relief',
        40,
        'center'
      ),
      makeGalleryItem(
        's2-3',
        'section2/M4.webp',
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
    category: '',
    heading: 'Remarkable Design Jury',
    items: [
      makeGalleryItem(
        's3-1',
        'Shilp Twin Towers - Final - SKILLHOUSE (16).jpg.webp',
        4800,
        6000,
        'Shilp Twin Tower twilight lattice elevation',
        44,
        'center'
      ),
      makeGalleryItem(
        's3-2',
        'Final_Render-cam-3.jpg.webp',
        5000,
        3750,
        'Shivalik Curv golden hour facade render',
        44,
        'flex-end'
      ),
      makeGalleryItem(
        's3-3',
        '1.webp',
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
        '2.webp',
        2750,
        1536,
        'Suma Shilp frontal twilight elevation',
        40,
        'flex-start'
      ),
      makeGalleryItem(
        's4-2',
        '3-1.webp',
        2754,
        1536,
        'Suma Shilp misty morning massing render',
        42,
        'center'
      ),
      makeGalleryItem(
        's4-3',
        '3-2.webp',
        2754,
        1536,
        'Suma Shilp dusk street perspective',
        42,
        'flex-end'
      ),
      makeGalleryItem(
        's4-4',
        '4.webp',
        2750,
        1536,
        'Suma Shilp symmetrical daylight elevation',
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
    image: assetUrl('Shilp Twin Towers - Final - SKILLHOUSE (16).jpg.webp'),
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
    image: assetUrl('1.webp'),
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
    image: assetUrl('Final_Render-cam-3.jpg.webp'),
    alt: 'SHIVALIK CURV golden hour tower render',
    delay: 200,
  },
];
