// ---------- Mobile navigation ----------
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('#primary-navigation');

const closeNav = () => {
  navToggle?.setAttribute('aria-expanded', 'false');
  navList?.classList.remove('open');
};

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList?.classList.toggle('open');
});

navList?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNav();
});

// ---------- TL;DR / Nerd mode ----------
const STORAGE_KEY = 'portfolio-mode';
const modeButtons = document.querySelectorAll('.mode-switch button');

const setMode = (mode, remember = true) => {
  const nerd = mode === 'nerd';
  document.body.classList.toggle('nerd', nerd);
  modeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  });
  if (remember) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (_) {
      // Private browsing. Fine. We'll forget, like a stateless API.
    }
  }
};

modeButtons.forEach((button) => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});

const params = new URLSearchParams(window.location.search);
let initialMode = params.get('mode');
if (initialMode !== 'nerd' && initialMode !== 'tldr') {
  try {
    initialMode = localStorage.getItem(STORAGE_KEY);
  } catch (_) {
    initialMode = null;
  }
}
setMode(initialMode === 'nerd' ? 'nerd' : 'tldr', false);

// ---------- Footer year ----------
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// ---------- For the engineers who open DevTools ----------
console.log(
  '%cHey, fellow dev 👋',
  'font: 600 16px Inter, sans-serif; color: #9b79ff;'
);
console.log(
  "If you're reading the console, you're my kind of person.\n" +
    "No frameworks here, just HTML, CSS and this file.\n" +
    "Say hi: syed18usman18@gmail.com"
);
