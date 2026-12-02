import { useEffect, useRef, useState } from 'react';

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  style = {},
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) {
      return undefined;
    }

    const revealIfInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveViewport()) {
      return undefined;
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (
                  entry.isIntersecting ||
                  entry.boundingClientRect.top <= window.innerHeight + 120
                ) {
                  setIsVisible(true);
                  observer.disconnect();
                }
              });
            },
            { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
          )
        : null;

    observer?.observe(node);

    const onScrollOrResize = () => {
      if (revealIfInOrAboveViewport()) {
        observer?.disconnect();
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
