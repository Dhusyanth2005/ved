import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import './AccordionGallery.css';

const AccordionGallery = ({
  items = [],
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  className = '',
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const dragStartRef = useRef(null);
  const didSwipeRef = useRef(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(
    count > 0 ? Math.min(Math.max(defaultIndex, 0), count - 1) : 0
  );

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const activeRatio = isMobile ? Math.max(expandRatio, 0.78) : expandRatio;

  const applyLayout = useCallback(
    (animate) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(activeRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const isAdjacent = Math.abs(i - active) === 1;
        const isVisibleMobile = !isMobile || isActive || isAdjacent;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        if (isMobile) {
          const mobileGrow = isActive ? 7.6 : isAdjacent ? 1.2 : 0.0001;
          const needsRightGap =
            (i === active - 1) || (isActive && active < count - 1);
          tl.to(
            panel,
            {
              flexGrow: mobileGrow,
              opacity: isVisibleMobile ? 1 : 0,
              marginRight: needsRightGap ? 8 : 0,
              pointerEvents: isVisibleMobile ? 'auto' : 'none',
              ...rotProp,
              duration: dur,
              ease,
            },
            0
          );
        } else {
          tl.to(
            panel,
            {
              flexGrow: isActive ? grow : 1,
              opacity: 1,
              marginRight: 0,
              pointerEvents: 'auto',
              '--ag-dim': isActive ? 0 : 0.12,
              ...rotProp,
              duration: dur,
              ease,
            },
            0
          );
        }

        if (isMobile) {
          tl.set(panel, { '--ag-dim': isActive ? 0 : 0.16 }, 0);
        }

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          if (isMobile) {
            tl.to(
              media,
              {
                xPercent: -50,
                yPercent: -50,
                x: 0,
                y: 0,
                '--ag-gray': gray,
                duration: dur,
                ease,
              },
              0
            );
          } else {
            tl.to(
              media,
              {
                xPercent: -50,
                yPercent: -50,
                x: vertical ? 0 : isActive ? 0 : shift,
                y: vertical ? (isActive ? 0 : shift) : 0,
                '--ag-gray': gray,
                duration: dur,
                ease,
              },
              0
            );
          }
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to(
              [bar, text],
              { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger },
              0
            );
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      activeRatio,
      isMobile,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced,
    ]
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const mobile = window.innerWidth <= 640;
      setIsMobile(mobile);
      const ratio = mobile ? Math.max(expandRatio, 0.78) : expandRatio;
      const rect = el.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = mobile
        ? Math.max(240, usable * 0.92)
        : Math.max(140, usable * Math.min(Math.max(ratio, 0.2), 0.9) * 1.15);
      mediaSizeRef.current = size;
      el.style.setProperty('--ag-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handleEnter = (i) => {
    if (isMobile) return;
    if (trigger === 'hover') setActive(i);
  };

  const handleClick = (i, e) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      didSwipeRef.current = false;
      return;
    }
    if (isMobile) {
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  const startDrag = (x, y) => {
    dragStartRef.current = { x, y };
    didSwipeRef.current = false;
  };

  const endDrag = (x, y) => {
    if (!dragStartRef.current) return;
    const dx = x - dragStartRef.current.x;
    const dy = y - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      if (dx < 0) {
        setActive((prev) => Math.min(prev + 1, count - 1));
      } else {
        setActive((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  const handlePointerDown = (e) => {
    startDrag(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    endDrag(e.clientX, e.clientY);
  };

  const handleTouchStart = (e) => {
    if (!e.touches?.length) return;
    startDrag(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches?.length) return;
    endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  };

  const rootStyle = {
    '--ag-accent': accentColor,
    '--ag-overlay': overlayColor,
    '--ag-text': textColor,
    '--ag-gap': `${gap}px`,
    '--ag-radius': `${radius}px`,
    height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`,
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={rootStyle}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="list"
      aria-label="Image accordion gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const Tag = item.link ? 'a' : 'div';
        return (
          <Tag
            key={i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            style={{ borderRadius: `${radius}px` }}
            href={item.link || undefined}
            onClick={(e) => handleClick(i, e)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => {
              if (!isMobile) setActive(i);
            }}
            onKeyDown={(e) => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            <span className="ag-panel__frame">
              <span
                className="ag-panel__media"
                ref={(el) => {
                  mediaRefs.current[i] = el;
                }}
              >
                <img src={item.image} alt={item.alt || item.label || ''} draggable={false} />
              </span>
              <span className={`ag-panel__overlay${showLabels ? '' : ' ag-panel__overlay--clean'}`} aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label" aria-hidden="true">
                <span
                  className="ag-panel__bar"
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                />
                <span
                  className="ag-panel__text"
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                >
                  {item.label}
                </span>
              </span>
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
