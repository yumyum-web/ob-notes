import React, { memo, useCallback, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
} from 'lucide-react';

const OverviewCard = memo(function OverviewCard({
  item,
  sectionColor,
  isFocused,
  onSelect,
  onHoverFocus,
  registerRef,
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springCfg = { stiffness: 300, damping: 24, mass: 0.5 };
  const mx = useSpring(rawX, springCfg);
  const my = useSpring(rawY, springCfg);

  const rotateY = useTransform(mx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const shiftX = useTransform(mx, [-0.5, 0.5], [-3, 3]);
  const shiftY = useTransform(my, [-0.5, 0.5], [-3, 3]);

  const handlePointerMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      rawX.set(Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)));
      rawY.set(Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)));
      onHoverFocus(item.deckIndex, e.clientX, e.clientY);
    },
    [rawX, rawY, onHoverFocus, item.deckIndex]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.button
      type="button"
      ref={(el) => registerRef(item.deckIndex, el)}
      className={`overview-card${isFocused ? ' is-focused' : ''}`}
      onClick={() => onSelect(item.deckIndex)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        backgroundColor: sectionColor.bg,
        color: sectionColor.fg,
        x: shiftX,
        y: shiftY,
        rotateX,
        rotateY,
        transformPerspective: 700,
      }}
      whileTap={{ scale: 0.98 }}
      data-deck-index={item.deckIndex}
      aria-label={`Lesson ${item.lessonNumber} card ${item.cardNumberInSection}: ${item.front}`}
    >
      <div className="overview-card-front">{item.front}</div>
    </motion.button>
  );
});

export default function Overview({
  sections,
  deck,
  focusedIndex,
  isHidden,
  onSelectDeckIndex,
  onFocusIndex,
  registerItemRef,
}) {
  const lastPointerRef = useRef({ x: -1, y: -1 });

  const handleHoverFocus = useCallback(
    (deckIndex, clientX, clientY) => {
      const dx = Math.abs(clientX - lastPointerRef.current.x);
      const dy = Math.abs(clientY - lastPointerRef.current.y);
      if (dx < 2 && dy < 2) return;
      lastPointerRef.current = { x: clientX, y: clientY };
      onFocusIndex(deckIndex);
    },
    [onFocusIndex]
  );

  const sectionGroups = sections.map((sec) => ({
    section: sec,
    cardItems: deck.filter((d) => d.sectionId === sec.id),
  }));

  return (
    <div
      className="overview-view"
      aria-hidden={isHidden}
      style={{ pointerEvents: isHidden ? 'none' : 'auto' }}
    >
      <div className="overview-scroll">
        <div className="overview-scroll-inner">
          <header className="overview-header">
            <div>
              <div className="overview-course-kicker">
                MN 4063 &middot; Organizational Behaviour &amp; Management
              </div>
              <h1 className="overview-main-title">Flashcard Deck</h1>
            </div>
            <div className="overview-stats">
              {deck.length} Cards &middot; {sections.length} Sections
            </div>
          </header>

          {sectionGroups.map(({ section, cardItems }) => (
            <section
              key={section.id}
              className="section-block"
              aria-label={`Lesson ${section.lessonNumber}: ${section.title}`}
            >
              <div className="section-header">
                <div className="section-title-left">
                  <span
                    className="section-color-badge"
                    style={{
                      backgroundColor: section.color.bg,
                      color: section.color.fg,
                    }}
                  >
                    {section.lessonNumber}
                  </span>
                  <h2 className="section-title-text">{section.title}</h2>
                </div>

                <span className="section-count">{cardItems.length} cards</span>
              </div>

              <div className="cards-grid">
                {cardItems.map((item) => (
                  <OverviewCard
                    key={item.id}
                    item={item}
                    sectionColor={section.color}
                    isFocused={focusedIndex === item.deckIndex}
                    onSelect={onSelectDeckIndex}
                    onHoverFocus={handleHoverFocus}
                    registerRef={registerItemRef}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Bottom Legend Dock with vector icons */}
      <div className="overview-legend-dock">
        <div className="legend-bar">
          <div className="legend-item">
            <span className="keycap-group">
              <kbd className="keycap" aria-label="Left arrow">
                <ArrowLeft size={13} strokeWidth={2.2} aria-hidden="true" />
              </kbd>
              <kbd className="keycap" aria-label="Up arrow">
                <ArrowUp size={13} strokeWidth={2.2} aria-hidden="true" />
              </kbd>
              <kbd className="keycap" aria-label="Down arrow">
                <ArrowDown size={13} strokeWidth={2.2} aria-hidden="true" />
              </kbd>
              <kbd className="keycap" aria-label="Right arrow">
                <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
              </kbd>
            </span>
            <span>Highlight</span>
          </div>

          <div className="legend-item">
            <span className="keycap-group">
              <kbd className="keycap keycap-enter" aria-label="Enter">
                <CornerDownLeft size={12} strokeWidth={2.2} aria-hidden="true" />
                <span>Enter</span>
              </kbd>
            </span>
            <span>Open Card</span>
          </div>
        </div>
      </div>
    </div>
  );
}
