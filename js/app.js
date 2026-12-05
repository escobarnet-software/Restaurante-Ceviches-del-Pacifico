/* Restaurante Ceviches del Pacífico · interacción */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const WA = '50379093817';
  const BIZ = 'Ceviches del Pacífico';
  const MAX_QTY = 50;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Idioma ---------------- */
  const EN = {
    'skip': 'Skip to menu',
    'nav.menu': 'Menu', 'nav.exp': 'The experience', 'nav.reviews': 'Reviews', 'nav.visit': 'Location', 'nav.home': 'Go to the top',
    'lang.aria': 'Cambiar idioma a español',
    'drawer.open': 'Open menu', 'drawer.close': 'Close menu', 'drawer.wa': 'Message us on WhatsApp',
    'hero.eyebrow': 'Puerto de La Libertad boardwalk',
    'hero.videoAria': 'Aerial view of the Puerto de La Libertad boardwalk',
    'hero.title': 'Ceviches del Pacífico',
    'hero.sub': 'All the flavor of the Pacific',
    'hero.cta': 'See the menu', 'hero.hours': 'See schedules',
    'rating.aria': '4.5 out of 5 stars from our guests',
    'menu.eyebrow': 'Our menu', 'menu.title': 'Menu',
    'ask.q': 'Would you like to order?',
    'ask.hint': 'Tap + on your dishes and we will write the WhatsApp message for you.',
    'ask.people': 'We are', 'ask.peopleAria': 'Number of people', 'ask.choose': 'how many?',
    'menu.tip': 'Prices in US dollars. Plus 10% tip.',
    'order.title': 'Your order',
    'order.lead': 'Fill in your details and check the ticket before sending it.',
    'order.ticketAria': 'Your order ticket',
    'visit.postal': 'Puerto de La Libertad boardwalk · next to Sunset Park', 'visit.postalAlt': 'Ceviches del Pacífico restaurant on the Puerto de La Libertad boardwalk, next to the Sunset Park Ferris wheel',
    'foot.ctaT': 'Ready to order?', 'foot.ctaS': 'Build your order from the menu and send it on WhatsApp.', 'foot.wa': 'Message us on WhatsApp',
    'order.empty': 'No dishes yet. Tap + on any dish in the menu.',
    'order.subtotal': 'Subtotal', 'order.tip': 'Tip (10%)', 'order.total': 'Approximate total',
    'order.people': 'People', 'order.time': 'Arrival time',
    'order.name': 'Your name (optional)', 'order.notes': 'Notes (optional)',
    'order.notesPh': 'E.g. creamy seafood soup, no onion',
    'order.preview': 'Preview of your message. The restaurant will receive it in Spanish.',
    'foot.tel': 'Phone and WhatsApp:',
    'order.send': 'Send my order to Ceviches del Pacífico',
    'order.fine': 'WhatsApp will open with your message ready. You choose when to send it.',
    'exp.eyebrow': 'The experience',
    'exp.title': 'Ceviches del Pacífico, right by the sea',
    'exp.a1': 'Orange and pink sunset sky over the Puerto de La Libertad pier', 'exp.a2': 'Shrimp ceviche served in front of the restaurant menu',
    'exp.a3': 'Our team holding the menu in front of the restaurant sign', 'exp.a4': 'The Puerto de La Libertad boardwalk with the Sunset Park Ferris wheel, palm trees and the sea',
    'exp.zoneT': 'The boardwalk and its surroundings',
    'exp.z1t': 'Sunset Park', 'exp.z1': 'Right next to the restaurant, with its Ferris wheel facing the sea.', 'exp.z1a': 'Sunset Park and its Ferris wheel by the boardwalk',
    'exp.z2t': 'The pier', 'exp.z2': 'The port pier, an icon of La Libertad, in view from the boardwalk.', 'exp.z2a': 'Colorful fishing boat on the Puerto de La Libertad pier',
    'exp.z3t': 'The boardwalk', 'exp.z3': 'A seaside walk with palm trees, benches and the Pacific breeze.', 'exp.z3a': 'The renovated Puerto de La Libertad boardwalk, with palm trees, people strolling and the pier in the background',
    'exp.z4t': 'The sunset', 'exp.z4': 'The sun sets over the Pacific: the best time for a seafood soup.', 'exp.z4a': 'Orange and pink sunset sky over the Puerto de La Libertad pier',
    'exp.f1t': 'Sea view', 'exp.f1': 'The pier and the beach a few steps away.',
    'exp.f2t': 'For the family', 'exp.f2': 'Tables for the whole group.',
    'exp.f3t': 'At sunset', 'exp.f3': 'The best time for a seafood soup.',
    'rev.eyebrow': 'Reviews', 'rev.title': 'What our guests mention most', 'rev.google': 'Rating from our guests',
    'rev.c1t': 'The food', 'rev.c1': 'Delicious, with the seafood soups and fried fish as favorites.',
    'rev.c2t': 'Cocktails and cold drinks', 'rev.c2': 'Seafood cocktails and an ice-cold drink for the port’s heat.',
    'rev.c3t': 'Views and coastal vibe', 'rev.c3': 'Beautiful sea views and the feel of the boardwalk.',
    'rev.c4t': 'The service', 'rev.c4': 'Excellent service, the kind that makes you come back.',
    'promise.aria': 'Our promise',
    'promise.text': 'We look forward to welcoming you with the best service and the most delicious dishes.',
    'promise.sign': 'The Ceviches del Pacífico team',
    'visit.eyebrow': 'Location and hours', 'visit.title': 'Location and hours',
    'visit.where': 'Next to Sunset Park, in Puerto de La Libertad',
    'visit.addr': 'Tourist complex of the Puerto de La Libertad boardwalk, El Salvador.',
    'visit.hours': 'Hours', 'visit.wk': 'Monday to Friday', 'visit.we': 'Saturday and Sunday', 'visit.wa': 'WhatsApp',
    'foot.where': 'Next to Sunset Park. In Puerto de La Libertad.',
    'foot.credits': 'Port photos:', 'foot.hVisit': 'Visit us', 'foot.hContact': 'Contact', 'foot.dishes': 'Restaurant and dish photos and video: Ceviches del Pacífico.',
    'foot.solavs': 'Preview prepared by Solavs',
    'bar.label': 'View my order',
    'fab.aria': 'Message Ceviches del Pacífico on WhatsApp'
  };
  const UI = {
    es: { today: 'Hoy', asap: 'Lo antes posible', tomorrow: 'Mañana', people1: 'persona', peopleN: 'personas',
          r5: 'Entre 5 y 10', r10: 'Entre 10 y 20', choose: 'Elegir', ask: '¿cuántos?', added: 'Agregado', removed: 'Quitado',
          dishes: n => n === 1 ? '1 platillo' : `${n} platillos`, emptyCat: 'Muy pronto agregaremos platillos aquí.',
          more: 'Agregar uno más', less: 'Quitar uno', open: 'Mostrar', titleDoc: 'Restaurante Ceviches del Pacífico - Todo el sabor del Pacífico',
          option: 'Opción', max: `Máximo ${MAX_QTY} por platillo` },
    en: { today: 'Today', asap: 'As soon as possible', tomorrow: 'Tomorrow', people1: 'person', peopleN: 'people',
          r5: '5 to 10', r10: '10 to 20', choose: 'Choose', ask: 'how many?', added: 'Added', removed: 'Removed',
          dishes: n => n === 1 ? '1 dish' : `${n} dishes`, emptyCat: 'Dishes coming soon.',
          more: 'Add one', less: 'Remove one', open: 'Show', titleDoc: 'Restaurante Ceviches del Pacífico - All the flavor of the Pacific',
          option: 'Option', max: `Up to ${MAX_QTY} per dish` }
  };

  const ES = {};
  $$('[data-i18n]').forEach(el => { ES[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-aria]').forEach(el => { ES[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  $$('[data-i18n-ph]').forEach(el => { ES[el.dataset.i18nPh] = el.getAttribute('placeholder'); });
  $$('[data-i18n-alt]').forEach(el => { ES[el.dataset.i18nAlt] = el.getAttribute('alt'); });

  let lang = 'es';
  try { const saved = localStorage.getItem('cdp-lang'); if (saved === 'en' || saved === 'es') lang = saved; } catch (e) {}

  function t(key) { return (lang === 'en' ? EN[key] : ES[key]) ?? ES[key] ?? key; }
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
    $$('[data-i18n-alt]').forEach(el => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
    document.title = UI[lang].titleDoc;
    renderMenu();
    fillPeople();
    fillArrival();
    markToday();
    renderOrder();
  }
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('cdp-lang', lang); } catch (e) {}
    applyLang();
  });

  /* ---------------- Utilidades ---------------- */
  const NF = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = n => '$' + NF.format(Math.round(n * 100) / 100);
  const priceTxt = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const ICON_MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const ICON_CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------------- Orden (estado) ---------------- */
  // key: "itemId" o "itemId@i" (opción de precio)
  let cart = {};
  try { cart = JSON.parse(sessionStorage.getItem('cdp-cart') || '{}') || {}; } catch (e) { cart = {}; }
  const index = {};
  (window.MENU || []).forEach(cat => (cat.items || []).forEach(it => {
    if (it.options) it.options.forEach((p, i) => { index[`${it.id}@${i}`] = { cat, it, price: p, opt: i }; });
    else index[it.id] = { cat, it, price: it.price };
  }));
  Object.keys(cart).forEach(k => { if (!index[k] || !(cart[k] > 0)) delete cart[k]; });

  function lineName(k, l = lang) {
    const { it, price, opt } = index[k];
    const name = it[l] || it.es;
    if (opt === undefined) return name;
    const lbl = it.labels ? (it.labels[l] || it.labels.es)[opt] : priceTxt(price);
    return `${name} (${lbl})`;
  }
  function save() { try { sessionStorage.setItem('cdp-cart', JSON.stringify(cart)); } catch (e) {} }

  /* ---------------- Menú ---------------- */
  const acc = $('#acc');
  const openSet = new Set(['pescados']);
  let firstPaint = true;

  function stepper(k) {
    const q = cart[k] || 0;
    const name = esc(lineName(k));
    return `<div class="stepper" data-k="${k}">
      <button type="button" class="minus" data-act="dec" aria-label="${UI[lang].less}: ${name}" ${q ? '' : 'disabled'}>${ICON_MINUS}</button>
      <output aria-live="polite" aria-label="${name}">${q}</output>
      <button type="button" class="plus" data-act="inc" aria-label="${UI[lang].more}: ${name}">${ICON_PLUS}</button>
    </div>`;
  }

  function renderMenu() {
    const menu = window.MENU || [];
    if (!menu.length) { acc.innerHTML = `<p class="cat__empty">${UI[lang].emptyCat}</p>`; return; }
    acc.innerHTML = menu.map((cat, ci) => {
      const items = cat.items || [];
      const open = openSet.has(cat.id);
      const name = cat[lang] || cat.es;
      const alts = (cat.alt && cat.alt[lang]) || [];
      const photos = (cat.photos || []).slice(0, 2).map((src, i) =>
        `<figure><img src="${src}" width="600" height="600" alt="${esc(alts[i] || name)}" ${ci === 0 ? '' : 'loading="lazy"'} decoding="async" onerror="this.parentNode.remove()"></figure>`).join('');
      const list = items.length ? `<ul class="dishes">${items.map(it => {
        const nm = it[lang] || it.es;
        const desc = lang === 'en' ? (it.de || it.d) : it.d;
        if (it.options) {
          const opts = it.options.map((p, i) => {
            const lbl = it.labels ? esc((it.labels[lang] || it.labels.es)[i]) : '';
            return `<div class="opt"><span class="opt__label">${lbl}<b>${priceTxt(p)}</b></span>${stepper(`${it.id}@${i}`)}</div>`;
          }).join('');
          return `<li class="dish"><div><h4 class="dish__name">${esc(nm)}</h4>${desc ? `<p class="dish__desc">${esc(desc)}</p>` : ''}</div>
            <span class="dish__price">${it.options.map(priceTxt).join(' / ')}</span>
            <div class="dish__opts">${opts}</div></li>`;
        }
        return `<li class="dish"><div><h4 class="dish__name">${esc(nm)}</h4>${desc ? `<p class="dish__desc">${esc(desc)}</p>` : ''}</div>
          <span class="dish__price">${priceTxt(it.price)}</span>
          <div class="dish__step">${stepper(it.id)}</div></li>`;
      }).join('')}</ul>` : `<p class="cat__empty">${UI[lang].emptyCat}</p>`;
      const count = catCount(cat);
      return `<div class="cat${open ? ' is-open' : ''}" data-cat="${cat.id}">
        <h3 style="margin:0"><button class="cat__btn" type="button" aria-expanded="${open}" aria-controls="p-${cat.id}" id="b-${cat.id}">
          <img class="cat__thumb" src="${(cat.photos || [])[0] || 'img/barco-160.webp'}" width="60" height="60" alt="" loading="lazy">
          <span><span class="cat__name">${esc(name)}</span><span class="cat__en">${UI[lang].dishes(items.length)}</span></span>
          <span class="cat__badge${count ? ' on' : ''}" aria-hidden="true">${count || ''}</span>
          <span class="cat__chev" aria-hidden="true">${ICON_CHEV}</span>
        </button></h3>
        <div class="cat__panel" id="p-${cat.id}" role="region" aria-labelledby="b-${cat.id}" ${open ? '' : 'inert'}>
          <div class="cat__inner"><div class="cat__body">
            ${photos ? `<div class="cat__photos">${photos}</div>` : ''}
            ${list}
          </div></div>
        </div>
      </div>`;
    }).join('');
    firstPaint = false;
  }

  function catCount(cat) {
    return Object.keys(cart).reduce((s, k) => s + (index[k].cat === cat ? cart[k] : 0), 0);
  }

  acc.addEventListener('click', e => {
    const head = e.target.closest('.cat__btn');
    if (head) {
      const box = head.closest('.cat');
      const id = box.dataset.cat;
      const willOpen = !box.classList.contains('is-open');
      box.classList.toggle('is-open', willOpen);
      head.setAttribute('aria-expanded', String(willOpen));
      const panel = box.querySelector('.cat__panel');
      if (willOpen) { panel.removeAttribute('inert'); openSet.add(id); }
      else { panel.setAttribute('inert', ''); openSet.delete(id); }
      if (willOpen) {
        // si la cabecera quedó muy abajo, acercarla para ver fotos y platillos
        const r = head.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.55) {
          window.scrollBy({ top: r.top - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64) - 12, behavior: reduce.matches ? 'auto' : 'smooth' });
        }
      }
      return;
    }
    const btn = e.target.closest('.stepper button');
    if (!btn) return;
    const k = btn.closest('.stepper').dataset.k;
    const before = cart[k] || 0;
    let q = before + (btn.dataset.act === 'inc' ? 1 : -1);
    if (q > MAX_QTY) { q = MAX_QTY; toast(UI[lang].max); }
    q = Math.max(0, q);
    if (q) cart[k] = q; else delete cart[k];
    save();
    syncSteppers(k);
    renderOrder();
    if (q > before) toast(`${UI[lang].added}: ${lineName(k)}`);
    if (navigator.vibrate && q !== before) { try { navigator.vibrate(8); } catch (e) {} }
  });

  function syncSteppers(k) {
    const q = cart[k] || 0;
    $$(`.stepper[data-k="${CSS.escape(k)}"]`).forEach(st => {
      const out = st.querySelector('output');
      out.textContent = q;
      out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
      st.querySelector('.minus').disabled = !q;
    });
    const cat = index[k].cat;
    const badge = $(`.cat[data-cat="${cat.id}"] .cat__badge`);
    if (badge) { const c = catCount(cat); badge.textContent = c || ''; badge.classList.toggle('on', c > 0); }
  }

  /* ---------------- Selects ---------------- */

  /* ---------------- Selects personalizados ----------------
     El <select> nativo sigue siendo la fuente de verdad (valor, eventos change);
     encima se dibuja un botón + lista (patrón "select-only combobox" de WAI-ARIA).
     La lista vive en <body> para que ningún overflow la recorte. */
  let cselOpen = null;
  const CHEV = '<svg class="csel__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHECK = '<svg class="csel__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function enhanceSelect(sel, n) {
    const variant = sel.dataset.csel;
    const wrap = document.createElement('div');
    wrap.className = `csel csel--${variant}`;
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    sel.classList.add('csel__native');
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');
    const id = `csel${n}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'csel__btn';
    btn.setAttribute('role', 'combobox');
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', `${id}-list`);
    btn.setAttribute('aria-labelledby', `${sel.dataset.cselLabel} ${id}-val`);
    btn.innerHTML = `<span class="csel__val" id="${id}-val"></span>${CHEV}`;
    wrap.appendChild(btn);
    const list = document.createElement('ul');
    list.className = `csel__list csel__list--${variant}`;
    list.id = `${id}-list`;
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-labelledby', sel.dataset.cselLabel);
    list.tabIndex = -1;
    list.hidden = true;
    document.body.appendChild(list);
    const lbl = document.getElementById(sel.dataset.cselLabel);
    if (lbl) lbl.addEventListener('click', () => btn.focus());

    let active = 0, typed = '', typedT = 0;
    const opts = () => [...list.children];
    function build() {
      list.innerHTML = [...sel.options].map((o, i) =>
        `<li role="option" id="${id}-o${i}" data-i="${i}" aria-selected="${o.selected}"${o.value === '' ? ' class="is-ph"' : ''}><span>${esc(o.textContent)}</span>${CHECK}</li>`).join('');
      sync();
    }
    function sync() {
      const o = sel.options[sel.selectedIndex];
      btn.querySelector('.csel__val').textContent = o ? o.textContent : '';
      wrap.classList.toggle('is-empty', !o || o.value === '');
      opts().forEach((li, i) => li.setAttribute('aria-selected', String(i === sel.selectedIndex)));
    }
    // Asignar .value desde el código también actualiza el botón
    const desc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    Object.defineProperty(sel, 'value', { configurable: true, get() { return desc.get.call(this); }, set(v) { desc.set.call(this, v); sync(); } });
    new MutationObserver(build).observe(sel, { childList: true });

    function setActive(i, scroll = true) {
      const all = opts(); if (!all.length) return;
      active = Math.max(0, Math.min(all.length - 1, i));
      all.forEach((li, k) => li.classList.toggle('is-active', k === active));
      btn.setAttribute('aria-activedescendant', all[active].id);
      if (scroll) all[active].scrollIntoView({ block: 'nearest' });
    }
    function place() {
      const r = btn.getBoundingClientRect();
      const vh = window.innerHeight, vw = document.documentElement.clientWidth;
      const below = vh - r.bottom - 12, above = r.top - 12 - 64;
      const up = below < 220 && above > below;
      const maxH = Math.min(320, Math.max(160, up ? above : below));
      const w = Math.max(r.width, Math.min(260, vw - 24));
      const left = Math.min(Math.max(12, r.left), vw - w - 12);
      list.style.cssText = `left:${left}px;width:${w}px;max-height:${maxH}px;` +
        (up ? `bottom:${vh - r.top + 6}px;top:auto;` : `top:${r.bottom + 6}px;bottom:auto;`);
      list.classList.toggle('is-up', up);
    }
    function open() {
      if (cselOpen && cselOpen !== api) cselOpen.close(false);
      if (!list.hidden) return;
      cselOpen = api;
      list.hidden = false;
      place();
      btn.setAttribute('aria-expanded', 'true');
      wrap.classList.add('is-open');
      requestAnimationFrame(() => list.classList.add('is-on'));
      setActive(Math.max(0, sel.selectedIndex));
      window.addEventListener('scroll', place, { passive: true });
      window.addEventListener('resize', place);
    }
    function close(focus = true) {
      if (list.hidden) return;
      cselOpen = null;
      list.classList.remove('is-on');
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-activedescendant');
      wrap.classList.remove('is-open');
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
      const done = () => { if (!list.classList.contains('is-on')) list.hidden = true; };
      if (reduce.matches) done(); else setTimeout(done, 140);
      if (focus) btn.focus();
    }
    function choose(i) {
      if (i !== sel.selectedIndex) {
        sel.selectedIndex = i;
        sync();
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      close();
    }
    const api = { close, list, btn };
    btn.addEventListener('click', () => (list.hidden ? open() : close()));
    btn.addEventListener('keydown', e => {
      const isOpen = !list.hidden;
      const k = e.key;
      if (!isOpen) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(k)) {
          e.preventDefault(); open();
          if (k === 'Home') setActive(0); if (k === 'End') setActive(sel.options.length - 1);
        }
        return;
      }
      if (k === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (k === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (k === 'Home' || k === 'PageUp') { e.preventDefault(); setActive(0); }
      else if (k === 'End' || k === 'PageDown') { e.preventDefault(); setActive(sel.options.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(active); }
      else if (k === 'Escape') { e.preventDefault(); close(); }
      else if (k === 'Tab') { choose(active); }
      else if (k.length === 1) {
        clearTimeout(typedT); typed += k.toLowerCase(); typedT = setTimeout(() => { typed = ''; }, 600);
        const i = [...sel.options].findIndex(o => o.textContent.trim().toLowerCase().startsWith(typed));
        if (i >= 0) setActive(i);
      }
    });
    list.addEventListener('pointermove', e => { const li = e.target.closest('li'); if (li) setActive(+li.dataset.i, false); });
    list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) choose(+li.dataset.i); });
    list.addEventListener('mousedown', e => e.preventDefault()); // el foco se queda en el botón
    build();
    return api;
  }
  document.addEventListener('pointerdown', e => {
    if (cselOpen && !cselOpen.list.contains(e.target) && !cselOpen.btn.contains(e.target)) cselOpen.close(false);
  });
  $$('select[data-csel]').forEach(enhanceSelect);

  const people = $('#people'), people2 = $('#people2'), arrival = $('#arrival');
  let peopleVal = '';
  try { peopleVal = sessionStorage.getItem('cdp-people') || ''; } catch (e) {}

  function peopleOptions(withPlaceholder) {
    const u = UI[lang];
    const opts = [];
    opts.push(`<option value="">${withPlaceholder ? u.ask : u.choose}</option>`);
    for (let i = 1; i <= 5; i++) opts.push(`<option value="${i}">${i} ${i === 1 ? u.people1 : u.peopleN}</option>`);
    opts.push(`<option value="5-10">${u.r5}</option>`, `<option value="10-20">${u.r10}</option>`);
    return opts.join('');
  }
  function fillPeople() {
    people.innerHTML = peopleOptions(true);
    people2.innerHTML = peopleOptions(false);
    people.value = people2.value = peopleVal;
  }
  function onPeople(e) {
    peopleVal = e.target.value;
    people.value = people2.value = peopleVal;
    try { sessionStorage.setItem('cdp-people', peopleVal); } catch (err) {}
    renderOrder();
  }
  people.addEventListener('change', onPeople);
  people2.addEventListener('change', onPeople);

  // Horario: L-V 10:00-20:00, S-D 9:00-20:00. Última llegada 19:30.
  const OPEN = d => (d === 0 || d === 6) ? 9 * 60 : 10 * 60;
  const LAST = 19 * 60 + 30;
  function fmtTime(min) {
    const h = Math.floor(min / 60), m = min % 60;
    const h12 = ((h + 11) % 12) + 1;
    const suf = lang === 'en' ? (h < 12 ? 'a.m.' : 'p.m.') : (h < 12 ? 'a. m.' : 'p. m.');
    return `${h12}:${String(m).padStart(2, '0')} ${suf}`;
  }
  let arrivalVal = '';
  function fillArrival() {
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    let day = now.getDay();
    let label = UI[lang].today;
    let start = Math.max(OPEN(day), Math.ceil((nowMin + 30) / 30) * 30);
    if (start > LAST) { day = (day + 1) % 7; label = UI[lang].tomorrow; start = OPEN(day); }
    const opts = [`<option value="">${UI[lang].choose}</option>`];
    for (let m = start; m <= LAST; m += 30) {
      const txt = `${label} · ${fmtTime(m)}`;
      opts.push(`<option value="${label === UI[lang].today ? 't' : 'm'}${m}">${txt}</option>`);
    }
    arrival.innerHTML = opts.join('');
    if ([...arrival.options].some(o => o.value === arrivalVal)) arrival.value = arrivalVal; else arrivalVal = arrival.value = '';
  }
  arrival.addEventListener('change', () => { arrivalVal = arrival.value; renderOrder(); });
  ['cname', 'notes'].forEach(id => $('#' + id).addEventListener('input', renderOrder));

  /* ---------------- Resumen + mensaje ---------------- */
  const ticket = $('#ticket'), send = $('#sendBtn');
  const TK = {
    es: { order: 'Orden para el restaurante', empty: 'Aún no hay platillos. Toque + en el menú y aparecerán aquí.',
          sub: 'Subtotal', tip: 'Propina (10%)', total: 'Total', people: 'Personas', arrival: 'Llegada',
          name: 'Nombre', notes: 'Indicaciones', none: '—', thanks: '¡Gracias por su preferencia!', place: 'Malecón · Puerto de La Libertad' },
    en: { order: 'Order for the restaurant', empty: 'No dishes yet. Tap + on the menu and they will show up here.',
          sub: 'Subtotal', tip: 'Tip (10%)', total: 'Total', people: 'People', arrival: 'Arrival',
          name: 'Name', notes: 'Notes', none: '—', thanks: 'Thank you for choosing us!', place: 'Boardwalk · Puerto de La Libertad' }
  };
  let prevKeys = null;
  const bar = $('#orderbar');

  const MSG = {
    es: { hi: `¡Hola, ${BIZ}! Quisiera hacer esta orden:`, sub: 'Subtotal', tip: 'Propina (10%)', total: 'Total aprox.',
          people: 'Personas', arrival: 'Llegada', name: 'Nombre', notes: 'Indicaciones', asap: 'Lo antes posible',
          today: 'hoy', tomorrow: 'mañana', at: 'a las', am: 'a. m.', pm: 'p. m.', r5: 'entre 5 y 10', r10: 'entre 10 y 20',
          from: 'Enviado desde la página web.' },
    en: { hi: `Hello, ${BIZ}! I would like to place this order:`, sub: 'Subtotal', tip: 'Tip (10%)', total: 'Approx. total',
          people: 'People', arrival: 'Arrival', name: 'Name', notes: 'Notes', asap: 'As soon as possible',
          today: 'today', tomorrow: 'tomorrow', at: 'at', am: 'a.m.', pm: 'p.m.', r5: '5 to 10', r10: '10 to 20',
          from: 'Sent from the website.' }
  };
  function arrivalText(l) {
    const w = MSG[l];
    if (!arrivalVal) return '';
    const day = arrivalVal[0] === 't' ? w.today : w.tomorrow;
    const min = parseInt(arrivalVal.slice(1), 10);
    const h = Math.floor(min / 60), m = min % 60;
    return `${day} ${w.at} ${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? w.am : w.pm}`;
  }
  function peopleText(l) {
    if (!peopleVal) return '';
    if (peopleVal === '5-10') return MSG[l].r5;
    if (peopleVal === '10-20') return MSG[l].r10;
    return peopleVal;
  }

  // l = idioma del texto. Al restaurante siempre se envía en español ('es');
  // la vista previa se muestra en el idioma que eligió el cliente.
  function buildMessage(keys, sub, l) {
    const w = MSG[l];
    const tip = sub * 0.10;
    const L = [];
    L.push(w.hi);
    L.push('');
    keys.forEach(k => L.push(`• ${cart[k]} × ${lineName(k, l)} — ${money(index[k].price * cart[k])}`));
    L.push('');
    L.push(`${w.sub}: ${money(sub)}`);
    L.push(`${w.tip}: ${money(tip)}`);
    L.push(`${w.total}: ${money(sub + tip)}`);
    L.push('');
    if (peopleText(l)) L.push(`👥 ${w.people}: ${peopleText(l)}`);
    if (arrivalVal) L.push(`🕐 ${w.arrival}: ${arrivalText(l)}`);
    const nm = $('#cname').value.trim();
    if (nm) L.push(`🙋 ${w.name}: ${nm}`);
    const notes = $('#notes').value.trim();
    if (notes) L.push(`${w.notes}: ${notes}`);
    if (lang === 'en' && l === 'es') L.push('El cliente habla inglés.');
    L.push('');
    L.push(w.from);
    return L.join('\n');
  }

  function renderOrder() {
    const keys = Object.keys(cart).filter(k => cart[k] > 0);
    const count = keys.reduce((s, k) => s + cart[k], 0);
    const sub = keys.reduce((s, k) => s + index[k].price * cart[k], 0);
    const w = TK[lang];
    const now = new Date();
    const date = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const nm = $('#cname').value.trim(), notes = $('#notes').value.trim();
    const row = (icon, label, val) => `<li><svg aria-hidden="true"><use href="#${icon}"/></svg><span>${label}</span><b>${esc(val || w.none)}</b></li>`;
    ticket.innerHTML = `
      <div class="tk-head">
        <img src="img/barco-96.webp" width="44" height="44" alt="">
        <p class="tk-brand">Ceviches del Pacífico</p>
        <p class="tk-place">${w.place}</p>
      </div>
      <p class="tk-meta"><span>${w.order}</span><span>${date} · ${fmtTime(now.getHours() * 60 + now.getMinutes())}</span></p>
      ${keys.length ? `<ul class="tk-items">${keys.map(k => `<li data-k="${esc(k)}"><span class="tk-q">${cart[k]}×</span><span class="tk-n">${esc(lineName(k))}</span><span class="tk-p">${money(index[k].price * cart[k])}</span></li>`).join('')}</ul>`
                    : `<p class="tk-empty">${w.empty}</p>`}
      <dl class="tk-tot">
        <div><dt>${w.sub}</dt><dd>${money(sub)}</dd></div>
        <div><dt>${w.tip}</dt><dd>${money(sub * 0.1)}</dd></div>
        <div class="tk-total"><dt>${w.total}</dt><dd>${money(sub * 1.1)}</dd></div>
      </dl>
      <ul class="tk-info">
        ${row('i-user', w.people, peopleText(lang))}
        ${row('i-clock', w.arrival, arrivalVal && arrival.selectedIndex > 0 ? arrival.options[arrival.selectedIndex].textContent : '')}
        ${row('i-raise', w.name, nm)}
        ${notes ? row('i-note', w.notes, notes) : ''}
      </ul>
      <p class="tk-thanks">${w.thanks}</p>
      ${lang === 'en' ? '<p class="tk-note">The restaurant receives this order in Spanish.</p>' : ''}
      <div class="tk-code" aria-hidden="true"></div>`;
    ticket.classList.toggle('is-empty', !keys.length);
    // Impresión: el ticket sale de la ranura al agregar el primer platillo;
    // cada platillo nuevo se resalta un momento.
    if (prevKeys) {
      if (keys.length && !prevKeys.length) {
        ticket.classList.remove('is-printing'); void ticket.offsetWidth; ticket.classList.add('is-printing');
      }
      keys.filter(k => !prevKeys.includes(k) || false).forEach(k => {
        const li = ticket.querySelector(`li[data-k="${CSS.escape(k)}"]`); if (li) li.classList.add('is-new');
      });
    }
    prevKeys = keys;
    if (keys.length) {
      send.href = `https://wa.me/${WA}?text=${encodeURIComponent(buildMessage(keys, sub, 'es'))}`;
      send.removeAttribute('aria-disabled');
    } else {
      send.href = `https://wa.me/${WA}`;
      send.setAttribute('aria-disabled', 'true');
    }
    $('#obCount').textContent = count;
    $('#obTotal').textContent = money(sub);
    updateBar();
  }
  ticket.addEventListener('animationend', e => { if (e.target === ticket) ticket.classList.remove('is-printing'); });

  /* Barra de orden: visible con platillos, oculta cuando el resumen está en pantalla */
  let orderVisible = false;
  function updateBar() {
    const has = Object.keys(cart).length > 0;
    const on = has && !orderVisible && !document.body.classList.contains('drawer-open');
    bar.classList.toggle('on', on);
    bar.setAttribute('aria-hidden', String(!on));
    bar.tabIndex = on ? 0 : -1;
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { orderVisible = e.isIntersecting; updateBar(); }, { threshold: 0.15 }).observe($('#orden'));
  }

  /* Toast breve */
  let toastT;
  const toastEl = $('#toast');
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 1600);
  }

  /* ---------------- Horario: hoy ---------------- */
  function markToday() {
    const now = new Date(), d = now.getDay(), min = now.getHours() * 60 + now.getMinutes();
    const CLOSE = 20 * 60;
    const N = lang === 'en'
      ? { open: 'Open now · closes at 8 p.m.', soon: o => `Opens today at ${o}`, closed: 'Closed now · see you tomorrow' }
      : { open: 'Abierto ahora · cierra a las 8 p. m.', soon: o => `Abre hoy a las ${o}`, closed: 'Cerrado ahora · le esperamos mañana' };
    $$('#hours > div').forEach(row => {
      const days = row.dataset.days.split(',').map(Number);
      const on = days.includes(d);
      row.classList.toggle('today', on);
      if (on) row.setAttribute('data-today', UI[lang].today); else row.removeAttribute('data-today');
      const st = row.querySelector('.hrow__now');
      const open = +row.dataset.open;
      st.className = 'hrow__now';
      if (!on) { st.textContent = ''; return; }
      if (min >= open && min < CLOSE) { st.textContent = N.open; st.classList.add('is-open'); }
      else if (min < open) { st.textContent = N.soon(fmtTime(open)); }
      else { st.textContent = N.closed; st.classList.add('is-closed'); }
    });
  }

  /* ---------------- Encabezado + navegación ---------------- */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['menu', 'experiencia', 'opiniones', 'ubicacion'].forEach(id => io.observe(document.getElementById(id)));
  }

  /* ---------------- Menú lateral ---------------- */
  const drawer = $('#drawer'), panel = $('.drawer__panel', drawer), menuBtn = $('#menuBtn');
  let lastFocus = null, closeT;
  function openDrawer() {
    clearTimeout(closeT);
    lastFocus = document.activeElement;
    drawer.classList.remove('is-closing');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    document.documentElement.style.overflow = 'hidden';
    updateBar();
    setTimeout(() => panel.focus(), 50);
  }
  function closeDrawer(restore = true) {
    drawer.classList.add('is-closing');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
    document.documentElement.style.overflow = '';
    closeT = setTimeout(() => drawer.classList.remove('is-closing'), 260);
    updateBar();
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  menuBtn.addEventListener('click', openDrawer);
  // Logo del menú lateral: cierra y vuelve al inicio (el encabezado es fijo, así que el ancla sola no desplaza)
  $('.drawer__home', drawer).addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    closeDrawer(false);
    window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  });
  drawer.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDrawer(!e.target.closest('a')); });
  document.addEventListener('keydown', e => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') {
      const f = $$('a, button', panel);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', m => { if (m.matches && drawer.classList.contains('is-open')) closeDrawer(false); });

  /* Botón deshabilitado: explicar por qué */
  send.addEventListener('click', e => {
    if (send.getAttribute('aria-disabled') === 'true') { e.preventDefault(); toast(t('order.empty')); }
  });

  /* ---------------- Video de portada ----------------
     Carga diferida: el póster pinta al instante; el video empieza a bajar cuando
     la página ya cargó y se transmite mientras se reproduce (faststart).
     Con ahorro de datos, red 2G o movimiento reducido queda el póster. */
  const video = $('#heroVideo');
  if (video) {
    // Siempre se reproduce solo (silenciado, en loop) y se pausa fuera de pantalla para ahorrar batería.
    let loaded = false, visible = true;
    const play = () => { const pr = video.play(); if (pr) pr.catch(() => {}); };
    const start = () => {
      if (loaded) return;
      loaded = true;
      // Celular: versión de 540 px (3.5 MB). Computadora: 720 px (6.6 MB).
      const movil = window.matchMedia('(max-width: 1023px)').matches;
      $$('source[data-src]', video).forEach(el => { el.setAttribute('src', (movil && el.dataset.srcMovil) || el.dataset.src); });
      video.preload = 'auto';
      video.load();
      if (visible) play();
    };
    const idle = window.requestIdleCallback || (fn => setTimeout(fn, 600));
    if (document.readyState === 'complete') idle(start); else window.addEventListener('load', () => idle(start), { once: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (!loaded) return;
        if (visible) play(); else video.pause();
      }, { threshold: 0.1 }).observe(video);
    }
    document.addEventListener('visibilitychange', () => {
      if (!loaded) return;
      if (document.hidden) video.pause(); else if (visible) play();
    });
  }

  /* ---------------- Entrada sutil de las imágenes ----------------
     Cada foto aparece con un fundido, un leve enfoque y un pequeño acercamiento
     cuando entra en pantalla (y ya cargó). Siempre activo, como pidió el cliente. */
  if ('IntersectionObserver' in window) {
    const pics = $$('main img, .foot__logo').filter(img =>
      !img.closest('.hero') && !img.classList.contains('deco') && !img.classList.contains('mt-ico'));
    const show = img => requestAnimationFrame(() => {
      img.classList.add('img-in');
      // al terminar se quitan las clases para no interferir con otros efectos (hover, parallax)
      setTimeout(() => img.classList.remove('img-pre', 'img-in'), 1100);
    });
    const ioImg = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const img = e.target; ioImg.unobserve(img);
      if (img.complete && img.naturalWidth) show(img);
      else { img.addEventListener('load', () => show(img), { once: true }); img.addEventListener('error', () => show(img), { once: true }); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
    pics.forEach(img => { img.classList.add('img-pre'); ioImg.observe(img); });
  }

  /* ---------------- Aparición al hacer scroll ---------------- */
  $$('[data-reveal-group]').forEach(g => [...g.children].forEach((c, i) => {
    c.setAttribute('data-reveal', '');
    c.style.setProperty('--d', `${i * 90}ms`);
  }));
  if (!reduce.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-on');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    $$('[data-reveal]').forEach(el => io.observe(el));
  }

  /* ---------------- Parallax ----------------
     Solo transform (sin reflujo), un cálculo por cuadro y nada con "reducir movimiento". */
  /* Pescadito y barquito del título del menú: bajan con el desliz desde la foto
     de arriba hasta su lugar junto a "Menú".
     - El pez nada en S: se voltea hacia donde va y se inclina siguiendo la curva.
     - El barco baja dando bordadas (zigzag), escorándose y meciéndose con las olas.
     Al llegar se quedan quietos; nunca cruzan sobre el título. */
  const swim = $$('[data-swim]');
  if (swim.length) {
    let t2 = false;
    const ease = t => 1 - Math.pow(1 - t, 3);
    // Posición del recorrido para un avance p (0 arriba, 1 en su lugar)
    const path = (kind, dir, p, D, W) => {
      const r = 1 - ease(p);                       // lo que falta por recorrer
      const y = -r * D;
      let x;
      // ligeramente hacia el centro al salir, para no cortarse en el borde de la pantalla
      if (kind === 'fish') x = -dir * r * W * 0.35 + Math.sin(r * Math.PI * 3) * W * 0.8 * r;
      else x = -dir * r * W * 0.35 + (2 / Math.PI) * Math.asin(Math.sin(r * Math.PI * 2)) * W * 0.8 * r;
      return [x, y];
    };
    const go = () => {
      t2 = false;
      // Siempre activo (como el video): el cliente pidió verlo aunque el equipo tenga "reducir movimiento"
      const vh = window.innerHeight, vw = window.innerWidth;
      // Punto de salida: el borde superior de la foto de la portada (teléfono)
      // o la parte baja de la portada (computadora). Así se ven desde el inicio.
      const photo = $('.hero__photo'), hero = $('.hero');
      const start = photo && photo.offsetHeight
        ? photo.getBoundingClientRect().top + window.scrollY + 24
        : hero.getBoundingClientRect().bottom + window.scrollY - 190;
      // que se vean completos al abrir la página, sin tocar los botones de la portada
      const acts = $('.hero__actions');
      const actsBottom = acts ? acts.getBoundingClientRect().bottom + window.scrollY : 0;
      const startTop = Math.min(start, Math.max(actsBottom + 12, vh - 88));
      const W = Math.min(64, vw * 0.1);
      swim.forEach(el => {
        const box = el.parentElement.getBoundingClientRect();
        const rest = box.top + window.scrollY;     // lugar final, junto a "Menú"
        const D = Math.max(0, rest - startTop);
        if (box.bottom < -60) return;
        // p = 0 cuando el título entra por abajo; 1 cuando llega al 40 % de la pantalla
        // p = 0 arriba del todo; 1 cuando "Menú" llega al 40 % de la pantalla
        const end = Math.max(1, rest - vh * 0.4);
        const p = Math.max(0, Math.min(1, window.scrollY / end));
        const dir = +el.dataset.swim;              // -1 pez (izquierda), 1 barco (derecha)
        const kind = dir < 0 ? 'fish' : 'boat';
        const [x, y] = path(kind, dir, p, D, W);
        const [x2, y2] = path(kind, dir, Math.min(1, p + 0.015), D, W);
        const dx = x2 - x, dy = y2 - y, r = 1 - ease(p);
        let flip = 1, rot = 0;
        if (kind === 'fish') {
          // mira hacia donde nada; inclinación según la curva, limitada
          flip = dx < -0.05 ? -1 : 1;
          const ang = Math.atan2(dy, Math.abs(dx) + 0.001) * 180 / Math.PI;
          rot = flip * Math.max(-38, Math.min(38, ang * 0.6)) * Math.min(1, r * 4);
        } else {
          // escora contra el rumbo y se mece con las olas
          flip = dx < -0.05 ? -1 : 1;
          rot = (Math.max(-14, Math.min(14, -dx * 3)) + Math.sin(p * Math.PI * 7) * 7) * Math.min(1, r * 4);
        }
        el.style.setProperty('--sx', `${x.toFixed(1)}px`);
        el.style.setProperty('--sy', `${y.toFixed(1)}px`);
        el.style.setProperty('--sr', `${rot.toFixed(1)}deg`);
        el.style.setProperty('--sf', r < 0.02 ? 1 : flip);
      });
    };
    const rq = () => { if (!t2) { t2 = true; requestAnimationFrame(go); } };
    window.addEventListener('scroll', rq, { passive: true });
    window.addEventListener('resize', rq);
    go();
  }

  /* Rueda y cóctel: al inicio flotan a los lados del título "Ceviches del Pacífico,
     frente al mar"; al deslizar bajan meciéndose (en zigzag) hasta quedar junto a
     "El malecón y sus alrededores". Siempre activos. */
  const trav = $$('[data-travel]');
  const fromTitle = $('#exp-title');
  if (trav.length && fromTitle) {
    let t4 = false;
    const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const textBox = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
    const tr = () => {
      t4 = false;
      const vh = window.innerHeight, vw = window.innerWidth, sy = window.scrollY;
      const f = textBox(fromTitle);
      const fTop = f.top + sy;
      trav.forEach(el => {
        const slot = el.parentElement.getBoundingClientRect();
        const sTop = slot.top + sy;
        const dir = +el.dataset.travel;           // -1 izquierda (rueda), 1 derecha (cóctel)
        const gap = vw < 1024 ? 10 : 28;
        let startX = dir < 0 ? f.left - gap - slot.width : f.right + gap;
        startX = Math.max(6, Math.min(vw - slot.width - 6, startX));
        const startY = fTop + f.height / 2 - slot.height / 2;
        const dx0 = startX - slot.left, dy0 = startY - sTop;
        const begin = fTop - vh * 0.35, end = sTop - vh * 0.45;
        const p = Math.max(0, Math.min(1, (sy - begin) / Math.max(1, end - begin)));
        const e = easeIO(p), r = 1 - e, bump = Math.sin(p * Math.PI);
        // flotan: sin vaivén lateral, solo un leve sube-baja mientras viajan
        const bob = Math.sin(p * Math.PI * 3) * 6 * bump;
        const rot = Math.sin(p * Math.PI) * 2 * dir;
        el._t = [dx0 * r, dy0 * r + bob, rot];
        if (!el._c) el._c = el._t.slice();
      });
      if (!glide) glide = requestAnimationFrame(step4);
    };
    // las posiciones siguen al desliz con retardo para que el movimiento sea lento y suave
    let glide = 0;
    const step4 = () => {
      glide = 0;
      let moving = false;
      trav.forEach(el => {
        if (!el._t) return;
        for (let i = 0; i < 3; i++) {
          const d = el._t[i] - el._c[i];
          el._c[i] = Math.abs(d) < 0.05 ? el._t[i] : el._c[i] + d * 0.06;
          if (el._c[i] !== el._t[i]) moving = true;
        }
        el.style.setProperty('--fx', `${el._c[0].toFixed(2)}px`);
        el.style.setProperty('--fy', `${el._c[1].toFixed(2)}px`);
        el.style.setProperty('--fr', `${el._c[2].toFixed(2)}deg`);
      });
      if (moving) glide = requestAnimationFrame(step4);
    };
    const rt = () => { if (!t4) { t4 = true; requestAnimationFrame(tr); } };
    window.addEventListener('scroll', rt, { passive: true });
    window.addEventListener('resize', rt);
    window.addEventListener('load', rt);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rt);
    tr();
  }

  const px = $$('[data-parallax]');
  if (px.length) {
    let tick = false;
    const run = () => {
      tick = false;
      const vh = window.innerHeight;
      if (reduce.matches) { px.forEach(el => el.style.removeProperty('--py')); return; }
      px.forEach(el => {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) return;
        // Decoraciones: se miden desde su propio centro (quedan en su sitio cuando están a media pantalla).
        const center = el.classList.contains('deco') ? box.top + el.offsetTop + el.offsetHeight / 2 : box.top + box.height / 2;
        let y = -(center - vh / 2) * parseFloat(el.dataset.parallax);
        if (el.tagName === 'IMG' && !el.classList.contains('deco') && !el.classList.contains('mt-ico')) {
          const room = box.height * 0.06; // la foto va escalada 1.12: 6% de margen por lado
          y = Math.max(-room, Math.min(room, y));
        }
        el.style.setProperty('--py', `${y.toFixed(1)}px`);
      });
    };
    const req = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    if (reduce.addEventListener) reduce.addEventListener('change', req);
    run();
  }

  applyLang();
})();
