import './chat.js';

// Measure the fixed container so the portrait's own tilt never changes the pointer coordinates.
const art = document.querySelector('.art');
const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
function levelPortrait() {
  art.style.removeProperty('--tilt-x');
  art.style.removeProperty('--tilt-y');
}
art.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  const rect = art.getBoundingClientRect();
  art.style.setProperty('--tilt-x', (0.5 - (event.clientY - rect.top) / rect.height) * 6 + 'deg');
  art.style.setProperty('--tilt-y', ((event.clientX - rect.left) / rect.width - 0.5) * 8 + 'deg');
});
art.addEventListener('pointerleave', levelPortrait);
art.addEventListener('pointercancel', levelPortrait);
motion.addEventListener('change', levelPortrait);

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const routes = { certs: 'experience', 'cert-detail': 'experience' };
const legacy = location.hash.match(/^#\/?([\w-]+)/)?.[1];
if (legacy && (routes[legacy] || location.hash.startsWith('#/'))) {
  location.replace('#' + (routes[legacy] || legacy));
}

for (const button of document.querySelectorAll('.card button')) {
  const dialog = document.getElementById(button.getAttribute('aria-controls'));
  // A project link from the profile should open the case study directly.
  if (location.hash === '#' + button.closest('article').id) {
    dialog.showModal();
    dialog.addEventListener('close', () => {
      history.replaceState(null, '', '#projects');
      button.focus({ preventScroll: true });
    }, { once: true });
  }
  button.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
