import './chat.js';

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

const routes = { labs: 'skills', certs: 'experience', 'cert-detail': 'experience' };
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
