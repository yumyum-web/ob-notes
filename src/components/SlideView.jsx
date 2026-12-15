import React, { useCallback } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Shuffle,
} from 'lucide-react';

/**
 * Custom SVG icon with two diagonal facing arrows pointing inward (minimize to overview).
 */
function MinimizeArrowsIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="19 9 14 9 14 4" />
      <line x1="20" y1="4" x2="14" y2="10" />
      <polyline points="5 15 10 15 10 20" />
      <line x1="4" y1="20" x2="10" y2="14" />
    </svg>
  );
}

const cardSlideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 },
      scale: { type: 'spring', stiffness: 360, damping: 32 },
      opacity: { duration: 0.2 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { type: 'spring', stiffness: 380, damping: 34 },
      opacity: { duration: 0.16 },
    },
  }),
};

const zoomStageVariants = {
  initial: (origin) => ({
    x: origin?.dx ?? 0,
    y: origin?.dy ?? 24,
    scale: origin?.scale ?? 0.36,
    opacity: 0.92,
  }),
  animate: {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 28,
      mass: 0.85,
      opacity: { duration: 0.14 },
    },
  },
  exit: (origin) => ({
    x: origin?.dx ?? 0,
    y: origin?.dy ?? 24,
    scale: origin?.scale ?? 0.36,
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 250, damping: 28, mass: 0.85 },
      y: { type: 'spring', stiffness: 250, damping: 28, mass: 0.85 },
      scale: { type: 'spring', stiffness: 250, damping: 28, mass: 0.85 },
      opacity: { delay: 0.24, duration: 0.1 },
    },
  }),
};

function BackItemText({ item }) {
  if (typeof item === 'string') {
    return <span>{item}</span>;
  }
  return (
    <span>
      <strong className="back-item-label">{item.label}</strong>
      {item.text ? ` — ${item.text}` : null}
    </span>
  );
}

function CardBackContent({ back, accentBg }) {
  if (typeof back === 'string') {
    return <p className="card-back-text">{back}</p>;
  }

  if (back.type === 'list') {
    const isTwoCol = back.columns === 2;
    return (
      <div className="card-back-structured">
        {back.intro && <p className="back-intro">{back.intro}</p>}
        <ul className={`back-list${isTwoCol ? ' is-two-col' : ''}`}>
          {back.items.map((item, idx) => (
            <li key={idx} className="back-list-item">
              <span
                className="back-bullet-dot"
                style={{ backgroundColor: accentBg }}
                aria-hidden="true"
              />
              <BackItemText item={item} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (back.type === 'steps') {
    return (
      <div className="card-back-structured">
        {back.intro && <p className="back-intro">{back.intro}</p>}
        <ol className="back-steps">
          {back.items.map((item, idx) => (
            <li key={idx} className="back-step-item">
              <span
                className="back-step-num"
                style={{ backgroundColor: accentBg }}
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <BackItemText item={item} />
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (back.type === 'compare') {
    return (
      <div className="card-back-structured">
        {back.intro && <p className="back-intro">{back.intro}</p>}
        <div className="back-compare">
          {back.columns.map((col, idx) => (
            <div key={idx} className="back-compare-col">
              <h3 className="back-compare-heading">{col.heading}</h3>
              <ul className="back-compare-list">
                {col.items.map((entry, itemIdx) => (
                  <li key={itemIdx} className="back-compare-item">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (back.type === 'formula') {
    return (
      <div className="card-back-structured is-formula">
        <div className="back-formula-box">{back.expression}</div>
        <p className="card-back-text">{back.text}</p>
      </div>
    );
  }

  return null;
}

export default function SlideView({
  deck,
  activeIndex,
  direction,
  flipAngle,
  zoomOrigin,
  isRandomMode,
  canGoPrev,
  canGoNext,
  onToggleRandomMode,
  onPrev,
  onNext,
  onFlipToggle,
  onMinimize,
}) {
  const card = deck[activeIndex];

  // Normalized pointer offset [-0.5, 0.5] for mouse-aware 3D tilt & shadow shift
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 240, damping: 24, mass: 0.6 };
  const mouseX = useSpring(rawX, springConfig);
  const mouseY = useSpring(rawY, springConfig);

  const tiltRotateY = useTransform(mouseX, [-0.5, 0.5], [-9, 9]);
  const tiltRotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const tiltShiftX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const tiltShiftY = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);
  const cardShadow = useTransform([mouseX, mouseY], ([x, y]) => {
    const sx = (-x * 8).toFixed(1);
    const sy = (16 - y * 8).toFixed(1);
    return `${sx}px ${sy}px 32px rgba(17, 17, 21, 0.11), 0px 4px 12px rgba(17, 17, 21, 0.06)`;
  });

  const handlePointerMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(Math.max(-0.5, Math.min(0.5, nx)));
      rawY.set(Math.max(-0.5, Math.min(0.5, ny)));
    },
    [rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const frontFaceStyle = {
    backgroundColor: card.color.bg,
    color: card.color.fg,
  };

  const backFaceStyle = {
    backgroundColor: '#FFFFFF',
    color: '#1C1B19',
  };

  return (
    <motion.div
      className="slide-view"
      initial={{ backgroundColor: 'rgba(236, 234, 228, 0)' }}
      animate={{
        backgroundColor: 'rgba(236, 234, 228, 1)',
        transition: { duration: 0.24 },
      }}
      exit={{
        backgroundColor: 'rgba(236, 234, 228, 0)',
        transition: { duration: 0.34, ease: 'easeOut' },
      }}
      role="dialog"
      aria-label="Flashcard Slide View"
    >
      {/* Top Bar: count pill on left, random & minimize buttons on right */}
      <motion.header
        className="slide-topbar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
      >
        <span className="slide-counter">
          {activeIndex + 1} of {deck.length}
        </span>

        <div className="slide-topbar-actions">
          <button
            type="button"
            className={`topbar-icon-btn${isRandomMode ? ' is-active' : ''}`}
            onClick={onToggleRandomMode}
            aria-label="Toggle random mode"
            aria-pressed={isRandomMode}
            title={isRandomMode ? 'Random mode ON (R)' : 'Random mode OFF (R)'}
          >
            <Shuffle size={18} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="topbar-icon-btn minimize-btn"
            onClick={onMinimize}
            aria-label="Minimize to overview"
            title="Minimize to overview (Esc)"
          >
            <MinimizeArrowsIcon />
          </button>
        </div>
      </motion.header>

      {/* Main Card Stage with Zoom Transition from Overview */}
      <div className="slide-stage-wrapper">
        <motion.button
          type="button"
          className="nav-arrow-btn nav-arrow-prev"
          onClick={onPrev}
          disabled={!canGoPrev}
          initial={{ opacity: 0 }}
          animate={{ opacity: canGoPrev ? 0.55 : 0.16, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          aria-label="Previous card"
          title="Previous card (Left Arrow)"
        >
          <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
        </motion.button>

        <motion.div
          className="slide-card-slot"
          custom={zoomOrigin}
          variants={zoomStageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={onFlipToggle}
          whileTap={{ scale: 0.99 }}
          role="button"
          tabIndex={0}
          aria-label={`${card.front}. Press Up or Down arrow, or click to flip.`}
        >
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={card.id}
              custom={direction}
              variants={cardSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                pointerEvents: 'none',
              }}
            >
              <motion.div
                className="slide-card-tilt"
                style={{
                  x: tiltShiftX,
                  y: tiltShiftY,
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformPerspective: 950,
                }}
              >
                <motion.div
                  className="slide-card-flipper"
                  animate={{ rotateX: flipAngle }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 26,
                    mass: 0.85,
                  }}
                >
                  {/* Bold Colorful Front Face — text flush with card plane */}
                  <motion.div
                    className="slide-card-face"
                    style={{
                      ...frontFaceStyle,
                      boxShadow: cardShadow,
                    }}
                  >
                    <div className="card-face-body">
                      <h2 className="card-front-title">{card.front}</h2>
                    </div>
                  </motion.div>

                  {/* Crisp White Back Face — text flush with card plane */}
                  <motion.div
                    className="slide-card-face slide-card-face-back"
                    style={{
                      ...backFaceStyle,
                      boxShadow: cardShadow,
                    }}
                  >
                    <div className="card-face-body">
                      <CardBackContent back={card.back} accentBg={card.color.bg} />
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.button
          type="button"
          className="nav-arrow-btn nav-arrow-next"
          onClick={onNext}
          disabled={!canGoNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: canGoNext ? 0.55 : 0.16, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          aria-label="Next card"
          title="Next card (Right Arrow)"
        >
          <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
        </motion.button>
      </div>

      {/* Bottom Control Key Legend with vector icons */}
      <motion.footer
        className="legend-bar"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, y: 12, transition: { duration: 0.14 } }}
      >
        <div className="legend-item">
          <span className="keycap-group">
            <kbd className="keycap" aria-label="Left arrow">
              <ArrowLeft size={13} strokeWidth={2.2} aria-hidden="true" />
            </kbd>
            <kbd className="keycap" aria-label="Right arrow">
              <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </kbd>
          </span>
          <span>Prev / Next</span>
        </div>

        <div className="legend-item">
          <span className="keycap-group">
            <kbd className="keycap" aria-label="Up arrow">
              <ArrowUp size={13} strokeWidth={2.2} aria-hidden="true" />
            </kbd>
            <kbd className="keycap" aria-label="Down arrow">
              <ArrowDown size={13} strokeWidth={2.2} aria-hidden="true" />
            </kbd>
          </span>
          <span>Flip Card</span>
        </div>

        <div className="legend-item">
          <span className="keycap-group">
            <kbd className="keycap">R</kbd>
          </span>
          <span>Random</span>
        </div>

        <div className="legend-item">
          <span className="keycap-group">
            <kbd className="keycap">Esc</kbd>
          </span>
          <span>Overview</span>
        </div>
      </motion.footer>
    </motion.div>
  );
}
