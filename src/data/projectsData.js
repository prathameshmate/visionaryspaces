const PORTFOLIO_BASE = '/assets/portfolio/';

const assetUrl = (filename) => encodeURI(`${PORTFOLIO_BASE}${filename}`);

function makeGalleryItem(id, filename, naturalWidth, naturalHeight, alt, marginRight, alignSelf, eager = false) {
  const ratio = naturalWidth / naturalHeight;
  let targetHeight;

  if (ratio >= 2.0) {
    targetHeight = 300;
  } else if (ratio >= 1.65) {
    targetHeight = 330;
  } else if (ratio >= 1.2) {
    targetHeight = 380;
  } else if (ratio >= 0.95) {
    targetHeight = 420;
  } else {
    targetHeight = 500;
  }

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
    eager,
  };
}

export const GALLERY_ITEMS = [
  makeGalleryItem(1, 'Shilp Twin Towers - Final - SKILLHOUSE (3).jpg.webp', 6000, 4612, 'Shilp Twin Tower architectural exterior at dusk', 44, 'center', true),
  makeGalleryItem(2, '1.webp', 2750, 1536, 'Suma Shilp aerial dusk perspective', 36, 'flex-start', true),
  makeGalleryItem(3, 'Shilp Twin Towers - Final - SKILLHOUSE (14).jpg.webp', 4800, 6000, 'Shilp Twin Tower vertical facade study', 48, 'flex-end', true),
  makeGalleryItem(4, 'FINAL ENTRANCE VIEW.jpg.webp', 5000, 3750, 'Shivalik Curv entrance plaza and sculpture', 40, 'center', true),
  makeGalleryItem(5, 'Final_Atrium_Top_View.jpg.webp', 5000, 6670, 'Curving architectural atrium top-down view', 52, 'flex-start', true),
  makeGalleryItem(6, '8.webp', 2752, 1536, 'Suma Shilp golden hour tower view', 44, 'center', true),
  makeGalleryItem(7, 'Shilp Twin Towers - Final - SKILLHOUSE (16).jpg.webp', 4800, 6000, 'Shilp Twin Tower twilight lattice elevation', 48, 'flex-end'),
  makeGalleryItem(8, 'Entrance View.jpg.webp', 7680, 3272, 'Shivalik Curv panoramic entrance elevation', 44, 'center'),
  makeGalleryItem(9, 'Final_Render-cam-05.jpg.webp', 5000, 3750, 'Shivalik Curv curved diagrid tower exterior', 40, 'flex-start'),
  makeGalleryItem(10, '25th_Floor_Workstation_View.jpg.webp', 5000, 2813, 'High-rise 25th floor workstation interior', 48, 'center'),
  makeGalleryItem(11, 'Final_Render-cam-08.jpg.webp', 3543, 5000, 'Shivalik Curv upward facade perspective', 44, 'flex-end'),
  makeGalleryItem(12, 'Shilp Twin Towers - Final - SKILLHOUSE (10).jpg.webp', 6000, 3359, 'Shilp Twin Tower podium canopy plaza', 40, 'center'),
  makeGalleryItem(13, '13.webp', 1600, 1200, 'Sculptural double-height reception lobby', 44, 'flex-start'),
  makeGalleryItem(14, 'Shilp Twin Towers - Final - SKILLHOUSE (5).jpg.webp', 4800, 6000, 'Shilp Twin Tower stepped entry terrace', 52, 'flex-end'),
  makeGalleryItem(15, '2.webp', 2750, 1536, 'Suma Shilp frontal twilight elevation', 36, 'center'),
  makeGalleryItem(16, 'Final_Render-cam-06.jpg.webp', 5000, 5000, 'Shivalik Curv evening city skyline render', 44, 'flex-start'),
  makeGalleryItem(17, '30th_Floor_Director_s_Cabin_view_B.jpg.webp', 5000, 3750, '30th floor director cabin interior', 40, 'center'),
  makeGalleryItem(18, 'Final_Atriuam_Bottom_View.jpg.webp', 5000, 5882, 'Atrium upward architectural void view', 48, 'flex-end'),
  makeGalleryItem(19, 'Shilp Twin Towers - Final - SKILLHOUSE (1).jpg.webp', 6000, 3375, 'Shilp Twin Tower wide twilight view', 40, 'center'),
  makeGalleryItem(20, 'LOBBY RENDER.webp', 1909, 815, 'Parametric sculpted architectural lobby', 48, 'flex-start'),
  makeGalleryItem(21, 'Final_Render-cam-2.jpg.webp', 3750, 5000, 'Shivalik Curv street-level twilight view', 44, 'flex-end'),
  makeGalleryItem(22, '6-1.webp', 2750, 1536, 'Suma Shilp retail podium colonnade', 36, 'center'),
  makeGalleryItem(23, 'Shilp Twin Towers - Final - SKILLHOUSE (2).jpg.webp', 5003, 6000, 'Shilp Twin Tower double-height glass lobby', 48, 'flex-start'),
  makeGalleryItem(24, 'Final_Cafe_View.jpg.webp', 5000, 2813, 'Biophilic corporate cafe interior', 40, 'center'),
  makeGalleryItem(25, 'Final_Render-cam-09.jpg.webp', 3540, 5000, 'Shivalik Curv full tower silhouette', 48, 'flex-end'),
  makeGalleryItem(26, 'Shilp Twin Towers - Final - SKILLHOUSE (9).jpg.webp', 6000, 3375, 'Shilp Twin Tower central courtyard plaza', 40, 'center'),
  makeGalleryItem(27, '7-1.webp', 2754, 1536, 'Suma Shilp vertical fins and sky garden', 36, 'flex-start'),
  makeGalleryItem(28, 'Final_Atrium_View.jpg.webp', 3749, 5000, 'Landscaped multi-level atrium interior', 48, 'flex-end'),
  makeGalleryItem(29, 'Terrace_Metting_View copy.jpg.webp', 5000, 2500, 'Terrace meeting lounge panoramic view', 44, 'center'),
  makeGalleryItem(30, 'Shilp Twin Towers - Final - SKILLHOUSE (15).jpg.webp', 4800, 6000, 'Shilp Twin Tower blue hour corner view', 48, 'flex-start'),
  makeGalleryItem(31, '3-1.webp', 2754, 1536, 'Suma Shilp misty morning massing render', 36, 'center'),
  makeGalleryItem(32, 'Final_Render-cam-07.jpg.webp', 5000, 3750, 'Shivalik Curv aerial urban context view', 44, 'flex-end'),
  makeGalleryItem(33, 'Shilp Twin Towers - Final - SKILLHOUSE (12).jpg.webp', 6000, 3362, 'Shilp Twin Tower upward glazed facade', 40, 'center'),
  makeGalleryItem(34, 'Final_Store_View 01_option.jpg.webp', 5000, 3750, 'Minimalist retail showroom interior', 44, 'flex-start'),
  makeGalleryItem(35, 'Final_Render-cam-4.jpg.webp', 3545, 5000, 'Shivalik Curv sunset approach perspective', 48, 'flex-end'),
  makeGalleryItem(36, '9-1.webp', 2754, 1536, 'Suma Shilp cantilevered upper terraces', 36, 'center'),
  makeGalleryItem(37, 'Shilp Twin Towers - Final - SKILLHOUSE (4).jpg.webp', 4800, 6000, 'Shilp Twin Tower daylight street view', 48, 'flex-start'),
  makeGalleryItem(38, 'Final_Render-plan view.jpg.webp', 5000, 2500, 'Shivalik Curv site masterplan aerial view', 44, 'center'),
  makeGalleryItem(39, '4.webp', 2750, 1536, 'Suma Shilp symmetrical daylight elevation', 36, 'flex-end'),
  makeGalleryItem(40, 'Shilp Twin Towers - Final - SKILLHOUSE (6).jpg.webp', 6000, 3375, 'Shilp Twin Tower cantilevered crown view', 40, 'center'),
  makeGalleryItem(41, '10-1.webp', 2754, 1536, 'Suma Shilp recessed sky terrace detail', 36, 'flex-start'),
  makeGalleryItem(42, 'Final_Basement_View.jpg.webp', 5000, 2813, 'Basement parking infrastructure view', 44, 'flex-end'),
  makeGalleryItem(43, 'Shilp Twin Towers - Final - SKILLHOUSE (13).jpg.webp', 6000, 4158, 'Shilp Twin Tower illuminated night skyline', 44, 'center'),
  makeGalleryItem(44, '5-1.webp', 2754, 1536, 'Suma Shilp lush green podium render', 36, 'flex-start'),
  makeGalleryItem(45, 'Final_Render-cam-3.jpg.webp', 5000, 3750, 'Shivalik Curv golden hour facade render', 44, 'flex-end'),
  makeGalleryItem(46, 'Shilp Twin Towers - Final - SKILLHOUSE (7).jpg.webp', 6000, 4500, 'Shilp Twin Tower aerial perspective', 40, 'center'),
  makeGalleryItem(47, '11.webp', 2754, 1536, 'Suma Shilp vertical louver facade detail', 36, 'flex-start'),
  makeGalleryItem(48, 'Shilp Twin Towers - Final - SKILLHOUSE (11).jpg.webp', 6000, 3375, 'Shilp Twin Tower landscaped street frontage', 44, 'flex-end'),
  makeGalleryItem(49, '3-2.webp', 2754, 1536, 'Suma Shilp dusk street perspective', 36, 'center'),
  makeGalleryItem(50, '5-2.webp', 2754, 1536, 'Suma Shilp sunlit garden facade render', 36, 'flex-start'),
  makeGalleryItem(51, '6-2.webp', 2750, 1536, 'Suma Shilp ground retail entrance view', 36, 'flex-end'),
  makeGalleryItem(52, '7-2.webp', 2754, 1536, 'Suma Shilp mid-level landscaped facade', 36, 'center'),
  makeGalleryItem(53, '9-2.webp', 2754, 1536, 'Suma Shilp warm evening terrace lighting', 36, 'flex-start'),
  makeGalleryItem(54, '10-2.webp', 2754, 1536, 'Suma Shilp recessed balcony lighting study', 48, 'center'),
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
    image: assetUrl('8.webp'),
    alt: 'SUMA SHILP architectural facade render',
    delay: 100,
  },
  {
    id: 'shivalik-curv',
    title: 'SHIVALIK CURV',
    category: 'Iconic Tower & Entrance',
    href: 'https://drive.google.com/file/d/1yuht9yE8_L_5J2laoGVUWRxDV3CrhNMY/view?usp=sharing',
    aspectRatio: '16 / 10',
    objectPosition: 'center 62%',
    image: assetUrl('FINAL ENTRANCE VIEW.jpg.webp'),
    alt: 'SHIVALIK CURV entrance and facade render',
    delay: 200,
  },
];
