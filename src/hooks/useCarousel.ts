'use client';

import { useCallback, useEffect, useState, type RefObject } from 'react';

/**
 * Tracks a horizontal snap scroller: which card is first in view, and whether
 * it's at either end. Children are assumed to be equal-width cards.
 */
export function useCarousel(trackRef: RefObject<HTMLElement | null>, count: number) {
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(count <= 1);

  const step = useCallback(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  }, [trackRef]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const s = step();
      const max = track.scrollWidth - track.clientWidth;
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft >= max - 4);
      // At the far end the last card may not reach the left edge, so count it as active
      setIndex(track.scrollLeft >= max - 4 ? count - 1 : s ? Math.round(track.scrollLeft / s) : 0);
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [trackRef, step, count]);

  const scrollToIndex = useCallback(
    (i: number) => trackRef.current?.scrollTo({ left: i * step(), behavior: 'smooth' }),
    [trackRef, step],
  );
  const scrollByCards = useCallback(
    (dir: 1 | -1) => trackRef.current?.scrollBy({ left: dir * step(), behavior: 'smooth' }),
    [trackRef, step],
  );

  return { index, atStart, atEnd, scrollToIndex, scrollByCards };
}
