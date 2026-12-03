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
    document.title = 'SHANTI | ' + (({pl:'Odłącz się, by być bliżej.',en:'Disconnect to reconnect.',lt:'Atraskite vienas kitą.'})[language]);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n, value = t[key];
      if (typeof value !== 'string') return;
      if (['heroTitle','introTitle','featureTitle','offersTitle','quoteTitle','journeyTitle','bottomTitle'].includes(key)) el.innerHTML = value;
      else el.textContent = value;
    });
    q('[data-i18n="galleryLabel"]').textContent=({pl:'ODKRYJ SHANTI',en:'DISCOVER SHANTI',lt:'ATRASKITE SHANTI'})[language];
    q('[data-i18n="galleryTitle"]').textContent=({pl:'Chwile w SHANTI',en:'Moments at SHANTI',lt:'Akimirkos SHANTI'})[language];
    q('#gallery-photo').alt=({pl:'Zdjęcie resortu SHANTI',en:'SHANTI resort photograph',lt:'SHANTI poilsio komplekso nuotrauka'})[language];
    q('.gallery-prev').setAttribute('aria-label',({pl:'Poprzednie zdjęcie',en:'Previous photo',lt:'Ankstesnė nuotrauka'})[language]);
    q('.gallery-next').setAttribute('aria-label',({pl:'Następne zdjęcie',en:'Next photo',lt:'Kita nuotrauka'})[language]);
    const formatter = new Intl.NumberFormat(({pl:'pl-PL',en:'en-IE',lt:'lt-LT'})[language], {style:'currency', currency:config.currency, maximumFractionDigits:0});
    q('#midweek-price').textContent = formatter.format(config.prices.midweek);
    renderFeatures('#midweek-features', t.midweekFeatures);
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language))); 
  }
  function init() {
    q('#year').textContent = new Date().getFullYear();
    q('#official-site').href = config.links.officialSite;
    q('#footer-link').href = config.links.officialSite;
    const targets = {'.hero-photo':config.images.hero,'.image-one':config.images.spa,'.journey-image':config.images.nature};
    for (const [selector,url] of Object.entries(targets)) {
      if (url) q(selector).style.backgroundImage = 'url("' + url.replace(/["()]/g, '') + '")';
    }
    
    document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{language=b.dataset.lang; try {localStorage.setItem('shanti-language',language); const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u);} catch {} render(); document.querySelectorAll("[data-i18n]").forEach(el=>{if(!matchMedia("(prefers-reduced-motion: reduce)").matches && el.animate) el.animate([{opacity:.35},{opacity:1}],{duration:350});});}));
    q('#menu-toggle').addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      q('#menu-toggle').setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      q('#menu-toggle').setAttribute('aria-expanded', 'false');
    }));
    render();
    const detox=q('#detox-toggle'), form=q('#booking-form');
    function syncDetox(){detox.dataset.i18n=document.body.classList.contains('quiet-mode')?'detoxOff':'detoxOn';detox.textContent=translations[language][detox.dataset.i18n];}
    detox.addEventListener('click',()=>{const on=document.body.classList.toggle('quiet-mode');detox.setAttribute('aria-pressed',String(on));syncDetox();});
    const arrival=q('#arrival');
    function dates(){const selected=arrival.value;arrival.replaceChildren();const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+1);while(d.getDay()!==3)d.setDate(d.getDate()+1);const fmt=new Intl.DateTimeFormat(({pl:'pl-PL',en:'en-GB',lt:'lt-LT'})[language],{day:'numeric',month:'short',year:'numeric'});for(let i=0;i<13;i++){const end=new Date(d);end.setDate(end.getDate()+2);const value=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');arrival.add(new Option(fmt.format(d)+' – '+fmt.format(end),value));d.setDate(d.getDate()+7);}if(selected)arrival.value=selected;}dates();document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',dates));
    form.addEventListener('input',()=>{q('#date-error').textContent='';q('#booking-result').textContent='';});
    form.addEventListener('submit',e=>{e.preventDefault();const t=translations[language];const day=new Date(arrival.value+'T12:00:00').getDay();if(day!==3){q('#date-error').textContent=t.dateError;return;}q('#date-error').textContent='';q('#booking-result').textContent=t.result;});
    document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{syncDetox();q('#date-error').textContent='';q('#booking-result').textContent='';}));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('.campaign-offer,.story-image,.journey-image,.day-grid article,.quote-block h2,.bottom-cta h2,.faq details,.stat-strip div').forEach(el=>el.classList.add('reveal'));
    document.querySelectorAll('.day-grid article,.stat-strip div,.offer-card').forEach((el,i)=>el.style.setProperty('--delay', `${(i%3)*110}ms`));
    const photos = config.gallery || [...new Set(Object.values(config.images))]; let current = 0;
    const photo = q('#gallery-photo');
    function gallery(step=0){current=(current+step+photos.length)%photos.length;photo.src=photos[current];q('.gallery-count').textContent=`${current+1} / ${photos.length}`;if(!reduced.matches && photo.animate)photo.animate([{opacity:.3,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:650,easing:'ease-out'});}
    q('.gallery-prev').addEventListener('click',()=>gallery(-1));q('.gallery-next').addEventListener('click',()=>gallery(1));gallery();
    let pending=false;
    function updateScroll(){const y=window.scrollY;const max=document.documentElement.scrollHeight-innerHeight;q('.reading-progress').style.transform=`scaleX(${max>0?y/max:0})`;q('.hero-photo').style.setProperty('--parallax',reduced.matches?'0px':`${Math.min(y,innerHeight)*.12}px`);pending=false;}
    addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
    if(!reduced.matches)document.documentElement.classList.add('motion-ready');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add('is-visible'); observer.unobserve(entry.target);}
      }), {threshold:0.08});
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
  document.addEventListener('DOMContentLoaded', init);
})();
