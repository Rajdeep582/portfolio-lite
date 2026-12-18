/**
 * Buttery page scrolling (Lenis, lerp mode — frame-rate independent, runs on every display refresh)
 * plus a subtle spring at the top and bottom edges: pushing past an end stretches the page a little
 * (with resistance) and it springs back with a soft, slightly under-damped settle.
 * Drives the real window scroll, so sticky elements, anchors and IntersectionObserver keep working.
 * Disabled for reduced motion; touch devices keep their native scrolling (and native bounce).
 */
import Lenis from 'lenis';

let lenis: Lenis | null = null;

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  const page = document.querySelector<HTMLElement>('[data-spring]');

  // --- Edge spring -------------------------------------------------------------------------
  const MAX = 44;          // px, furthest the page can stretch
  const K = 260;           // spring stiffness
  const C = 26;            // damping (ζ ≈ 0.8 → one tiny settle, no wobble)
  let offset = 0;          // current stretch (+ = pulled down at top, − = pushed up at bottom)
  let velocity = 0;
  let lastInput = 0;
  let raf = 0;
  let prev = 0;

  const apply = (): void => {
    if (!page) return;
    page.style.transform = offset === 0 ? '' : `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  };

  const step = (now: number): void => {
    const dt = Math.min(0.032, (now - prev) / 1000 || 0.016);
    prev = now;
    if (now - lastInput > 90) {
      // Released: spring back to rest.
      const a = -K * offset - C * velocity;
      velocity += a * dt;
      offset += velocity * dt;
      if (Math.abs(offset) < 0.1 && Math.abs(velocity) < 0.1) {
        offset = 0; velocity = 0; apply();
        page?.classList.remove('is-springing');
        raf = 0;
        return;
      }
    }
    apply();
    raf = requestAnimationFrame(step);
  };

  const pull = (delta: number): void => {
    // Rubber-band resistance: the further it is stretched, the less each input moves it.
    const resistance = 1 - Math.min(1, Math.abs(offset) / MAX);
    offset = Math.max(-MAX, Math.min(MAX, offset - delta * 0.18 * resistance));
    velocity = 0;
    lastInput = performance.now();
    if (!raf) {
      page?.classList.add('is-springing');
      prev = lastInput;
      raf = requestAnimationFrame(step);
    }
  };

  lenis = new Lenis({
    lerp: 0.09,              // smoothing per frame — lower = silkier glide
    wheelMultiplier: 0.9,
    smoothWheel: true,
    syncTouch: false,
    anchors: true,           // honours html scroll-padding-top (nav height)
    autoRaf: true,
    prevent: (node) => node.closest('[data-lenis-prevent], dialog') !== null,
    virtualScroll: ({ deltaY, event }) => {
      if (!page || !lenis || event.type !== 'wheel') return true;
      const atTop = lenis.targetScroll <= 0 && lenis.animatedScroll <= 1;
      const atBottom = lenis.targetScroll >= lenis.limit && lenis.animatedScroll >= lenis.limit - 1;
      if ((atTop && deltaY < 0) || (atBottom && deltaY > 0) || offset !== 0) {
        // Moving back inward while stretched: release the stretch first.
        if (offset !== 0 && Math.sign(-deltaY) !== Math.sign(offset)) {
          offset = Math.sign(offset) * Math.max(0, Math.abs(offset) - Math.abs(deltaY) * 0.3);
          lastInput = performance.now();
          if (!raf) { prev = lastInput; raf = requestAnimationFrame(step); }
          return offset === 0;
        }
        pull(deltaY);
        return false;
      }
      return true;
    },
  });
  document.documentElement.classList.add('has-lenis');
}

export function pauseScroll(paused: boolean): void {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
}
