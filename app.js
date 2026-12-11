/*
==========================================================================
  Engineered by Studio Mogli — https://studiomogli.com
  Project: Taxi vip - Transfer Aeropuerto × Cielo del Desierto
  Core Runtime: Auto-Detected i18n, Portal Pickers, 9-Excursion Renderer,
                Verified Reviews & Dual-Language WhatsApp Routing
==========================================================================
*/
window.StudioMogli = (function () {
  'use strict';

  try {
    console.log(
      '%c STUDIO MOGLI %c Engineered for Taxi vip × Cielo del Desierto — https://studiomogli.com ',
      'background:#121110;color:#E8A863;font-weight:700;padding:4px 8px;border-radius:4px 0 0 4px;',
      'background:#F6F2EC;color:#121110;padding:4px 8px;border:1px solid #E2D9CE;border-radius:0 4px 4px 0;'
    );
  } catch (_) {}

  const WHATSAPP_NUMBER = '56932680150';
  const WHATSAPP_BASE = 'https://wa.me/' + WHATSAPP_NUMBER;
  const MAPS_URL = 'https://maps.app.goo.gl/YY42E9zdW35jjWNeA';
  const STORAGE_KEY = 'atacama_taxivip_lang';
  const DRIVER_LANG = 'es';

  const SPANISH_TIMEZONES = new Set([
    'America/Santiago',
    'Pacific/Easter',
    'America/Punta_Arenas',
    'America/Argentina/Buenos_Aires',
    'America/Lima',
    'America/La_Paz',
    'America/Bogota',
    'America/Mexico_City',
    'Europe/Madrid',
    'America/Santo_Domingo',
    'America/Montevideo',
    'America/Asuncion',
    'America/Guayaquil',
    'America/Caracas',
    'America/Panama',
    'America/Costa_Rica',
    'America/Guatemala',
    'America/El_Salvador',
    'America/Tegucigalpa',
    'America/Managua',
    'America/Havana',
    'America/Puerto_Rico',
    'Atlantic/Canary'
  ]);

  /* Built-In Spanish Safety Fallback (if lang-es.js is absent) */
  const DRIVER_FALLBACK_ES = {
    calendar: {
      shortMonths: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
    },
    routes: {
      cjc_to_spa: { full: 'Aeropuerto de Calama (CJC) → San Pedro de Atacama ($90.000 CLP)' },
      spa_to_cjc: { full: 'San Pedro de Atacama → Aeropuerto de Calama (CJC) ($90.000 CLP)' },
      round_trip: { full: 'Ida y Vuelta Aeropuerto de Calama (CJC ↔ San Pedro) ($180.000 CLP)' },
      private_tour: { full: 'Excursión Privada en San Pedro de Atacama (Cielo del Desierto)' },
      balloon: { full: 'Experiencia en Globos Aerostáticos ($300.000 CLP por persona)' }
    },
    pax: {
      '1-2': { label: '1–2 Pasajeros', meta: 'Sedán Privado' },
      '3-4': { label: '3–4 Pasajeros', meta: 'Sedán Privado' },
      '5+': { label: '5+ Pasajeros', meta: 'Consulta para Grupo' }
    },
    wa: {
      general: '¡Hola Edson! Quisiera consultar disponibilidad con Taxi vip / Cielo del Desierto en San Pedro de Atacama.',
      vehicle: '¡Hola Edson! Quisiera reservar su sedán privado (Nissan Versa, 1–4 pasajeros) en San Pedro de Atacama.',
      group: '¡Hola Edson! Viajamos en un grupo de 5 o más personas. ¿Podría indicarme opciones para coordinar nuestro traslado o tour?',
      balloon: '¡Hola Edson! Quisiera reservar la Experiencia en Globos Aerostáticos ($300.000 CLP por persona, vuelo de 45 min a 1 hora) en San Pedro de Atacama.',
      routeIntro: '¡Hola Edson! Quisiera reservar un servicio privado:\n• Servicio: ',
      tourIntro: '¡Hola Edson! Quisiera reservar esta excursión privada con Cielo del Desierto:\n• Excursión: ',
      tourRateLabel: 'Tarifa publicada',
      localIntro: '¡Hola Edson! Quisiera coordinar un traslado local en San Pedro de Atacama hacia/desde: ',
      quoteIntro: '¡Hola Edson! Quisiera coordinar y reservar:',
      quoteRoute: 'Servicio / Ruta',
      quotePax: 'Pasajeros',
      quoteDate: 'Fecha',
      destinations: {
        'San Pedro Centro': 'San Pedro Centro',
        'Camino a Quitor': 'Camino a Quitor',
        'Hot Air Balloon Zone': 'Zona de Globos Aerostáticos',
        'Outer Hotels & Lodges': 'Hoteles y Lodges en las Afueras'
      }
    }
  };

  const ROUTE_META = [
    { id: 'cjc_to_spa', code: 'CJC→SPA' },
    { id: 'spa_to_cjc', code: 'SPA→CJC' },
    { id: 'round_trip', code: 'CJC↔SPA' },
    { id: 'private_tour', code: 'TOURS' },
    { id: 'balloon', code: 'GLOBO' }
  ];

  const PAX_META = [
    { id: '1-2', badge: '1–2' },
    { id: '3-4', badge: '3–4' },
    { id: '5+', badge: '5+' }
  ];

  /* Runtime State */
  let availableLangs = [];
  let currentLang = 'es';
  let activePicker = null;
  let selectedRoute = 'cjc_to_spa';
  let selectedPax = '1-2';
  let selectedDate = null;

  /* Local-Timezone Midnight Reference */
  const todayLocal = (function () {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  })();
  let calViewYear = todayLocal.getFullYear();
  let calViewMonth = todayLocal.getMonth();

  /* Helpers */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLangRegistry() {
    return window.SM_LANGS && typeof window.SM_LANGS === 'object' ? window.SM_LANGS : {};
  }

  function getPack(lang) {
    const reg = getLangRegistry();
    return reg[lang] || reg[availableLangs[0]] || null;
  }

  function getDriverPack() {
    const reg = getLangRegistry();
    return reg[DRIVER_LANG] || DRIVER_FALLBACK_ES;
  }

  /* Storage & Auto-Language Detection */
  function getStoredLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved && availableLangs.indexOf(saved) !== -1 ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function saveStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function detectInitialLanguage() {
    const saved = getStoredLang();
    if (saved) return saved;

    try {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ''];

      for (let i = 0; i < langs.length; i++) {
        const prefix = String(langs[i] || '').trim().toLowerCase().slice(0, 2);
        if (prefix && availableLangs.indexOf(prefix) !== -1) {
          return prefix;
        }
      }
    } catch (_) {}

    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && SPANISH_TIMEZONES.has(tz) && availableLangs.indexOf('es') !== -1) {
        return 'es';
      }
    } catch (_) {}

    if (availableLangs.indexOf('en') !== -1) return 'en';
    return availableLangs[0] || 'es';
  }

  /* Auto-Detected Language Switcher Wiring */
  function initLanguageSwitcher() {
    const reg = getLangRegistry();
    availableLangs = Object.keys(reg).filter(function (code) {
      return reg[code] && typeof reg[code] === 'object' && reg[code].ui;
    });

    const switcher = document.getElementById('lang-switcher');
    if (!switcher) return;

    const existingMap = {};
    switcher.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const code = btn.getAttribute('data-lang-btn');
      existingMap[code] = btn;
      if (availableLangs.indexOf(code) !== -1) {
        btn.hidden = false;
        btn.textContent = (reg[code].label || code).toUpperCase();
        btn.addEventListener('click', function () {
          setLanguage(code, true);
        });
      } else {
        btn.hidden = true;
      }
    });

    /* Auto-append buttons for any newly dropped lang-<code>.js not hardcoded in HTML */
    availableLangs.forEach(function (code) {
      if (existingMap[code]) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-lang-' + code;
      btn.setAttribute('data-lang-btn', code);
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = (reg[code].label || code).toUpperCase();
      btn.addEventListener('click', function () {
        setLanguage(code, true);
      });
      switcher.appendChild(btn);
    });

    switcher.hidden = availableLangs.length < 2;
  }

  /* Silent Dual-Language WhatsApp Routing (Client Language + Spanish for Edson) */
  function formatWhatsAppMessage(clientText, spanishText, lang) {
    if (lang === DRIVER_LANG || !spanishText || clientText === spanishText) {
      return spanishText || clientText;
    }
    return clientText + '\n\n--- [Español]\n' + spanishText;
  }

  function buildWaUrl(message) {
    return WHATSAPP_BASE + '?text=' + encodeURIComponent(message);
  }

  function formatLocalizedDate(dateObj, pack, langCode) {
    const shortMonths = (pack && pack.calendar && pack.calendar.shortMonths) || DRIVER_FALLBACK_ES.calendar.shortMonths;
    const m = shortMonths[dateObj.getMonth()];
    const d = dateObj.getDate();
    const y = dateObj.getFullYear();
    return langCode === 'en' ? m + ' ' + d + ', ' + y : d + ' ' + m + ' ' + y;
  }

  function formatLocalKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getRouteMessagePair(routeKey, pack, esPack) {
    const clientRoute = (pack.routes && pack.routes[routeKey]) || (esPack.routes && esPack.routes[routeKey]);
    const esRoute = (esPack.routes && esPack.routes[routeKey]) || DRIVER_FALLBACK_ES.routes.cjc_to_spa;
    return {
      client: (pack.wa.routeIntro || esPack.wa.routeIntro) + (clientRoute ? clientRoute.full : esRoute.full),
      es: esPack.wa.routeIntro + esRoute.full
    };
  }

  function updateAllWhatsAppLinks(lang) {
    const pack = getPack(lang);
    const esPack = getDriverPack();
    if (!pack || !pack.wa) return;

    document.querySelectorAll('[data-wa-type]').forEach(function (el) {
      const type = el.getAttribute('data-wa-type');
      let clientMsg = pack.wa.general;
      let esMsg = esPack.wa.general;

      if (type === 'route') {
        const key = el.getAttribute('data-wa-key') || 'cjc_to_spa';
        const pair = getRouteMessagePair(key, pack, esPack);
        clientMsg = pair.client;
        esMsg = pair.es;
      } else if (type === 'balloon') {
        clientMsg = pack.wa.balloon || DRIVER_FALLBACK_ES.wa.balloon;
        esMsg = esPack.wa.balloon || DRIVER_FALLBACK_ES.wa.balloon;
      } else if (type === 'vehicle') {
        clientMsg = pack.wa.vehicle;
        esMsg = esPack.wa.vehicle;
      } else if (type === 'group') {
        clientMsg = pack.wa.group;
        esMsg = esPack.wa.group;
      } else if (type === 'local') {
        const destKey = el.getAttribute('data-wa-dest') || 'San Pedro Centro';
        const clientDest = (pack.wa.destinations && pack.wa.destinations[destKey]) || destKey;
        const esDest = (esPack.wa.destinations && esPack.wa.destinations[destKey]) || destKey;
        clientMsg = pack.wa.localIntro + clientDest + '.';
        esMsg = esPack.wa.localIntro + esDest + '.';
      }

      el.setAttribute('href', buildWaUrl(formatWhatsAppMessage(clientMsg, esMsg, lang)));
    });
  }

  /* Portal Picker Renderers */
  function renderRoutePicker() {
    const pack = getPack(currentLang);
    const container = document.getElementById('route-options');
    const codeEl = document.getElementById('route-display-code');
    const textEl = document.getElementById('route-display-text');
    if (!pack || !pack.routes || !container) return;

    const activeMeta = ROUTE_META.find(function (m) { return m.id === selectedRoute; }) || ROUTE_META[0];
    const activeCopy = pack.routes[activeMeta.id] || pack.routes.cjc_to_spa;

    if (codeEl) codeEl.textContent = activeMeta.code;
    if (textEl && activeCopy) textEl.textContent = activeCopy.label;

    container.innerHTML = ROUTE_META.map(function (meta) {
      const copy = pack.routes[meta.id];
      if (!copy) return '';
      const isSelected = meta.id === selectedRoute;
      return (
        '<button type="button" role="option" aria-selected="' + isSelected + '" data-select-route="' + meta.id + '" class="sheet-option' + (isSelected ? ' is-selected' : '') + '">' +
          '<span class="sheet-option-main">' +
            '<span class="sheet-option-code">' + meta.code + '</span>' +
            '<span class="sheet-option-copy">' +
              '<span class="sheet-option-title">' + escapeHtml(copy.label) + '</span>' +
              '<span class="sheet-option-meta">' + escapeHtml(copy.meta) + '</span>' +
            '</span>' +
          '</span>' +
          '<span class="sheet-option-check" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>' +
          '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderPaxPicker() {
    const pack = getPack(currentLang);
    const container = document.getElementById('pax-options');
    const textEl = document.getElementById('pax-display-text');
    if (!pack || !pack.pax || !container) return;

    const activeMeta = PAX_META.find(function (m) { return m.id === selectedPax; }) || PAX_META[0];
    const activeCopy = pack.pax[activeMeta.id] || pack.pax['1-2'];

    if (textEl && activeCopy) textEl.textContent = activeCopy.label;

    container.innerHTML = PAX_META.map(function (meta) {
      const copy = pack.pax[meta.id];
      if (!copy) return '';
      const isSelected = meta.id === selectedPax;
      return (
        '<button type="button" role="option" aria-selected="' + isSelected + '" data-select-pax="' + meta.id + '" class="sheet-option' + (isSelected ? ' is-selected' : '') + '">' +
          '<span class="sheet-option-main">' +
            '<span class="sheet-option-code">' + meta.badge + '</span>' +
            '<span class="sheet-option-copy">' +
              '<span class="sheet-option-title">' + escapeHtml(copy.label) + '</span>' +
              '<span class="sheet-option-meta">' + escapeHtml(copy.meta) + '</span>' +
            '</span>' +
          '</span>' +
          '<span class="sheet-option-check" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>' +
          '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderDateDisplay() {
    const pack = getPack(currentLang);
    const el = document.getElementById('date-display-text');
    if (!pack || !pack.calendar || !el) return;

    if (selectedDate) {
      el.textContent = formatLocalizedDate(selectedDate, pack, currentLang);
      el.classList.remove('is-placeholder');
    } else {
      el.textContent = pack.calendar.placeholder;
      el.classList.add('is-placeholder');
    }
  }

  function renderCalendar() {
    const pack = getPack(currentLang);
    const labelEl = document.getElementById('cal-month-label');
    const prevBtn = document.getElementById('cal-prev');
    const weekdaysEl = document.getElementById('cal-weekdays');
    const daysEl = document.getElementById('cal-days');
    if (!pack || !pack.calendar || !daysEl) return;

    const cal = pack.calendar;
    if (labelEl) labelEl.textContent = cal.months[calViewMonth] + ' ' + calViewYear;

    const isCurrentMonth = calViewYear === todayLocal.getFullYear() && calViewMonth === todayLocal.getMonth();
    if (prevBtn) prevBtn.disabled = isCurrentMonth;

    if (weekdaysEl) {
      weekdaysEl.innerHTML = cal.weekdays.map(function (w) {
        return '<span class="cal-weekday">' + escapeHtml(w) + '</span>';
      }).join('');
    }

    const firstDay = new Date(calViewYear, calViewMonth, 1).getDay();
    const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
    const selectedKey = selectedDate ? formatLocalKey(selectedDate) : null;
    const todayKey = formatLocalKey(todayLocal);

    let html = '';
    for (let i = 0; i < firstDay; i++) {
      html += '<span class="cal-day-spacer"></span>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(calViewYear, calViewMonth, day);
      const cellKey = formatLocalKey(cellDate);
      const isPast = cellDate < todayLocal;
      const isToday = cellKey === todayKey;
      const isSelected = cellKey === selectedKey;

      let cls = 'cal-day';
      if (isSelected) cls += ' is-selected';
      else if (isToday) cls += ' is-today';

      html +=
        '<button type="button" class="' + cls + '"' +
        (isPast ? ' disabled' : ' data-cal-day="' + calViewYear + '-' + calViewMonth + '-' + day + '"') +
        ' aria-pressed="' + isSelected + '">' + day + '</button>';
    }

    daysEl.innerHTML = html;
  }

  /* 9 Official Private Excursions Grid Renderer (Cielo del Desierto) */
  function renderTours() {
    const pack = getPack(currentLang);
    const esPack = getDriverPack();
    const grid = document.getElementById('tours-grid');
    if (!grid) return;

    const list = pack && Array.isArray(pack.tours) ? pack.tours : [];
    const esList = esPack && Array.isArray(esPack.tours) ? esPack.tours : [];
    if (!list.length) {
      grid.innerHTML = '';
      return;
    }

    const ctaText = (pack.ui && pack.ui.tour_cta) || 'Book on WhatsApp';
    const clientIntro = (pack.wa && pack.wa.tourIntro) || DRIVER_FALLBACK_ES.wa.tourIntro;
    const clientRateLabel = (pack.wa && pack.wa.tourRateLabel) || DRIVER_FALLBACK_ES.wa.tourRateLabel;
    const esIntro = (esPack.wa && esPack.wa.tourIntro) || DRIVER_FALLBACK_ES.wa.tourIntro;
    const esRateLabel = (esPack.wa && esPack.wa.tourRateLabel) || DRIVER_FALLBACK_ES.wa.tourRateLabel;

    grid.innerHTML = list.map(function (tour, idx) {
      const esMatch = esList.find(function (item) { return item.id === tour.id; }) || esList[idx] || tour;

      const clientMsg =
        clientIntro + tour.name + '\n' +
        '• ' + clientRateLabel + ': ' + tour.price + ' (' + tour.inclusion + ')';

      const esMsg =
        esIntro + esMatch.name + '\n' +
        '• ' + esRateLabel + ': ' + esMatch.price + ' (' + esMatch.inclusion + ')';

      const href = buildWaUrl(formatWhatsAppMessage(clientMsg, esMsg, currentLang));
      const badgeHtml = tour.badge
        ? '<span class="tour-badge mono">' + escapeHtml(tour.badge) + '</span>'
        : '';

      return (
        '<article class="tour-card' + (tour.featured ? ' tour-card-featured' : '') + '">' +
          '<div>' +
            '<div class="tour-card-top">' +
              '<span class="tour-price mono">' + escapeHtml(tour.price) + '</span>' +
              badgeHtml +
            '</div>' +
            '<h3 class="tour-name">' + escapeHtml(tour.name) + '</h3>' +
            '<p class="tour-inclusion">' + escapeHtml(tour.inclusion) + '</p>' +
          '</div>' +
          '<a href="' + href + '" target="_blank" rel="noopener noreferrer" class="tour-cta">' +
            '<span>' + escapeHtml(ctaText) + '</span>' +
            '<span aria-hidden="true">→</span>' +
          '</a>' +
        '</article>'
      );
    }).join('');
  }

  /* Verified Google Reviews Rail Renderer */
  function renderReviews() {
    const pack = getPack(currentLang);
    const wrapper = document.getElementById('reviews-wrapper');
    const grid = document.getElementById('reviews-grid');
    if (!wrapper || !grid) return;

    const list = pack && Array.isArray(pack.reviews) ? pack.reviews : [];
    if (!list.length) {
      wrapper.hidden = true;
      grid.innerHTML = '';
      return;
    }

    const googleLabel = (pack.ui && pack.ui.rev_google_label) || 'Verified Google Review';
    const verifyLabel = (pack.ui && pack.ui.rev_verify) || 'Verify on Maps ↗';

    grid.innerHTML = list.map(function (rev) {
      const starsCount = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      const stars = '★'.repeat(starsCount);
      const tagHtml = rev.tag
        ? '<span class="review-tag mono">' + escapeHtml(rev.tag) + '</span>'
        : '';

      return (
        '<article class="review-card">' +
          '<div>' +
            '<div class="review-card-top">' +
              '<span class="review-stars" aria-label="' + starsCount + ' out of 5 stars">' + stars + '</span>' +
              tagHtml +
            '</div>' +
            '<blockquote class="review-quote">“' + escapeHtml(rev.text) + '”</blockquote>' +
          '</div>' +
          '<div class="review-footer">' +
            '<div>' +
              '<p class="review-author">' + escapeHtml(rev.author) + '</p>' +
              '<p class="review-source">' + escapeHtml(googleLabel) + '</p>' +
            '</div>' +
            '<a href="' + MAPS_URL + '" target="_blank" rel="noopener noreferrer" class="review-verify-link mono">' +
              escapeHtml(verifyLabel) +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    wrapper.hidden = false;
  }

  /* Portal Open / Close Lifecycle */
  function closeAllPickers(restoreFocus) {
    const previousPicker = activePicker;

    ['route', 'pax', 'date'].forEach(function (name) {
      const sheet = document.getElementById('sm-' + name + '-sheet');
      const trigger = document.getElementById('trigger-' + name);
      if (sheet) sheet.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });

    const backdrop = document.getElementById('sm-overlay-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');

    document.body.classList.remove('is-modal-open');
    activePicker = null;

    if (restoreFocus && previousPicker) {
      const trigger = document.getElementById('trigger-' + previousPicker);
      if (trigger) trigger.focus();
    }
  }

  function openPicker(name) {
    if (activePicker === name) {
      closeAllPickers(true);
      return;
    }

    closeAllPickers(false);

    const sheet = document.getElementById('sm-' + name + '-sheet');
    const trigger = document.getElementById('trigger-' + name);
    const backdrop = document.getElementById('sm-overlay-backdrop');
    if (!sheet || !trigger || !backdrop) return;

    if (name === 'date') {
      if (selectedDate) {
        calViewYear = selectedDate.getFullYear();
        calViewMonth = selectedDate.getMonth();
      } else {
        calViewYear = todayLocal.getFullYear();
        calViewMonth = todayLocal.getMonth();
      }
      renderCalendar();
    }

    backdrop.classList.add('is-open');
    sheet.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-modal-open');
    activePicker = name;

    window.requestAnimationFrame(function () {
      const focusTarget = sheet.querySelector('[aria-selected="true"]') || sheet.querySelector('button:not([disabled])');
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    });
  }

  function selectRoute(id) {
    selectedRoute = id;
    renderRoutePicker();
    closeAllPickers(true);
  }

  function selectPax(id) {
    selectedPax = id;
    renderPaxPicker();
    closeAllPickers(true);
  }

  function changeCalendarMonth(delta) {
    const nextDate = new Date(calViewYear, calViewMonth + delta, 1);
    const minMonth = new Date(todayLocal.getFullYear(), todayLocal.getMonth(), 1);
    if (nextDate < minMonth) return;
    calViewYear = nextDate.getFullYear();
    calViewMonth = nextDate.getMonth();
    renderCalendar();
  }

  function selectCalendarDate(y, m, d) {
    selectedDate = new Date(y, m, d);
    renderDateDisplay();
    renderCalendar();
    closeAllPickers(true);
  }

  function selectTodayDate() {
    selectedDate = new Date(todayLocal.getFullYear(), todayLocal.getMonth(), todayLocal.getDate());
    calViewYear = todayLocal.getFullYear();
    calViewMonth = todayLocal.getMonth();
    renderDateDisplay();
    renderCalendar();
    closeAllPickers(true);
  }

  function clearSelectedDate() {
    selectedDate = null;
    renderDateDisplay();
    renderCalendar();
    closeAllPickers(true);
  }

  /* Language Application */
  function setLanguage(lang, persist) {
    const pack = getPack(lang);
    if (!pack || !pack.ui) return;

    currentLang = lang;
    document.documentElement.lang = lang;
    if (persist) saveStoredLang(lang);

    if (pack.meta) {
      if (pack.meta.title) document.title = pack.meta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pack.meta.description) {
        metaDesc.setAttribute('content', pack.meta.description);
      }
    }

    const dict = pack.ui;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const code = btn.getAttribute('data-lang-btn');
      btn.setAttribute('aria-pressed', String(code === lang));
    });

    renderRoutePicker();
    renderPaxPicker();
    renderDateDisplay();
    renderCalendar();
    renderTours();
    renderReviews();
    updateAllWhatsAppLinks(lang);
  }

  /* Media Fallbacks & Protection */
  function initMediaHandlers() {
    document.querySelectorAll('[data-fallback-hide]').forEach(function (img) {
      const warnMissing = function () {
        console.warn('[Studio Mogli] Hero image failed to load:', img.getAttribute('src'));
        img.style.display = 'none';
      };
      img.addEventListener('error', warnMissing);
      if (img.complete && img.naturalWidth === 0) warnMissing();
    });

    document.querySelectorAll('[data-media-fallback]').forEach(function (img) {
      const showFallback = function () {
        img.style.display = 'none';
        const fallback = img.parentElement && img.parentElement.querySelector('.media-fallback');
        if (fallback) fallback.hidden = false;
      };
      img.addEventListener('error', showFallback);
      if (img.complete && img.naturalWidth === 0) showFallback();
    });

    document.querySelectorAll('[data-media-guard]').forEach(function (el) {
      el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      el.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
  }

  /* Event Bindings */
  function bindEvents() {
    document.querySelectorAll('[data-picker]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openPicker(btn.getAttribute('data-picker'));
      });
    });

    document.querySelectorAll('[data-close-pickers]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeAllPickers(true);
      });
    });

    const routeOptions = document.getElementById('route-options');
    if (routeOptions) {
      routeOptions.addEventListener('click', function (e) {
        const opt = e.target.closest('[data-select-route]');
        if (opt) selectRoute(opt.getAttribute('data-select-route'));
      });
    }

    const paxOptions = document.getElementById('pax-options');
    if (paxOptions) {
      paxOptions.addEventListener('click', function (e) {
        const opt = e.target.closest('[data-select-pax]');
        if (opt) selectPax(opt.getAttribute('data-select-pax'));
      });
    }

    document.querySelectorAll('[data-cal-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        changeCalendarMonth(Number(btn.getAttribute('data-cal-nav')) || 0);
      });
    });

    const calDays = document.getElementById('cal-days');
    if (calDays) {
      calDays.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cal-day]');
        if (!btn) return;
        const parts = btn.getAttribute('data-cal-day').split('-').map(Number);
        if (parts.length === 3) selectCalendarDate(parts[0], parts[1], parts[2]);
      });
    }

    document.querySelectorAll('[data-cal-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const action = btn.getAttribute('data-cal-action');
        if (action === 'clear') clearSelectedDate();
        if (action === 'today') selectTodayDate();
      });
    });

    const backdrop = document.getElementById('sm-overlay-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        closeAllPickers(true);
      });
    }

    /* Quick-Quote Form Submit -> Pre-Filled Dual-Language WhatsApp */
    const form = document.getElementById('quick-quote-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        closeAllPickers(false);

        const pack = getPack(currentLang);
        const esPack = getDriverPack();

        try {
          const clientRoute = (pack.routes && pack.routes[selectedRoute]) || esPack.routes[selectedRoute];
          const esRoute = (esPack.routes && esPack.routes[selectedRoute]) || DRIVER_FALLBACK_ES.routes.cjc_to_spa;
          const clientPax = (pack.pax && pack.pax[selectedPax]) || esPack.pax[selectedPax];
          const esPax = (esPack.pax && esPack.pax[selectedPax]) || DRIVER_FALLBACK_ES.pax['1-2'];

          const clientDateLine = selectedDate
            ? '\n• ' + pack.wa.quoteDate + ': ' + formatLocalizedDate(selectedDate, pack, currentLang)
            : '';
          const esDateLine = selectedDate
            ? '\n• ' + esPack.wa.quoteDate + ': ' + formatLocalizedDate(selectedDate, esPack, DRIVER_LANG)
            : '';

          const clientText =
            pack.wa.quoteIntro + '\n' +
            '• ' + pack.wa.quoteRoute + ': ' + clientRoute.full + '\n' +
            '• ' + pack.wa.quotePax + ': ' + clientPax.label + ' (' + clientPax.meta + ')' +
            clientDateLine;

          const esText =
            esPack.wa.quoteIntro + '\n' +
            '• ' + esPack.wa.quoteRoute + ': ' + esRoute.full + '\n' +
            '• ' + esPack.wa.quotePax + ': ' + esPax.label + ' (' + esPax.meta + ')' +
            esDateLine;

          window.open(buildWaUrl(formatWhatsAppMessage(clientText, esText, currentLang)), '_blank', 'noopener,noreferrer');
        } catch (_) {
          const fallback = formatWhatsAppMessage(
            pack && pack.wa ? pack.wa.general : esPack.wa.general,
            esPack.wa.general,
            currentLang
          );
          window.open(buildWaUrl(fallback), '_blank', 'noopener,noreferrer');
        }
      });
    }

    /* Keyboard Escape & Arrow Navigation inside Open Picker Sheets */
    document.addEventListener('keydown', function (e) {
      if (!activePicker) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeAllPickers(true);
        return;
      }

      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && (activePicker === 'route' || activePicker === 'pax')) {
        const list = document.getElementById(activePicker + '-options');
        if (!list) return;
        const opts = Array.from(list.querySelectorAll('[role="option"]'));
        if (!opts.length) return;
        e.preventDefault();
        const idx = opts.indexOf(document.activeElement);
        const nextIdx = e.key === 'ArrowDown'
          ? (idx + 1) % opts.length
          : (idx - 1 + opts.length) % opts.length;
        opts[nextIdx].focus();
      }
    });
  }

  /* Scroll Reveal Observer */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* Bootstrap */
  function init() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initLanguageSwitcher();
    initMediaHandlers();
    bindEvents();

    if (availableLangs.length > 0) {
      setLanguage(detectInitialLanguage(), false);
    }

    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    setLanguage: setLanguage,
    openPicker: openPicker,
    closeAllPickers: function () { closeAllPickers(true); }
  };
})();
