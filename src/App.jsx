import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FLAT_DECK, SECTIONS } from './data/flashcards';
import Overview from './components/Overview';
import SlideView from './components/SlideView';

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const deck = useMemo(
    () => FLAT_DECK.map((item, idx) => ({ ...item, deckIndex: idx })),
    []
  );

  const [view, setView] = useState('slide');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [flipAngle, setFlipAngle] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [isRandomMode, setIsRandomMode] = useState(false);
  const [randomStep, setRandomStep] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState({
    dx: 0,
    dy: 24,
    scale: 0.36,
  });

  // Refs to every Overview grid card by deckIndex
  const itemRefs = useRef(new Map());
  const preferredXRef = useRef(null);

  // Random mode non-repeating traversal state
  const randomHistoryRef = useRef([0]);
  const randomCursorRef = useRef(0);
  const randomPoolRef = useRef([]);

  const resetRandomDeckFrom = useCallback(
    (startIndex) => {
      const remaining = [];
      for (let i = 0; i < deck.length; i += 1) {
        if (i !== startIndex) remaining.push(i);
      }
      randomHistoryRef.current = [startIndex];
      randomCursorRef.current = 0;
      randomPoolRef.current = shuffleArray(remaining);
      setRandomStep(0);
    },
    [deck.length]
  );

  const registerItemRef = useCallback((deckIndex, el) => {
    if (el) {
      itemRefs.current.set(deckIndex, el);
    } else {
      itemRefs.current.delete(deckIndex);
    }
  }, []);

  const computeZoomOrigin = useCallback((deckIndex) => {
    const el = itemRefs.current.get(deckIndex);
    if (!el || typeof window === 'undefined') {
      return { dx: 0, dy: 24, scale: 0.36 };
    }
    const rect = el.getBoundingClientRect();
    const targetWidth = Math.min(680, window.innerWidth * 0.88);
    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const scale = Math.max(0.15, rect.width / targetWidth);
    return { dx, dy, scale };
  }, []);

  const openDeckIndex = useCallback(
    (deckIndex) => {
      const clamped = Math.max(0, Math.min(deck.length - 1, deckIndex));
      const origin = computeZoomOrigin(clamped);
      setZoomOrigin(origin);
      setFocusedIndex(clamped);
      setActiveIndex(clamped);
      setDirection(1);
      setFlipAngle(0);
      if (isRandomMode) {
        resetRandomDeckFrom(clamped);
      }
      setView('slide');
    },
    [computeZoomOrigin, deck.length, isRandomMode, resetRandomDeckFrom]
  );

  const handleMinimize = useCallback(() => {
    const el = itemRefs.current.get(activeIndex);
    if (el) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    const origin = computeZoomOrigin(activeIndex);
    setZoomOrigin(origin);
    setFocusedIndex(activeIndex);
    setFlipAngle(0);
    setView('overview');
  }, [activeIndex, computeZoomOrigin]);

  const handleToggleRandomMode = useCallback(() => {
    setIsRandomMode((prev) => {
      const next = !prev;
      if (next) {
        resetRandomDeckFrom(activeIndex);
      }
      return next;
    });
  }, [activeIndex, resetRandomDeckFrom]);

  const handlePrevCard = useCallback(() => {
    if (isRandomMode) {
      if (randomCursorRef.current <= 0) return;
      randomCursorRef.current -= 1;
      const targetIdx = randomHistoryRef.current[randomCursorRef.current];
      setDirection(-1);
      setFlipAngle(0);
      setRandomStep(randomCursorRef.current);
      setActiveIndex(targetIdx);
      return;
    }

    setActiveIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      setFlipAngle(0);
      return prev - 1;
    });
  }, [isRandomMode]);

  const handleNextCard = useCallback(() => {
    if (isRandomMode) {
      // If stepped backward through random history, walk forward along it first
      if (randomCursorRef.current < randomHistoryRef.current.length - 1) {
        randomCursorRef.current += 1;
        const targetIdx = randomHistoryRef.current[randomCursorRef.current];
        setDirection(1);
        setFlipAngle(0);
        setRandomStep(randomCursorRef.current);
        setActiveIndex(targetIdx);
        return;
      }

      // Draw next unvisited card; only replenish after all cards have been seen once
      if (randomPoolRef.current.length === 0) {
        const fresh = [];
        for (let i = 0; i < deck.length; i += 1) {
          if (i !== activeIndex) fresh.push(i);
        }
        randomPoolRef.current = shuffleArray(fresh);
      }

      const nextIdx = randomPoolRef.current.pop();
      randomHistoryRef.current.push(nextIdx);
      randomCursorRef.current = randomHistoryRef.current.length - 1;
      setDirection(1);
      setFlipAngle(0);
      setRandomStep(randomCursorRef.current);
      setActiveIndex(nextIdx);
      return;
    }

    setActiveIndex((prev) => {
      if (prev >= deck.length - 1) return prev;
      setDirection(1);
      setFlipAngle(0);
      return prev + 1;
    });
  }, [activeIndex, deck.length, isRandomMode]);

  const handleFlipUp = useCallback(() => {
    setFlipAngle((angle) => angle - 180);
  }, []);

  const handleFlipDown = useCallback(() => {
    setFlipAngle((angle) => angle + 180);
  }, []);

  const handleFlipToggle = useCallback(() => {
    setFlipAngle((angle) => angle + 180);
  }, []);

  const handleHoverFocus = useCallback((deckIndex) => {
    preferredXRef.current = null;
    setFocusedIndex(deckIndex);
  }, []);

  // 2D spatial arrow navigation across the Overview card grid
  const moveFocus2D = useCallback(
    (key) => {
      if (key === 'ArrowLeft') {
        preferredXRef.current = null;
        const nextIdx = Math.max(0, focusedIndex - 1);
        setFocusedIndex(nextIdx);
        itemRefs.current
          .get(nextIdx)
          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      if (key === 'ArrowRight') {
        preferredXRef.current = null;
        const nextIdx = Math.min(deck.length - 1, focusedIndex + 1);
        setFocusedIndex(nextIdx);
        itemRefs.current
          .get(nextIdx)
          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      const currEl = itemRefs.current.get(focusedIndex);
      if (!currEl) return;

      const currRect = currEl.getBoundingClientRect();
      const currCenterX = currRect.left + currRect.width / 2;

      if (preferredXRef.current === null) {
        preferredXRef.current = currCenterX;
      }
      const targetX = preferredXRef.current;

      const entries = [];
      for (const [idx, el] of itemRefs.current.entries()) {
        if (!el || idx === focusedIndex) continue;
        const r = el.getBoundingClientRect();
        entries.push({ idx, rect: r, cx: r.left + r.width / 2 });
      }

      let rowCandidates = [];

      if (key === 'ArrowDown') {
        const below = entries.filter((e) => e.rect.top >= currRect.bottom - 10);
        if (!below.length) return;
        const minTop = Math.min(...below.map((e) => e.rect.top));
        rowCandidates = below.filter((e) => Math.abs(e.rect.top - minTop) <= 24);
      } else if (key === 'ArrowUp') {
        const above = entries.filter((e) => e.rect.bottom <= currRect.top + 10);
        if (!above.length) return;
        const maxBottom = Math.max(...above.map((e) => e.rect.bottom));
        rowCandidates = above.filter(
          (e) => Math.abs(e.rect.bottom - maxBottom) <= 24
        );
      }

      if (!rowCandidates.length) return;

      rowCandidates.sort(
        (a, b) => Math.abs(a.cx - targetX) - Math.abs(b.cx - targetX)
      );

      const chosen = rowCandidates[0];
      preferredXRef.current = chosen.cx;

      setFocusedIndex(chosen.idx);
      itemRefs.current
        .get(chosen.idx)
        ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    },
    [deck.length, focusedIndex]
  );

  // Global keyboard shortcuts for both Slide View and Overview View
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (view === 'slide') {
        switch (e.key) {
          case 'ArrowLeft':
            e.preventDefault();
            handlePrevCard();
            break;
          case 'ArrowRight':
            e.preventDefault();
            handleNextCard();
            break;
          case 'ArrowUp':
            e.preventDefault();
            handleFlipUp();
            break;
          case 'ArrowDown':
            e.preventDefault();
            handleFlipDown();
            break;
          case ' ':
            e.preventDefault();
            handleFlipToggle();
            break;
          case 'r':
          case 'R':
            e.preventDefault();
            handleToggleRandomMode();
            break;
          case 'Escape':
          case 'm':
          case 'M':
            e.preventDefault();
            handleMinimize();
            break;
          default:
            break;
        }
      } else {
        switch (e.key) {
          case 'ArrowLeft':
          case 'ArrowRight':
          case 'ArrowUp':
          case 'ArrowDown':
            e.preventDefault();
            moveFocus2D(e.key);
            break;
          case 'Enter':
            e.preventDefault();
            openDeckIndex(focusedIndex);
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    view,
    focusedIndex,
    handlePrevCard,
    handleNextCard,
    handleFlipUp,
    handleFlipDown,
    handleFlipToggle,
    handleToggleRandomMode,
    handleMinimize,
    moveFocus2D,
    openDeckIndex,
  ]);

  const canGoPrev = isRandomMode ? randomStep > 0 : activeIndex > 0;
  const canGoNext = isRandomMode ? true : activeIndex < deck.length - 1;

  return (
    <div className="app-shell">
      <Overview
        sections={SECTIONS}
        deck={deck}
        focusedIndex={focusedIndex}
        isHidden={view === 'slide'}
        onSelectDeckIndex={openDeckIndex}
        onFocusIndex={handleHoverFocus}
        registerItemRef={registerItemRef}
      />

      <AnimatePresence custom={zoomOrigin}>
        {view === 'slide' && (
          <SlideView
            key="slide-view"
            deck={deck}
            activeIndex={activeIndex}
            direction={direction}
            flipAngle={flipAngle}
            zoomOrigin={zoomOrigin}
            isRandomMode={isRandomMode}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
            onToggleRandomMode={handleToggleRandomMode}
            onPrev={handlePrevCard}
            onNext={handleNextCard}
            onFlipToggle={handleFlipToggle}
            onMinimize={handleMinimize}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
