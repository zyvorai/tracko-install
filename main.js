const copy = {
  en: {
    lede: 'Freight, finally clear.',
    sub: 'One control tower for India’s road logistics — GST, e-Way, SIM, FASTag, RFQ.',
    request: 'Request desktop build',
  },
  hi: {
    lede: 'फ्रेट, आख़िरकार साफ़।',
    sub: 'भारत की रोड लॉजिस्टिक्स के लिए एक कंट्रोल टॉवर — GST, e-Way, SIM, FASTag, RFQ।',
    request: 'डेस्कटॉप बिल्ड माँगें',
  },
};

let lang = localStorage.getItem('tracko-lang') || 'en';

function setHeroText() {
  const heroHint = document.getElementById('hero-hint');
  if (heroHint) {
    heroHint.textContent = 'Desktop builds on request · 30-day trial key works on every device';
  }
  const eyebrow = document.getElementById('hero-eyebrow');
  if (eyebrow) {
    eyebrow.textContent = 'Mac · Phones';
  }
}

function applyLang(next) {
  lang = next === 'hi' ? 'hi' : 'en';
  try { localStorage.setItem('tracko-lang', lang); } catch {}
  const c = copy[lang];
  const lede = document.querySelector('.lede');
  const sub = document.querySelector('.hero .sub');
  const request = document.getElementById('hero-request');
  if (lede) lede.textContent = c.lede;
  if (sub) sub.textContent = c.sub;
  if (request) request.textContent = c.request;
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });
  setHeroText();
}

document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

applyLang(lang);

function currentTheme() {
  const forced = document.documentElement.getAttribute('data-theme');
  if (forced === 'light' || forced === 'dark') return forced;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('tracko-theme', theme); } catch {}
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});

/* Manifest → version badge */
fetch('./downloads/manifest.json')
  .then((r) => r.json())
  .then((m) => {
    const api = m.pilot?.api_version || m.world_class || '0.3.0';
    const desk = m.pilot?.desktop_build || m.version || '0.1.0';
    const beta = document.querySelector('.beta');
    if (beta) {
      beta.innerHTML = `Public beta · hub ${api} · desktop ${desk} · <a href="./CHANGELOG.md">What’s new</a> · <a href="#status">Status</a>`;
    }
    const verEl = document.getElementById('spec-api-version');
    if (verEl) verEl.textContent = `API / plan ${api} · world_class`;
    const deskEl = document.getElementById('spec-desktop-version');
    if (deskEl) deskEl.textContent = `Desktop build ${desk}`;
  })
  .catch(() => {});

/* Scroll reveal */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* Soft parallax on hero film */
const film = document.querySelector('[data-parallax]');
if (film && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener(
    'scroll',
    () => {
      const y = Math.min(window.scrollY * 0.12, 48);
      film.style.transform = `translate3d(0, ${y}px, 0) scale(1.02)`;
    },
    { passive: true },
  );
}
