import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY_SECTIONS } from '../../data/projectsData';
import { ArrowRightIcon, GalleryArrowIcon } from '../common/Icons';
import './HorizontalGallery.css';

const MOBILE_BREAKPOINT = 768;

const TOTAL_GALLERY_COUNT = GALLERY_SECTIONS.reduce((sum, section) => {
  if (section.projectGroups) {
    return (
      sum +
      section.projectGroups.reduce(
        (groupSum, group) => groupSum + group.items.length,
        0
      )
    );
  }
  return sum + (section.items?.length ?? 0);
}, 0);

function GalleryCardItem({ item, contextLabel, orderIndex = 0, isLowerRow = false }) {
  return (
    <div
      className={`gallery-item-link${isLowerRow ? ' gallery-item-link--lower' : ''}`}
      style={{ '--mobile-order': orderIndex }}
      role="img"
      aria-label={`${item.alt} (${contextLabel})`}
    >
      <div
        className="gallery-item-frame"
        style={{
          '--item-ratio': `${item.naturalWidth} / ${item.naturalHeight}`,
        }}
      >
        <img
          src={item.image}
          alt={item.alt}
          width={item.naturalWidth}
          height={item.naturalHeight}
          loading="eager"
          className="gallery-item-image"
        />
      </div>
    </div>
  );
}

function SkeletonZigzagItems({ items, contextLabel }) {
  const indexed = items.map((item, idx) => ({ item, idx }));
  const topRowEntries = indexed.filter(({ idx }) => idx % 2 === 0);
  const bottomRowEntries = indexed.filter(({ idx }) => idx % 2 === 1);

  return (
    <div className="gallery-items-two-row">
      <div className="gallery-row gallery-row--top">
        {topRowEntries.map(({ item, idx }) => (
          <GalleryCardItem
            key={item.id}
            item={item}
            contextLabel={contextLabel}
            orderIndex={idx}
          />
        ))}
      </div>

      {bottomRowEntries.length > 0 && (
        <div className="gallery-row gallery-row--bottom">
          {bottomRowEntries.map(({ item, idx }) => (
            <GalleryCardItem
              key={item.id}
              item={item}
              contextLabel={contextLabel}
              orderIndex={idx}
              isLowerRow
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function HorizontalGallery() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const navRef = useRef(null);
  const pillRefs = useRef([]);
  const groupRefs = useRef([]);
  const sectionOffsetsRef = useRef([]);
  const maxScrollRef = useRef(0);
  const scrollRangeRef = useRef(1);
  const stickyTopRef = useRef(0);

  const [sectionHeight, setSectionHeight] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canStepPrev, setCanStepPrev] = useState(false);
  const [canStepNext, setCanStepNext] = useState(true);

  useEffect(() => {
    const nav = navRef.current;
    const activePill = pillRefs.current[activeIndex];
    if (!nav || !activePill || nav.scrollWidth <= nav.clientWidth) return;

    const targetLeft =
      activePill.offsetLeft -
      nav.clientWidth / 2 +
      activePill.offsetWidth / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const updateActiveChapter = useCallback(
    (currentHorizontalOffset, maxScroll) => {
      const offsets = sectionOffsetsRef.current;
      if (offsets.length > 0) {
        let matched = 0;
        if (maxScroll > 16 && currentHorizontalOffset >= maxScroll - 24) {
          matched = offsets.length - 1;
        } else {
          const triggerOffset = currentHorizontalOffset + 160;
          for (let i = 0; i < offsets.length; i += 1) {
            if (triggerOffset >= offsets[i]) {
              matched = i;
            }
          }
        }
        setActiveIndex((prev) => (prev === matched ? prev : matched));
      }
      setCanStepPrev(currentHorizontalOffset > 16);
      setCanStepNext(
        maxScroll > 16 && currentHorizontalOffset < maxScroll - 16
      );
    },
    []
  );

  const syncDesktopScroll = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || window.innerWidth < MOBILE_BREAKPOINT) return;

    const maxScroll = maxScrollRef.current;
    const scrollRange = scrollRangeRef.current;
    const stickyTop = stickyTopRef.current;
    const rect = section.getBoundingClientRect();
    const scrolled = Math.min(scrollRange, Math.max(0, stickyTop - rect.top));
    const ratio = scrollRange > 0 ? scrolled / scrollRange : 0;
    const horizontalOffset = ratio * maxScroll;

    track.style.transform = `translate3d(${-horizontalOffset}px, 0, 0)`;
    updateActiveChapter(horizontalOffset, maxScroll);
  }, [updateActiveChapter]);

  const syncMobileScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || window.innerWidth >= MOBILE_BREAKPOINT) return;

    const maxHorizontal = Math.max(0, track.scrollWidth - track.clientWidth);
    updateActiveChapter(track.scrollLeft, maxHorizontal);
  }, [updateActiveChapter]);

  useEffect(() => {
    const track = trackRef.current;
    const stickyEl = stickyRef.current;
    if (!track || !stickyEl) return undefined;

    const measureLayout = () => {
      const viewportWidth = window.innerWidth;
      const trackStyle = window.getComputedStyle(track);
      const trackPadLeft = parseFloat(trackStyle.paddingLeft) || 0;
      const trackPadRight = parseFloat(trackStyle.paddingRight) || 40;

      sectionOffsetsRef.current = groupRefs.current.map((node) =>
        node ? Math.max(0, node.offsetLeft - trackPadLeft) : 0
      );

      if (viewportWidth < MOBILE_BREAKPOINT) {
        setSectionHeight(null);
        track.style.transform = '';
        syncMobileScroll();
        return;
      }

      const visibleWidth = stickyEl.clientWidth || viewportWidth;
      const stickyHeight = stickyEl.offsetHeight || window.innerHeight;
      const stickyTop = parseFloat(window.getComputedStyle(stickyEl).top) || 0;
      const lastGroup = groupRefs.current[groupRefs.current.length - 1];
      const totalTrackContentWidth = lastGroup
        ? lastGroup.offsetLeft + lastGroup.offsetWidth + trackPadRight
        : track.scrollWidth + trackPadRight;
      const maxScroll = Math.max(0, totalTrackContentWidth - visibleWidth);
      const scrollRange =
        maxScroll > 0 ? Math.max(stickyHeight, maxScroll) : 0;

      stickyTopRef.current = stickyTop;
      maxScrollRef.current = maxScroll;
      scrollRangeRef.current = Math.max(1, scrollRange);
      setSectionHeight(scrollRange + stickyHeight);
      syncDesktopScroll();
    };

    let rafId = null;
    const onWindowScroll = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT || rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncDesktopScroll();
      });
    };

    measureLayout();
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', measureLayout);
    track.addEventListener('scroll', syncMobileScroll, { passive: true });

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureLayout);
      resizeObserver.observe(track);
    }

    let isMounted = true;
    document.fonts?.ready.then(() => {
      if (isMounted) measureLayout();
    });

    return () => {
      isMounted = false;
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', measureLayout);
      track.removeEventListener('scroll', syncMobileScroll);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [syncDesktopScroll, syncMobileScroll]);

  const jumpToChapter = (chapterIndex) => {
    const clampedIndex = Math.max(
      0,
      Math.min(GALLERY_SECTIONS.length - 1, chapterIndex)
    );
    const track = trackRef.current;
    const sectionEl = sectionRef.current;
    if (!track || !sectionEl) return;

    if (window.innerWidth < MOBILE_BREAKPOINT) {
      const targetOffset = sectionOffsetsRef.current[clampedIndex] ?? 0;
      track.scrollTo({
        left: targetOffset,
        behavior: 'smooth',
      });
      return;
    }

    const maxScroll = maxScrollRef.current;
    const scrollRange = scrollRangeRef.current;
    const stickyTop = stickyTopRef.current;
    const targetHorizontal = Math.min(
      maxScroll,
      sectionOffsetsRef.current[clampedIndex] ?? 0
    );
    const sectionDocTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const scrollFraction = maxScroll > 0 ? targetHorizontal / maxScroll : 0;
    const targetWindowY =
      sectionDocTop - stickyTop + scrollFraction * scrollRange;

    window.scrollTo({
      top: Math.max(0, targetWindowY),
      behavior: 'smooth',
    });
  };

  const stepGallery = (direction) => {
    const track = trackRef.current;
    const sectionEl = sectionRef.current;
    if (!track || !sectionEl) return;

    if (window.innerWidth < MOBILE_BREAKPOINT) {
      const step = Math.round(track.clientWidth * 0.72);
      track.scrollBy({ left: direction * step, behavior: 'smooth' });
      return;
    }

    const maxScroll = maxScrollRef.current;
    const scrollRange = scrollRangeRef.current;
    const stepHorizontal = Math.round(window.innerWidth * 0.58);
    const stepWindowY =
      maxScroll > 0 ? (stepHorizontal / maxScroll) * scrollRange : 400;

    window.scrollBy({
      top: direction * stepWindowY,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="gallery-scroll-section"
      aria-label={`Image gallery organized into 4 sections, ${TOTAL_GALLERY_COUNT} items`}
      role="region"
      style={sectionHeight ? { height: `${sectionHeight}px` } : undefined}
    >
      <div ref={stickyRef} className="gallery-sticky-frame">
        <div className="gallery-topbar">
          <nav
            ref={navRef}
            className="gallery-topbar-nav"
            aria-label="Gallery chapters"
          >
            {GALLERY_SECTIONS.map((section, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={section.id}
                  ref={(node) => {
                    pillRefs.current[idx] = node;
                  }}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`gallery-chapter-pill${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {/* <span className="gallery-chapter-pill-num">
                    {section.number}
                  </span> */}
                  <span className="gallery-chapter-pill-text">
                    {section.heading}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="gallery-topbar-controls">
            <button
              type="button"
              className="gallery-nav-btn"
              onClick={() => stepGallery(-1)}
              disabled={!canStepPrev}
              aria-label="Scroll gallery backward"
            >
              <ArrowRightIcon className="gallery-nav-btn-prev" />
            </button>
            <button
              type="button"
              className="gallery-nav-btn"
              onClick={() => stepGallery(1)}
              disabled={!canStepNext}
              aria-label="Scroll gallery forward"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="gallery-track-viewport">
          <div ref={trackRef} className="gallery-track">
            {GALLERY_SECTIONS.map((section, sectionIdx) => (
              <div
                key={section.id}
                ref={(node) => {
                  groupRefs.current[sectionIdx] = node;
                }}
                className="gallery-section-group"
                aria-labelledby={`gallery-heading-${section.id}`}
              >
                <div className="gallery-section-spine">
                  <span className="gallery-section-line" aria-hidden="true" />
                  <div className="gallery-section-spine-copy">
                    <span className="gallery-section-index">
                      {section.number}
                    </span>
                    <h2
                      id={`gallery-heading-${section.id}`}
                      className="gallery-section-heading"
                    >
                      {section.heading}
                    </h2>
                  </div>
                </div>

                <div className="gallery-section-body">
                  <div className="gallery-section-top">
                    <span className="gallery-section-category">
                      {section.category}
                    </span>
                  </div>

                  {section.topIntro && (
                    <div
                      className={`gallery-section-intro-top gallery-section-intro-top--${section.topIntro.variant}`}
                    >
                      {section.topIntro.kicker && (
                        <span className="gallery-intro-kicker">
                          {section.topIntro.kicker}
                        </span>
                      )}
                      {section.topIntro.title && (
                        <h3 className="gallery-intro-title">
                          {section.topIntro.title}
                        </h3>
                      )}
                      <p className="gallery-intro-desc">
                        {section.topIntro.description}
                      </p>
                    </div>
                  )}

                  {section.projectGroups ? (
                    <div className="gallery-clusters-row">
                      {section.projectGroups.map((group, groupIndex) => (
                        <div
                          key={group.id}
                          className={`gallery-project-cluster${groupIndex > 0 ? ' gallery-project-cluster--separated' : ''}`}
                        >
                          <div className="gallery-cluster-head">
                            <h3 className="gallery-cluster-title">
                              {group.title}
                            </h3>
                            <p className="gallery-cluster-desc">
                              {group.description}
                            </p>
                          </div>
                          <SkeletonZigzagItems
                            items={group.items}
                            contextLabel={group.title}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <SkeletonZigzagItems
                      items={section.items}
                      contextLabel={section.heading}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-scroll-hint" aria-hidden="true">
          <span>Scroll or use arrows to explore</span>
          <GalleryArrowIcon className="gallery-hint-arrow" />
        </div>
      </div>
    </section>
  );
}
