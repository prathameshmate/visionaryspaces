import { useCallback, useEffect, useRef, useState } from 'react';
import { CLIENT_DATA } from '../../data/clientData';
import { GALLERY_ITEMS } from '../../data/projectsData';
import { GalleryArrowIcon } from '../common/Icons';
import './HorizontalGallery.css';

export function HorizontalGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const maxScrollRef = useRef(0);
  const [sectionHeight, setSectionHeight] = useState(5800);

  const syncScrollPosition = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!section || !track) return;

    const maxScroll = maxScrollRef.current;
    const rect = section.getBoundingClientRect();
    const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));
    const ratio = maxScroll > 0 ? scrolled / maxScroll : 0;

    track.style.transform = `translate3d(${-scrolled}px, 0, 0)`;
    if (progressEl) {
      progressEl.style.width = `${ratio * 100}%`;
    }
  }, []);

  useEffect(() => {
    const measureLayout = () => {
      const track = trackRef.current;
      if (!track) return;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const maxScroll = Math.max(0, track.scrollWidth - viewportWidth);

      maxScrollRef.current = maxScroll;
      setSectionHeight(maxScroll + viewportHeight);
      syncScrollPosition();
    };

    let rafId = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncScrollPosition();
      });
    };

    measureLayout();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureLayout);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureLayout);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [syncScrollPosition]);

  return (
    <section
      ref={sectionRef}
      className="gallery-scroll-section"
      aria-label={`Image gallery, ${GALLERY_ITEMS.length} items`}
      role="region"
      style={{ height: `${sectionHeight}px` }}
    >
      <div className="gallery-sticky-frame">
        <div className="gallery-label-desktop" aria-hidden="true">
          <span>Selected Work</span>
        </div>
        <div className="gallery-label-mobile">
          <span>Selected Work</span>
        </div>

        <div ref={trackRef} className="gallery-track">
          {GALLERY_ITEMS.map((item) => (
            <a
              key={item.id}
              href={CLIENT_DATA.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item-link"
              style={{
                marginRight: `${item.marginRight}px`,
                alignSelf: item.alignSelf,
              }}
              aria-label={`${item.alt} — View on Instagram`}
            >
              <div
                className="gallery-item-frame"
                style={{
                  '--item-w': `${item.width}px`,
                  '--item-h': `${item.height}px`,
                  '--item-ratio': `${item.width} / ${item.height}`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={item.eager ? 'eager' : 'lazy'}
                  className="gallery-item-image"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="gallery-progress-track" aria-hidden="true">
          <div ref={progressRef} className="gallery-progress-fill" />
        </div>

        <div className="gallery-scroll-hint" aria-hidden="true">
          <span>Scroll to explore</span>
          <GalleryArrowIcon className="gallery-hint-arrow" />
        </div>
      </div>
    </section>
  );
}
