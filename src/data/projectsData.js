const PORTFOLIO_BASE = '/assets/portfolio/';

const assetUrl = (filename) => encodeURI(`${PORTFOLIO_BASE}${filename}`);

function makeGalleryItem(
  id,
  filename,
  naturalWidth,
  naturalHeight,
  alt,
  marginRight,
  alignSelf,
  compact = false
) {
  const ratio = naturalWidth / naturalHeight;
  const targetHeight = compact
    ? ratio >= 1.65
      ? 190
      : ratio >= 1.15
        ? 210
        : 245
    : ratio >= 1.65
      ? 360
      : ratio >= 1.2
        ? 400
        : 500;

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
    projectGroups: [
      {
        id: 'nashik-apartment',
        title: 'Residential Apartment | Nashik',
        description:
          'A contemporary home featuring muted colour palette accents and clean, functional interiors.',
        items: [
          makeGalleryItem(
            's1-nashik-1',
            'section1/freelance-living-dining-fluted-wood.webp',
            2000,
            1125,
            'Nashik residential apartment living and dining room with fluted wood paneling',
            20,
            'flex-start',
            true
          ),
          makeGalleryItem(
            's1-nashik-2',
            'section1/freelance-blush-oak-kitchen.webp',
            2000,
            1125,
            'Nashik residential apartment pastel blush and white oak modular kitchen',
            20,
            'flex-end',
            true
          ),
          makeGalleryItem(
            's1-nashik-3',
            'section1/freelance-sage-bedroom-vanity.webp',
            2000,
            1125,
            'Nashik residential apartment sage wardrobe bedroom with semicircular vanity mirror',
            20,
            'flex-start',
            true
          ),
          makeGalleryItem(
            's1-nashik-4',
            'section1/freelance-bedroom-triptych-study.webp',
            2000,
            1125,
            'Nashik residential apartment bedroom with triptych artwork and backlit study desk',
            0,
            'flex-end',
            true
          ),
        ],
      },
      {
        id: 'pune-apartment',
        title: 'Residential Apartment | Pune',
        description:
          'A thoughtfully designed apartment with warm wooden finishes and a simple, contemporary aesthetic.',
        items: [
          makeGalleryItem(
            's1-pune-1',
            'section1/freelance-pune-kitchen-breakfast-bar.webp',
            960,
            540,
            'Pune residential apartment sage green and warm timber breakfast counter',
            20,
            'flex-start',
            true
          ),
          makeGalleryItem(
            's1-pune-2',
            'section1/freelance-pune-living-geometric-wall.webp',
            960,
            540,
            'Pune residential apartment living room with sculptural geometric wall relief',
            20,
            'flex-end',
            true
          ),
          makeGalleryItem(
            's1-pune-3',
            'section1/freelance-pune-bedroom-vanity-study.webp',
            960,
            540,
            'Pune residential apartment compact bedroom with warm wooden study and mirror vanity',
            0,
            'flex-start',
            true
          ),
        ],
      },
    ],
  },
  {
    id: 'internship',
    number: '02',
    category: 'Internship Work',
    heading: 'Where It Began',
    topIntro: {
      variant: 'project',
      title: 'Mangalam Wedding Resort | Aurangabad',
      description:
        'A 23-acre wedding resort designed to bring together open lawns, banquet halls and hospitality spaces. Worked on interior design development, drawings and detailing across various spaces.',
    },
    items: [
      makeGalleryItem(
        's2-1',
        'section2/intern-mangalam-resort-lobby-atrium.webp',
        1754,
        1241,
        'Mangalam Wedding Resort double-height cane and rattan atrium lobby',
        20,
        'flex-start',
        true
      ),
      makeGalleryItem(
        's2-2',
        'section2/intern-mangalam-grand-banquet-hall.webp',
        1754,
        1241,
        'Mangalam Wedding Resort grand banquet hall with chandeliers and timber cladding',
        20,
        'flex-end',
        true
      ),
      makeGalleryItem(
        's2-3',
        'section2/intern-mangalam-ceremony-durbar-hall.webp',
        1754,
        1241,
        'Mangalam Wedding Resort ornate ceremony hall with scalloped arches',
        20,
        'flex-start',
        true
      ),
      makeGalleryItem(
        's2-4',
        'section2/intern-mangalam-hospitality-lounge-bar.webp',
        1754,
        1241,
        'Mangalam Wedding Resort hospitality lounge and bar with woven lantern lighting',
        0,
        'flex-end',
        true
      ),
    ],
  },
  {
    id: 'just-do',
    number: '03',
    category: 'Just Do',
    heading: 'Remarkable Design Jury',
    topIntro: {
      variant: 'expressive',
      description:
        '“A journey of countless lessons, endless explorations, and experiences that will always remain a part of my growth as an architect.”',
    },
    items: [
      makeGalleryItem(
        's3-1',
        'section3/jury-pinup-presentation.jpg',
        752,
        328,
        'Architecture design jury pin-up sheet presentation',
        22,
        'flex-start',
        true
      ),
      makeGalleryItem(
        's3-2',
        'section3/jury-physical-model-review.jpg',
        752,
        332,
        'Design jury panel inspecting the physical architectural scale model',
        22,
        'flex-end',
        true
      ),
      makeGalleryItem(
        's3-3',
        'section3/jury-elevation-critique.jpg',
        752,
        328,
        'Jury panel reviewing architectural elevation sheets in the studio',
        0,
        'flex-start',
        true
      ),
    ],
  },
  {
    id: 'making',
    number: '04',
    category: 'The Making of an Architect',
    heading: 'The Work Beyond the Renders',
    topIntro: {
      variant: 'subtle',
      description:
        'From being curious about architecture to learning what it takes to bring an idea to life — a journey of experiences, challenges and constant discovery.',
    },
    items: [
      makeGalleryItem(
        's4-1',
        'section4/making-ini-studio-monograph.webp',
        182,
        250,
        'INI Design Studio workspace with open architectural monograph',
        20,
        'flex-start',
        true
      ),
      makeGalleryItem(
        's4-2',
        'section4/making-studio-critique-models.webp',
        540,
        486,
        'Studio design review with physical architectural models and pin-up screen',
        20,
        'flex-end',
        true
      ),
      makeGalleryItem(
        's4-3',
        'section4/making-bim-cad-coordination.webp',
        1008,
        535,
        'Dual-monitor Revit 3D BIM model and AutoCAD ceiling service coordination',
        20,
        'flex-start',
        true
      ),
      makeGalleryItem(
        's4-4',
        'section4/making-rebar-crane-site.webp',
        180,
        320,
        'High-rise structural reinforcement steel and tower crane construction site',
        20,
        'flex-end',
        true
      ),
      makeGalleryItem(
        's4-5',
        'section4/making-shivalik-curv-construction-site.webp',
        768,
        1024,
        'Aerial construction site photograph of Shivalik Curv tower rising in steel and concrete',
        0,
        'flex-start',
        true
      ),
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'shilp-twin-tower',
    title: 'SHILP TWIN TOWER',
    category: 'High-Rise Commercial',
    href: 'https://inidesignstudio.com/portfolio/shilp-twin-towers/',
    aspectRatio: '4 / 3',
    objectPosition: 'center',
    image: assetUrl('projects/shilp-twin-towers-project.webp'),
    alt: 'SHILP TWIN TOWER exterior architectural render',
    delay: 0,
  },
  {
    id: 'suma-shilp',
    title: 'SUMA SHILP',
    category: 'Commercial Architecture',
    href: 'https://inidesignstudio.com/portfolio/suma-shilp/',
    aspectRatio: '16 / 10',
    objectPosition: 'center',
    image: assetUrl('projects/suma-shilp-project.webp'),
    alt: 'SUMA SHILP architectural facade render',
    delay: 100,
  },
  {
    id: 'shivalik-curv',
    title: 'SHIVALIK CURV',
    category: 'Iconic Tower & Entrance',
    href: 'https://inidesignstudio.com/portfolio/shivalik-curv/',
    aspectRatio: '4 / 5',
    objectPosition: 'center',
    image: assetUrl('projects/shivalik-curv-project.webp'),
    alt: 'SHIVALIK CURV dusk curved tower render',
    delay: 200,
  },
  {
    id: 'volkswagen-ev-headquarters',
    title: 'VOLKSWAGEN EV HEADQUARTERS - ARCHITECTURE THESIS',
    category: 'Architecture Thesis',
    href: null,
    aspectRatio: '16 / 10',
    objectPosition: 'center',
    image: assetUrl('projects/volkswagen-ev-headquarters-thesis.webp'),
    alt: 'VOLKSWAGEN EV HEADQUARTERS architectural thesis exterior perspective',
    delay: 300,
  },
];
