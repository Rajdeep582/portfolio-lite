/**
 * Scrollytelling + navigation state. Native scroll only — no hijacking.
 * - [data-reveal]: fades + rises in (time-based, GPU-only) the first time it scrolls into view.
 * - [data-stagger]: children with [data-reveal] get --i (0..5) for sequential timing.
 * - [data-chapter]: sections tracked for nav underline, chapter rail and progress line.
 */
const MAX_STAGGER = 5;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initStagger(): void {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
      if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', String(Math.min(i, MAX_STAGGER)));
    });
  });
}

/** After the reveal finishes, drop the reveal hooks so hover transitions run without stagger delay. */
function settle(el: HTMLElement): void {
  const done = (e: TransitionEvent): void => {
    if (e.target !== el || e.propertyName !== 'opacity') return;
    el.removeEventListener('transitionend', done);
    el.removeAttribute('data-reveal');
    el.classList.remove('is-in');
    el.style.removeProperty('--i');
  };
  el.addEventListener('transitionend', done);
}

function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('reveal-io');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        requestAnimationFrame(() => el.classList.add('is-in'));
        io.unobserve(el);
        settle(el);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );
  items.forEach((el) => io.observe(el));
}

function initChapters(): void {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-chapter]')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  if (!sections.length) return;

  const setActive = (id: string): void => {
    for (const link of links) {
      const match = link.hash === `#${id}`;
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
  );
  sections.forEach((s) => io.observe(s));
}

function initScrollState(): void {
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  let ticking = false;
  let max = 0;
  const measure = (): void => { max = root.scrollHeight - window.innerHeight; };
  new ResizeObserver(measure).observe(document.body);
  measure();

  // Progress indicators are driven by direct transforms on their own elements (compositor-only):
  // writing a custom property on <html> every frame would restyle the whole document.
  const barsX = [...document.querySelectorAll<HTMLElement>('[data-progress-x]')];
  const barsY = [...document.querySelectorAll<HTMLElement>('[data-progress-y]')];
  let scrolled = false;

  const update = (): void => {
    ticking = false;
    const y = window.scrollY;
    const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    for (const el of barsX) el.style.transform = `scaleX(${progress})`;
    for (const el of barsY) el.style.transform = `scaleY(${progress})`;
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; header?.toggleAttribute('data-scrolled', s); }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); }, { passive: true });
  update();
}

initStagger();
initReveal();
initChapters();
initScrollState();
