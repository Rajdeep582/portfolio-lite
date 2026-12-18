/** Mobile full-sheet menu: toggle, Esc to close, focus return, body scroll lock. */
import { pauseScroll } from './smooth';
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const sheet = document.querySelector<HTMLElement>('[data-menu-sheet]');

if (toggle && sheet) {
  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.hidden = !open;
    document.documentElement.toggleAttribute('data-menu-open', open);
    pauseScroll(open);
    if (open) sheet.querySelector<HTMLElement>('a')?.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => { if (mq.matches) setOpen(false); });
}
