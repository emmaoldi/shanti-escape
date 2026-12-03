(() => {
  'use strict';
  const config = window.SHANTI_CONFIG;
  const translations = window.SHANTI_TRANSLATIONS;
  let saved; try { saved = localStorage.getItem('shanti-language'); } catch {}
  const requested = new URLSearchParams(location.search).get('lang') || saved;
  let language = translations[requested] ? requested : config.defaultLanguage;
  const q = selector => document.querySelector(selector);
  function renderFeatures(selector, items) {
    const list = q(selector); if (!list) return;
    list.replaceChildren();
    for (const feature of items) {
      const li = document.createElement('li');
      const tick = document.createElement('span');
      tick.className = 'tick'; tick.textContent = '✓';
      li.append(tick, document.createTextNode(feature));
      list.append(li);
    }
  }
  function render() {
    const t = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.title = 'SHANTI | ' + (language === 'pl' ? 'Odłącz się, by być bliżej.' : 'Disconnect to reconnect.');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n, value = t[key];
      if (typeof value !== 'string') return;
      if (['heroTitle','introTitle','featureTitle','offersTitle','quoteTitle','journeyTitle','bottomTitle'].includes(key)) el.innerHTML = value;
      else el.textContent = value;
    });
    renderFeatures('#one-features', t.overnightFeatures);
    renderFeatures('#weekend-features', t.weekendFeatures);
    const formatter = new Intl.NumberFormat(language === 'pl' ? 'pl-PL' : 'en-IE', {style:'currency', currency:config.currency, maximumFractionDigits:0});
    q('#one-price').textContent = formatter.format(config.prices.overnight);
    q('#weekend-price').textContent = formatter.format(config.prices.weekend);
    q('#midweek-price').textContent = formatter.format(config.prices.midweek);
    renderFeatures('#midweek-features', t.midweekFeatures);
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language))); 
  }
  function init() {
    q('#year').textContent = new Date().getFullYear();
    q('#one-book').href = config.links.overnightBooking;
    q('#weekend-book').href = config.links.weekendBooking;
    q('#official-site').href = config.links.officialSite;
    q('#footer-link').href = config.links.officialSite;
    const targets = {'.hero-photo':config.images.hero,'.image-one':config.images.spa,'.offer-image-one':config.images.room,'.offer-image-two':config.images.weekend,'.journey-image':config.images.nature};
    for (const [selector,url] of Object.entries(targets)) {
      if (url) q(selector).style.backgroundImage = 'url("' + url.replace(/["()]/g, '') + '")';
    }
    q('#proposal-link').href=config.links.officialSite;
    document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{language=b.dataset.lang; try {localStorage.setItem('shanti-language',language); const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u);} catch {} render();}));
    q('#menu-toggle').addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      q('#menu-toggle').setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      q('#menu-toggle').setAttribute('aria-expanded', 'false');
    }));
    render();
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add('is-visible'); observer.unobserve(entry.target);}
      }), {threshold:0.08});
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
  document.addEventListener('DOMContentLoaded', init);
})();
