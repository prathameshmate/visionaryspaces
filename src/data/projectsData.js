import gallery1 from '../assets/gallery/gallery-1.jpg';
import gallery2 from '../assets/gallery/gallery-2.jpg';
import gallery3 from '../assets/gallery/gallery-3.jpg';
import gallery4 from '../assets/gallery/gallery-4.jpg';
import gallery5 from '../assets/gallery/gallery-5.jpg';
import gallery6 from '../assets/gallery/gallery-6.jpg';
import gallery7 from '../assets/gallery/gallery-7.jpg';
import gallery8 from '../assets/gallery/gallery-8.jpg';
import gallery9 from '../assets/gallery/gallery-9.jpg';
import gallery10 from '../assets/gallery/gallery-10.jpg';
import gallery11 from '../assets/gallery/gallery-11.jpg';
import gallery12 from '../assets/gallery/gallery-12.jpg';
import gallery13 from '../assets/gallery/gallery-13.jpg';
import gallery14 from '../assets/gallery/gallery-14.jpg';
import gallery15 from '../assets/gallery/gallery-15.jpg';
import gallery16 from '../assets/gallery/gallery-16.jpg';
import gallery17 from '../assets/gallery/gallery-17.jpg';
import gallery18 from '../assets/gallery/gallery-18.jpg';
import gallery19 from '../assets/gallery/gallery-19.jpg';
import gallery20 from '../assets/gallery/gallery-20.jpg';
import gallery21 from '../assets/gallery/gallery-21.jpg';
import gallery22 from '../assets/gallery/gallery-22.jpg';
import gallery23 from '../assets/gallery/gallery-23.jpg';
import gallery24 from '../assets/gallery/gallery-24.jpg';

import northlightHero from '../assets/projects/northlight-hero.jpg';
import meridianHero from '../assets/projects/meridian-hero.jpg';
import emberHero from '../assets/projects/ember-hero.jpg';
import stillwaterHero from '../assets/projects/stillwater-hero.jpg';

export const GALLERY_ITEMS = [
  { id: 1, image: gallery1, alt: 'Northlight Studio brand composition', width: 420, height: 560, marginRight: 40, alignSelf: 'center', eager: true },
  { id: 2, image: gallery2, alt: 'Meridian Architects typography detail', width: 400, height: 320, marginRight: 28, alignSelf: 'flex-start', eager: true },
  { id: 3, image: gallery3, alt: 'Ember & Co logo on textured paper', width: 240, height: 300, marginRight: 56, alignSelf: 'flex-end', eager: true },
  { id: 4, image: gallery4, alt: 'Stillwater Journal stationery suite', width: 560, height: 420, marginRight: 36, alignSelf: 'center', eager: true },
  { id: 5, image: gallery5, alt: 'Aura Wellness digital interface', width: 320, height: 400, marginRight: 80, alignSelf: 'flex-start', eager: true },
  { id: 6, image: gallery6, alt: 'Forge Collective packaging detail', width: 300, height: 240, marginRight: 32, alignSelf: 'center', eager: true },
  { id: 7, image: gallery7, alt: 'Halcyon Press brand guidelines', width: 420, height: 560, marginRight: 48, alignSelf: 'flex-end', eager: true },
  { id: 8, image: gallery8, alt: 'Drift Studio environmental signage', width: 400, height: 320, marginRight: 60, alignSelf: 'center', eager: true },
  { id: 9, image: gallery9, alt: 'Northlight Studio color palette', width: 240, height: 300, marginRight: 40, alignSelf: 'flex-start', eager: false },
  { id: 10, image: gallery10, alt: 'Meridian Architects business cards', width: 560, height: 420, marginRight: 28, alignSelf: 'center', eager: false },
  { id: 11, image: gallery11, alt: 'Stillwater Journal editorial layout', width: 320, height: 400, marginRight: 56, alignSelf: 'flex-end', eager: false },
  { id: 12, image: gallery12, alt: 'Ember & Co texture exploration', width: 300, height: 240, marginRight: 36, alignSelf: 'flex-start', eager: false },
  { id: 13, image: gallery13, alt: 'Aura Wellness website design', width: 420, height: 560, marginRight: 80, alignSelf: 'center', eager: false },
  { id: 14, image: gallery14, alt: 'Forge Collective letterhead', width: 400, height: 320, marginRight: 32, alignSelf: 'center', eager: false },
  { id: 15, image: gallery15, alt: 'Halcyon Press product photography', width: 240, height: 300, marginRight: 48, alignSelf: 'flex-end', eager: false },
  { id: 16, image: gallery16, alt: 'Drift Studio poster design', width: 560, height: 420, marginRight: 60, alignSelf: 'flex-start', eager: false },
  { id: 17, image: gallery17, alt: 'Northlight Studio mobile app', width: 320, height: 400, marginRight: 40, alignSelf: 'center', eager: false },
  { id: 18, image: gallery18, alt: 'Meridian Architects monogram detail', width: 300, height: 240, marginRight: 28, alignSelf: 'center', eager: false },
  { id: 19, image: gallery19, alt: 'Halcyon Press book cover', width: 420, height: 560, marginRight: 56, alignSelf: 'flex-end', eager: false },
  { id: 20, image: gallery20, alt: 'Aura Wellness iconography set', width: 400, height: 320, marginRight: 36, alignSelf: 'flex-start', eager: false },
  { id: 21, image: gallery21, alt: 'Forge Collective brand pattern', width: 240, height: 300, marginRight: 80, alignSelf: 'center', eager: false },
  { id: 22, image: gallery22, alt: 'Ember & Co print collateral', width: 560, height: 420, marginRight: 32, alignSelf: 'center', eager: false },
  { id: 23, image: gallery23, alt: 'Stillwater Journal typography specimen', width: 320, height: 400, marginRight: 48, alignSelf: 'flex-end', eager: false },
  { id: 24, image: gallery24, alt: 'Drift Studio brand elements', width: 300, height: 240, marginRight: 60, alignSelf: 'flex-start', eager: false },
];

export const FEATURED_PROJECTS = [
  {
    id: 'northlight-studio',
    title: 'Northlight Studio',
    category: 'Brand Identity',
    year: '2024',
    aspectRatio: '4 / 5',
    image: northlightHero,
    alt: 'Northlight Studio',
    delay: 0,
  },
  {
    id: 'meridian-architects',
    title: 'Meridian Architects',
    category: 'Visual System',
    year: '2024',
    aspectRatio: '16 / 10',
    image: meridianHero,
    alt: 'Meridian Architects',
    delay: 100,
  },
  {
    id: 'ember-and-co',
    title: 'Ember & Co',
    category: 'Brand Refresh',
    year: '2023',
    aspectRatio: '16 / 10',
    image: emberHero,
    alt: 'Ember & Co',
    delay: 200,
  },
  {
    id: 'stillwater-journal',
    title: 'Stillwater Journal',
    category: 'Editorial Design',
    year: '2023',
    aspectRatio: '4 / 5',
    image: stillwaterHero,
    alt: 'Stillwater Journal',
    delay: 300,
  },
];
