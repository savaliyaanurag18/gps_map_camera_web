(() => {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#nav-links');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('open', open);
  });
  navigation?.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      navigation.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      navigation.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
      menu.focus();
    }
  });
  const gallery = document.querySelector('#gallery');
  const count = document.querySelector('#gallery-count');
  const cards = gallery ? [...gallery.querySelectorAll('figure')] : [];
  const move = (direction) => {
    if (!gallery || !cards.length) return;
    const nearest = cards.reduce((best, card, index) =>
      Math.abs(card.offsetLeft - gallery.offsetLeft - gallery.scrollLeft) < Math.abs(cards[best].offsetLeft - gallery.offsetLeft - gallery.scrollLeft) ? index : best, 0);
    const target = cards[Math.max(0, Math.min(cards.length - 1, nearest + direction))];
    gallery.scrollTo({left: target.offsetLeft - gallery.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  };
  document.querySelector('#gallery-prev')?.addEventListener('click', () => move(-1));
  document.querySelector('#gallery-next')?.addEventListener('click', () => move(1));
  gallery?.addEventListener('scroll', () => {
    const current = cards.reduce((best, card, index) => Math.abs(card.offsetLeft - gallery.offsetLeft - gallery.scrollLeft) < Math.abs(cards[best].offsetLeft - gallery.offsetLeft - gallery.scrollLeft) ? index : best, 0);
    count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  }, {passive: true});
  const links = document.querySelector('#store-links');
  const config = window.SITE_CONFIG || {};
  for (const [label, value] of [['Get it on Google Play', config.googlePlayUrl], ['Download on the App Store', config.appStoreUrl]]) {
    if (!value) continue;
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:') continue;
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = label;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links?.append(link);
    } catch { /* Invalid configuration is ignored. */ }
  }
  if (links?.querySelector('a')) links.querySelector('.availability')?.remove();
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
