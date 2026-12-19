/* ============================================================
   IVFNAV — 前端路由 / 语言切换 / 交互
   无构建步骤，纯静态，可直接部署 Cloudflare Pages。
   ============================================================ */

(function () {
  'use strict';

  const ICONS = {
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M18 15l.9 2.3 2.1.8-2.1.8-.9 2.1-.9-2.1-2.1-.8 2.1-.8L18 15z"/>',
    snow: '<path d="M12 2v20M4.5 6.3l15 11.4M19.5 6.3l-15 11.4"/><path d="M9 4.5L12 7l3-2.5M9 19.5l3-2.5 3 2.5"/>',
    dna: '<path d="M6 3c0 6 12 12 12 18M18 3C18 9 6 15 6 21"/><path d="M7.5 6.5h9M7 10h10M7 14h10M7.5 17.5h9"/>',
    heart: '<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21.5l8.8-8.5a5.2 5.2 0 0 0 0-7.4z"/>',
    shield: '<path d="M12 2.5l7.5 3v6c0 5-3.2 8.6-7.5 10-4.3-1.4-7.5-5-7.5-10v-6l7.5-3z"/><path d="M9 12l2 2 4-4"/>',
    message: '<path d="M20.5 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.4-.7L4 20.5l1.7-5a8 8 0 1 1 14.8-4z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8C9.5 8 7 7 7 5.2 7 4 8 3.3 9.2 3.3c1.5 0 2.5 1.6 2.8 4.7zM12 8c2.5 0 5-1 5-2.8 0-1.2-1-1.9-2.2-1.9-1.5 0-2.5 1.6-2.8 4.7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.7 5.5 3.7 9S14.5 18.5 12 21c-2.5-2.5-3.7-5.5-3.7-9S9.5 5.5 12 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
    whatsapp: '<path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7z"/><path d="M9 9.2c.3 2.1 2.6 4.3 4.7 4.7l1.1-1.2 1.8.9c-.3 1-1.6 1.7-2.7 1.6-2.6-.2-5.6-3.2-5.8-5.8-.1-1.1.6-2.4 1.6-2.7l.9 1.8L9 9.2z"/>',
    send: '<path d="M21 3L10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3z"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    scale: '<path d="M12 3v18M5 21h14M4 7h16M6 7l-3 7h6L6 7zM18 7l-3 7h6l-3-7z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',

  };

  const icon = (name, cls) => `<span class="ico ${cls || ''}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[name] || ''}</svg></span>`;

  /* ---- GEO: language is encoded in the URL path (/en/, /es/) ---- */
  const LANGS = ['zh', 'en', 'es'];
  function parseUrl(url) {
    const u = new URL(url, window.location.origin);
    let p = u.pathname.replace(/\/+$/, '') || '/';
    let lang;
    const m = p.match(/^\/(en|es)(\/.*)?$/);
    if (m && LANGS.includes(m[1])) { lang = m[1]; p = (m[2] || '/').replace(/\/+$/, '') || '/'; }
    else {
      lang = 'zh';
      const ql = u.searchParams.get('lang');
      if (LANGS.includes(ql)) lang = ql;
    }
    return { lang, path: p };
  }
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const init = parseUrl(window.location.href);
  const state = {
    lang: init.lang,
    path: init.path,
    clinicFilter: { q: '', country: '', service: '' }
  };
  // On the Chinese root path, honour a remembered non-Chinese preference by switching to its prefix.
  // Crawlers have no localStorage, so they always receive the Chinese snapshot at '/'.
  const remembered = localStorage.getItem('ivfnav-lang');
  if (window.location.pathname === '/' && !LANGS.includes(urlLang) && remembered && remembered !== 'zh' && LANGS.includes(remembered)) {
    state.lang = remembered;
    history.replaceState({}, '', urlFor(remembered, state.path));
  }
  localStorage.setItem('ivfnav-lang', state.lang);

  const t = () => CONTENT[state.lang] || CONTENT.zh;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Trilingual inline label: L(中文, English, Español) */
  const L = (zh, en, es) => state.lang === 'zh' ? zh : state.lang === 'es' ? es : en;
  const editorialCredit = () => L('IVFNAV医学编辑团队整理审阅', 'Compiled and reviewed by the IVFNAV Medical Editorial Team', 'Compilado y revisado por el Equipo Editorial Médico de IVFNAV');
  const editorialNotice = () => L('本文由IVFNAV医学编辑团队根据公开资料整理审阅。最后更新:2026年12月15日。', 'This article was compiled and reviewed by the IVFNAV Medical Editorial Team based on public sources. Last updated: December 15, 2026.', 'Este artículo fue compilado y revisado por el Equipo Editorial Médico de IVFNAV a partir de fuentes públicas. Última actualización: 15 de diciembre de 2026.');

  /* Rewrite internal links to carry the language prefix when viewing a translated version. */
  function localizeLinks(root) {
    if (state.lang === 'zh') return;
    const prefix = '/' + state.lang;
    root.querySelectorAll('a[href^="/"]').forEach(a => {
      const h = a.getAttribute('href');
      if (h && !h.startsWith('/en') && !h.startsWith('/es') && !h.startsWith('/assets') && !h.startsWith('/favicon')) {
        a.setAttribute('href', prefix + (h === '/' ? '/' : h));
      }
    });
  }

  function setMeta(selector, attr, value) {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement('meta'); const p = selector.match(/name="([^"]+)"/) || selector.match(/property="([^"]+)"/); if (p) el.setAttribute(p[1] === undefined ? 'name' : (selector.includes('property=') ? 'property' : 'name'), p[1]); document.head.appendChild(el); }
    el.setAttribute(attr, value);
  }
  function syncSeo() {
    if (typeof window.buildSeo !== 'function') return;
    const s = window.buildSeo(state.lang, state.path);
    document.title = s.title;
    const d = document.head.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', s.description);
    // canonical (reuse the one baked into the snapshot)
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = s.canonical;
    // hreflang: remove all existing alternates, then write the current set
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(n => n.remove());
    const localeUrl = (l) => window.SEO_ORIGIN + (l === 'zh' ? state.path : '/' + l + (state.path === '/' ? '/' : state.path));
    [['zh-CN', localeUrl('zh')],
     ['en', localeUrl('en')],
     ['es', localeUrl('es')],
     ['x-default', localeUrl('zh')]].forEach(([hl, href]) => {
      const a = document.createElement('link'); a.rel = 'alternate'; a.hreflang = hl; a.href = href; document.head.appendChild(a);
    });
    // og / twitter
    const OG_LOCALE = { zh: 'zh_CN', en: 'en_US', es: 'es_ES' };
    const og = {
      'og:type': 'website', 'og:site_name': 'IVFNAV',
      'og:locale': OG_LOCALE[state.lang] || 'zh_CN',
      'og:url': s.canonical, 'og:title': s.title, 'og:description': s.description,
      'twitter:card': 'summary_large_image'
    };
    Object.keys(og).forEach(k => {
      let m = document.head.querySelector('meta[property="' + k + '"], meta[name="' + k + '"]');
      if (!m) { m = document.createElement('meta'); if (k.startsWith('og:')) m.setAttribute('property', k); else m.setAttribute('name', k); document.head.appendChild(m); }
      m.setAttribute('content', og[k]);
    });
    // JSON-LD
    let ld = document.getElementById('ivfnav-jsonld');
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ivfnav-jsonld'; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(window.buildSeo(state.lang, state.path).json);
  }

  /* ---------------- Shell ---------------- */
  function renderShell() {
    const c = t();
    document.documentElement.lang = ({ zh: 'zh-CN', en: 'en', es: 'es' })[state.lang] || 'zh-CN';
    document.title = c.meta.title;
    document.querySelector('meta[name="description"]').setAttribute('content', c.meta.description);
    document.getElementById('topbar').innerHTML = `
      <div class="container inner">
        <div class="topbar-note"><span class="dot"></span>${esc(c.topbar.note)}</div>
        <div class="topbar-right">
          <a class="topbar-cta" href="/contact" data-link>${esc(c.topbar.cta)} →</a>
          <div class="lang-toggle" role="group" aria-label="Language">
            <button type="button" data-lang="zh" class="${state.lang === 'zh' ? 'active' : ''}">中文</button>
            <button type="button" data-lang="en" class="${state.lang === 'en' ? 'active' : ''}">EN</button>
            <button type="button" data-lang="es" class="${state.lang === 'es' ? 'active' : ''}">ES</button>
          </div>
        </div>
      </div>`;
    document.getElementById('site-header').innerHTML = `
      <div class="container inner">
        <a class="brand" href="/" data-link aria-label="IVFNAV"><img src="/assets/img/logo.png" alt="IVFNAV" width="666" height="203"></a>
        <nav class="nav" id="main-nav">
          ${[['/clinics', c.nav.clinics], ['/policy', c.nav.policy], ['/services', c.nav.services], ['/knowledge', c.nav.knowledge], ['/faq', c.nav.faq], ['/about', c.nav.about], ['/contact', c.nav.contact]]
            .map(([h, label]) => `<a href="${h}" data-link class="${state.path === h ? 'active' : ''}">${esc(label)}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <a href="/contact" data-link class="btn btn-primary btn-sm">${esc(c.nav.cta)}</a>
          <button class="menu-btn" id="menu-btn" type="button" aria-label="${esc(c.nav.menu)}"><span></span></button>
        </div>
      </div>`;
    document.getElementById('site-footer').innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand" href="/" data-link aria-label="IVFNAV"><img src="/assets/img/logo-white.png" alt="IVFNAV" width="666" height="203"></a>
            <p>${esc(c.footer.tagline)}</p>
          </div>
          ${c.footer.columns.map(col => `<div class="footer-col"><h4>${esc(col.title)}</h4><ul>${col.links.map(l => `<li><a href="${l.h}" data-link>${esc(l.t)}</a></li>`).join('')}</ul></div>`).join('')}
          <div class="footer-col"><h4>${esc(c.footer.contactTitle)}</h4><ul class="footer-contact">${c.footer.contactLines.map(l => `<li>${icon('arrow')}<span>${esc(l)}</span></li>`).join('')}</ul></div>
        </div>
        <div class="footer-editorial">${esc(editorialNotice())}</div>
        <div class="footer-bottom"><span>${esc(c.footer.copyright)}</span><span>${esc(c.footer.disclaimer)}</span></div>
      </div>`;
    document.getElementById('menu-btn')?.addEventListener('click', () => {
      document.getElementById('main-nav').classList.toggle('open');
    });
  }

  /* ---------------- Shared pieces ---------------- */
  const sectionHead = (eyebrow, title, sub, center) => `
    <div class="section-head ${center ? 'center' : ''}">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2>${esc(title)}</h2>
      ${sub ? `<p class="lead">${esc(sub)}</p>` : ''}
    </div>`;

  const pageHero = (eyebrow, title, sub) => `
    <section class="page-hero"><div class="container">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(sub)}</p>
    </div></section>`;

  const accordion = (items) => `<div class="accordion">${items.map((it, i) => `
    <div class="acc-item ${i === 0 ? 'open' : ''}">
      <button type="button" class="acc-q" aria-expanded="${i === 0}">${esc(it.q)}<span class="plus">+</span></button>
      <div class="acc-a"><p>${esc(it.a)}</p></div>
    </div>`).join('')}</div>`;

  function bindAccordions() {
    document.querySelectorAll('.acc-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        item.classList.toggle('open');
        btn.setAttribute('aria-expanded', item.classList.contains('open'));
      });
    });
  }

  /* ---------------- Pages ---------------- */
  function home() {
    const c = t();
    return `
      <section class="hero">
        <div class="container">
          <div class="grid">
            <div>
              <span class="eyebrow">${esc(c.hero.eyebrow)}</span>
              <h1>${esc(c.hero.titleTop)}<br><em style="font-style:normal;color:var(--green)">${esc(c.hero.titleBottom)}</em></h1>
              <p class="lead" style="margin-top:24px">${esc(c.hero.subtitle)}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:34px">
                <a href="/contact" data-link class="btn btn-primary">${esc(c.hero.primary)} ${icon('arrow')}</a>
                <a href="/clinics" data-link class="btn btn-outline">${esc(c.hero.secondary)}</a>
              </div>
              <div style="display:flex;gap:22px;flex-wrap:wrap;margin-top:38px;font-size:.8rem;color:var(--muted)">
                ${c.hero.trust.map(x => `<span style="display:inline-flex;align-items:center;gap:7px">${icon('check', 'ico-sm')}${esc(x)}</span>`).join('')}
              </div>
            </div>
            <div class="hero-visual">
              <div class="visual-orb">
                <div class="orb-inner"></div>
                <div class="orb-inner" style="position:absolute;width:74px;height:74px;top:50%;left:50%;transform:translate(-50%,-50%);background:linear-gradient(140deg,var(--green),var(--sage));opacity:.85"></div>
              </div>
              <div class="orb-ring"></div>
              <div class="float-card top">
                <div class="fc-top">${esc(c.hero.cardTop)}</div>
                <div class="fc-title" style="font-family:var(--serif);font-size:1.05rem;color:var(--ink);line-height:1.4;white-space:pre-line">${esc(c.hero.cardTitle)}</div>
              </div>
              <div class="float-card bottom">
                <span class="fc-badge">${icon('shield', 'ico-sm')} ${esc(c.hero.cardBadge)}</span>
                <p class="fc-text" style="margin-top:10px">${esc(c.hero.cardText)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-strip"><div class="container"><div class="grid">
        ${c.stats.map(s => `<div class="stat"><div class="value">${esc(s.value)}</div><div class="label">${esc(s.label)}</div></div>`).join('')}
      </div></div></section>

      <section class="section section-cream"><div class="container">
        ${sectionHead(c.destinations.eyebrow, c.destinations.title, c.destinations.subtitle, true)}
        <div class="grid-4">${c.destinations.items.map((d, i) => `
          <a class="dest-card" href="/clinics" data-link>
            <div class="dest-visual ${d.v || 'us'}"><span class="dest-name">${esc(d.country)}</span></div>
            <div class="dest-body">
              <p>${esc(d.desc)}</p>
              <div class="dest-tags">${d.tags.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
              <div class="dest-meta"><span class="card-link">${esc(c.common.viewClinics)} ${icon('arrow', 'ico-sm')}</span></div>
            </div>
          </a>`).join('')}</div>
      </div></section>

      <section class="section section-white"><div class="container">
        ${sectionHead(c.services.eyebrow, c.services.title, c.services.subtitle, true)}
        <div class="grid-4">${c.services.items.map(s => `
          <div class="service-card">${icon(s.icon)}<h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p>
            <ul class="card-points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
            <a class="card-link" href="/services" data-link>${esc(c.common.learnMore)} ${icon('arrow', 'ico-sm')}</a>
          </div>`).join('')}</div>
      </div></section>

      <section class="section section-cream"><div class="container why-grid">
        <div>
          ${sectionHead(c.why.eyebrow, c.why.title)}
          <div class="why-list">${c.why.items.map(i => `
            <div class="why-item">${icon(i.icon)}<div><h4>${esc(i.title)}</h4><p>${esc(i.desc)}</p></div></div>`).join('')}</div>
        </div>
        <div class="why-visual">
          <span class="wv-top">${esc(c.why.visualTop)}</span>
          <h3>${esc(c.why.visualTitle)}</h3>
          <p>${esc(c.why.visualText)}</p>
        </div>
      </div></section>

      <section class="section section-white"><div class="container">
        ${sectionHead(c.process.eyebrow, c.process.title, '', true)}
        <div class="process-grid">${c.process.steps.map(s => `
          <div class="process-step"><div class="num">${esc(s.n)}</div><h4>${esc(s.title)}</h4><p>${esc(s.desc)}</p></div>`).join('')}</div>
      </div></section>

      <section class="section section-cream"><div class="container">
        ${sectionHead(c.testimonials.eyebrow, c.testimonials.title, '', true)}
        <div class="grid-3">${c.testimonials.items.map(q => `
          <div class="quote-card"><div class="stars">★★★★★</div>
            <blockquote>${esc(q.quote)}</blockquote>
            <div class="quote-by"><div class="quote-avatar">${esc(q.name.slice(0,1))}</div><div><strong>${esc(q.name)}</strong><span>${esc(q.detail)}</span></div></div>
          </div>`).join('')}</div>
      </div></section>

      <section class="section-sm section-white"><div class="container-narrow">
        ${sectionHead(c.faqPreview.eyebrow, c.faqPreview.title, '', true)}
        ${accordion(c.faqPreview.items)}
        <div style="text-align:center;margin-top:26px"><a href="/faq" data-link class="btn btn-outline">${esc(c.faqPreview.more)}</a></div>
      </div></section>

      <section class="section-sm"><div class="container">
        <div class="cta-banner">
          <div><h2>${esc(c.cta.title)}</h2><p>${esc(c.cta.subtitle)}</p></div>
          <div class="buttons">
            <a href="/contact" data-link class="btn btn-primary">${esc(c.cta.primary)}</a>
            <button type="button" class="btn btn-outline" data-copy="kevin19529">${icon('message', 'ico-sm')} ${esc(c.cta.secondary)}</button>
          </div>
        </div>
      </div></section>`;
  }

  function clinics() {
    const c = t();
    const list = CLINICS[state.lang];
    const listed = [...new Set(list.map(x => x.country))];
    const allCountries = (typeof CLINIC_COUNTRIES !== 'undefined' && CLINIC_COUNTRIES[state.lang]) || listed;
    const pending = allCountries.filter(x => !listed.includes(x));
    const services = [...new Set(list.flatMap(x => x.services))];
    const opt = x => `<option value="${esc(x)}" ${state.clinicFilter.country === x ? 'selected' : ''}>${esc(x)}</option>`;
    return `
      ${pageHero(c.clinics.eyebrow, c.clinics.title, c.clinics.subtitle)}
      <section class="section"><div class="container">
        <div class="filters">
          <div class="field"><label>${esc(c.clinics.searchPlaceholder)}</label><input id="clinic-q" type="search" placeholder="${esc(c.clinics.searchPlaceholder)}" value="${esc(state.clinicFilter.q)}"></div>
          <div class="field"><label>${esc(c.clinics.filterCountry)}</label><select id="clinic-country"><option value="">${esc(c.clinics.allCountries)}</option><optgroup label="${esc(c.clinics.countryGroupListed)}">${listed.map(opt).join('')}</optgroup>${pending.length ? `<optgroup label="${esc(c.clinics.countryGroupPending)}">${pending.map(opt).join('')}</optgroup>` : ''}</select></div>
          <div class="field"><label>${esc(c.clinics.filterService)}</label><select id="clinic-service"><option value="">${esc(c.clinics.allServices)}</option>${services.map(x => `<option value="${esc(x)}" ${state.clinicFilter.service === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
        </div>
        <p class="result-line" id="result-line"></p>
        <div class="grid-2" id="clinic-grid"></div>
        <p style="font-size:.75rem;color:var(--muted);margin-top:24px;text-align:center">${esc(c.clinics.note)}</p>
      </div></section>`;
  }

  /* Match a directory clinic to an institution profile. Explicit instituteId wins; the country + city fallback
     only applies to non-directory entries and only when a single sample profile matches, so that real
     directory entries are never linked to another institution's profile. */
  function instituteIdForClinic(clinic) {
    if (typeof INSTITUTES === 'undefined' || !clinic) return null;
    if (clinic.instituteId) return profileFor(clinic.instituteId) ? clinic.instituteId : null;
    if (clinic.directory) return null;
    const norm = s => String(s || '').toLowerCase().trim();
    const hits = INSTITUTES.filter(inst => {
      const d = inst[state.lang] || inst.zh;
      return d && norm(d.country) === norm(clinic.country) && norm(d.city) === norm(clinic.city);
    });
    return hits.length === 1 && hits[0].sample !== false ? hits[0].id : null;
  }
  function profileFor(id) {
    if (typeof INSTITUTES === 'undefined') return null;
    return INSTITUTES.find(x => x.id === id) || null;
  }

  /* Policy status of a country / region — only groups flagged with clinicHint raise a note on directory cards. */
  function policyHintFor(country) {
    const p = t().policy;
    if (!p || !p.groups) return null;
    for (const g of p.groups) {
      if (g.clinicHint && g.countries.some(c => c.name === country)) return g.tone;
    }
    return null;
  }

  /* Compare two addresses ignoring spacing and case, so the original-script line is only shown when it differs. */
  function normAddr(v) { return String(v || '').toLowerCase().replace(/\s+/g, ''); }

  /* Badge shown on both the directory card and the clinic detail page. */
  /* Small policy chip: only countries in groups flagged with clinicHint get one. */
  function policyChip(tone) {
    if (!tone) return '';
    return tone === 'risk'
      ? `<span class="clinic-chip clinic-chip-risk">${L('代孕法律风险', 'Surrogacy risk', 'Riesgo legal')}</span>`
      : `<span class="clinic-chip">${L('政策收紧', 'Rules tightening', 'Normas más estrictas')}</span>`;
  }

  function policyHintText(tone) {
    return tone === 'risk'
      ? L('政策提示：该国家 / 地区的代孕被禁止或缺乏明确法律保护，详见', 'Policy note: surrogacy is prohibited or lacks clear legal protection in this country / region — see the ', 'Aviso: la gestación subrogada está prohibida o carece de protección legal clara en este país / región; consulta la ')
      : L('政策提示：该国家 / 地区的代孕政策正在收紧或关停，详见', 'Policy note: surrogacy rules in this country / region are tightening or winding down — see the ', 'Aviso: las normas de gestación subrogada en este país / región se están endureciendo o cerrando; consulta la ');
  }

  /* 合规前提与风险提示（ivf_2026_12.md，截至 2026-12）。返回 { level, text } 或 null。 */
  function complianceFor(x) {
    if (!x || !x.compliance || !x.complianceLevel) return null;
    return { level: x.complianceLevel, text: x.compliance };
  }
  const compLevelLabel = {
    risk: () => L('重大合规预警', 'Major compliance alert', 'Alerta de cumplimiento importante'),
    warn: () => L('合规限制提示', 'Compliance restriction', 'Restricción de cumplimiento'),
    info: () => L('合规核验提示', 'Compliance check', 'Verificación de cumplimiento')
  };
  function complianceChip(x) {
    const cp = complianceFor(x);
    if (!cp || cp.level === 'info') return '';
    const lab = (compLevelLabel[cp.level] || compLevelLabel.info)();
    return `<span class="clinic-chip clinic-chip-${cp.level}">${esc(lab)}</span>`;
  }

  const serviceTag = (sv) => `<span class="tag" style="border-color:var(--sage);color:var(--green)">${esc(sv)}</span>`;

  function renderClinicCards() {
    const grid = document.getElementById('clinic-grid');
    if (!grid) return;
    const c = t(), f = state.clinicFilter, q = f.q.toLowerCase();
    const list = CLINICS[state.lang].filter(x =>
      (!q || (x.name + (x.nameLocal || '') + x.city + x.country + x.desc + (x.address || '') + (x.addressLocal || '')).toLowerCase().includes(q)) &&
      (!f.country || x.country === f.country) &&
      (!f.service || x.services.includes(f.service))
    );
    const pendingCountry = !!f.country && !CLINICS[state.lang].some(x => x.country === f.country);
    document.getElementById('result-line').textContent = `${c.clinics.resultPrefix} ${list.length} ${c.clinics.resultSuffix}`;
    grid.innerHTML = list.length ? list.map(x => {
      const shown = x.services.slice(0, 2);
      const rest = x.services.length - shown.length;
      const href = '/clinics/' + x.id;
      return `
      <article class="clinic-card clinic-card-compact">
        <div class="clinic-top">
          <div>
            <h3 class="clinic-name"><a href="${href}" data-link>${esc(x.name)}</a></h3>
            ${x.nameLocal ? `<p class="clinic-local">${esc(x.nameLocal)}</p>` : ''}
          </div>
        </div>
        <div class="clinic-location">${icon('pin', 'ico-sm')}${esc(x.city)} · ${esc(x.country)}${policyChip(policyHintFor(x.country))}${complianceChip(x)}</div>
        <p class="clinic-desc">${esc(x.desc)}</p>
        ${complianceFor(x) ? `<p class="clinic-compact-comp clinic-comp-${complianceFor(x).level}"><strong>${esc((compLevelLabel[complianceFor(x).level] || compLevelLabel.info)())}：</strong>${esc(complianceFor(x).text)}</p>` : ''}
        <div class="clinic-card-foot">
          <div class="clinic-services-min">${shown.map(serviceTag).join('')}${rest > 0 ? `<span class="tag tag-more">+${rest}</span>` : ''}</div>
          <span class="clinic-more">${L('查看详情', 'View details', 'Ver detalles')} ${icon('arrow', 'ico-sm')}</span>
        </div>
      </article>`;
    }).join('') : `<div class="empty-state" style="grid-column:1/-1">${pendingCountry
      ? `<p>${esc(c.clinics.pendingEmpty)}</p><div class="empty-actions"><a href="/policy" data-link class="btn btn-outline btn-sm">${esc(c.clinics.pendingPolicy)}</a><a href="/contact" data-link class="btn btn-primary btn-sm">${esc(c.clinics.pendingContact)}</a></div>`
      : esc(c.clinics.empty)}</div>`;
  }

  /* ---------------- Clinic detail page (/clinics/:id) ---------------- */
  function clinicById(id) {
    if (typeof CLINICS === 'undefined' || !id) return null;
    return (CLINICS[state.lang] || []).find(x => x.id === id) || (CLINICS.zh || []).find(x => x.id === id) || null;
  }

  function clinicPage(id) {
    const x = clinicById(id);
    if (!x) return notFound();
    const c = t();
    const iid = instituteIdForClinic(x);
    const prof = iid ? profileFor(iid) : null;
    const tone = policyHintFor(x.country);
    const peers = CLINICS[state.lang].filter(y => y.country === x.country && y.id !== x.id).slice(0, 6);
    const hasContact = !!(x.address || x.hours || x.website || x.phone);
    return `
    <section class="clinic-hero"><div class="container">
      <nav class="crumb">
        <a href="/clinics" data-link>${L('诊所导航', 'Clinic directory', 'Directorio de clínicas')}</a><span>/</span>
        <a href="/clinics?country=${encodeURIComponent(x.country)}" data-link>${esc(x.country)}</a><span>/</span>
        <span aria-current="page">${esc(x.name)}</span>
      </nav>
      <div class="clinic-hero-head">
        <div>
          <h1>${esc(x.name)}</h1>
          ${x.nameLocal ? `<p class="clinic-local clinic-local-lg">${esc(x.nameLocal)}</p>` : ''}
          <div class="clinic-location">${icon('pin', 'ico-sm')}${esc(x.city)} · ${esc(x.country)}${policyChip(tone)}${complianceChip(x)}</div>
        </div>
      </div>
      <div class="clinic-hero-actions">
        ${prof ? `<a href="/institutes/${iid}" data-link class="btn btn-primary">${L('查看完整资质档案', 'View full credential profile', 'Ver perfil de credenciales completo')} ${icon('arrow', 'ico-sm')}</a>` : ''}
        <a href="/contact" data-link class="btn btn-outline">${L('免费咨询', 'Free consultation', 'Consulta gratuita')}</a>
      </div>
    </div></section>

    <section class="section"><div class="container clinic-detail">
      <div class="clinic-detail-main">
        <section class="detail-block">
          <h2>${L('机构简介', 'About the institution', 'Sobre la institución')}</h2>
          <p>${esc(x.desc)}</p>
        </section>

        ${complianceFor(x) ? `<section class="detail-block clinic-compliance-block clinic-comp-${complianceFor(x).level}">
          <h2>${L('合规前提与风险提示', 'Compliance prerequisites & risk notice', 'Requisitos de cumplimiento y aviso de riesgo')} <span class="cc-badge cc-badge-${complianceFor(x).level}">${esc((compLevelLabel[complianceFor(x).level] || compLevelLabel.info)())}</span></h2>
          <p class="clinic-comp-full">${esc(complianceFor(x).text)}</p>
          <p class="clinic-comp-meta">${L('本提示依据 IVFNAV 编辑团队整理的截至 2026 年 12 月各国法规动态；政策处于调整中，具体适用请以各国政府最新公布及当地执业律师意见为准。', 'This notice is based on IVFNAV editorial team’s compilation of legal developments up to December 2026; policies change — verify with the latest official publications and local legal counsel.', 'Este aviso se basa en la recopilación del equipo editorial de IVFNAV sobre la evolución legal hasta diciembre de 2026; las políticas cambian: verifica con las publicaciones oficiales más recientes y con asesoría jurídica local.')}</p>
        </section>` : ''}

        <section class="detail-block">
          <h2>${L('服务项目', 'Treatments and services', 'Tratamientos y servicios')}</h2>
          <div class="clinic-services-min">${x.services.map(serviceTag).join('')}</div>
        </section>

        <section class="detail-block">
          <h2>${L('联系与就诊信息', 'Contact and visiting information', 'Contacto y visita')}</h2>
          ${hasContact ? `<dl class="clinic-meta clinic-meta-lg">
            ${x.address ? `<div><dt>${L('地址', 'Address', 'Dirección')}</dt><dd>${esc(x.address)}${x.addressLocal && normAddr(x.addressLocal) !== normAddr(x.address) ? `<span class="clinic-addr-local"><em>${L('原文', 'Original', 'Original')}</em>${esc(x.addressLocal)}</span>` : ''}</dd></div>` : ''}
            ${x.phone ? `<div><dt>${L('联系方式', 'Contact', 'Contacto')}</dt><dd>${esc(x.phone)}</dd></div>` : ''}
            ${x.hours ? `<div><dt>${L('营业时间', 'Hours', 'Horario')}</dt><dd>${esc(x.hours)}</dd></div>` : ''}
            ${x.website ? `<div><dt>${L('官网', 'Website', 'Web')}</dt><dd class="clinic-site-text">${esc(x.website)}</dd></div>` : ''}
          </dl>` : `<p class="detail-note">${L('地址、营业时间与官网未在公开来源中确认，请以机构官方信息为准。', 'Address, hours and website were not confirmed in public sources — please check the institution’s official information.', 'La dirección, el horario y el sitio web no se pudieron confirmar en fuentes públicas; consulta la información oficial de la institución.')}</p>`}
        </section>

        ${(tone && !complianceFor(x)) ? `<section class="detail-block">
          <h2>${L('政策提示', 'Policy note', 'Aviso legal')}</h2>
          <p class="clinic-policy-hint clinic-policy-${tone}">${policyHintText(tone)}<a href="/policy" data-link>${L('各国最新政策', 'latest policies by country', 'últimas políticas por país')}</a></p>
        </section>` : ''}

        <p class="detail-editorial">${esc(editorialCredit())}</p>
      </div>

      <aside class="clinic-detail-side">
        <div class="side-card">
          <h3>${L('资质档案', 'Credential profile', 'Perfil de credenciales')}</h3>
          <p>${prof
            ? L('该机构已有逐项核验的资质档案，包含登记状态、准入规则、医生与实验室、成功率的统计口径与来源。', 'A field-by-field credential profile is available: registration status, eligibility rules, physicians and lab, and success-rate definitions with sources.', 'Hay un perfil de credenciales verificado campo por campo: registro, normas de acceso, médicos y laboratorio, y definiciones de tasas de éxito con fuentes.')
            : L('该机构的资质档案尚未整理完成。当前页面仅展示公开资料中的基础信息。', 'The credential profile for this institution is not ready yet. This page only shows basic information from public sources.', 'El perfil de credenciales de esta institución aún no está listo. Esta página solo muestra información básica de fuentes públicas.')}</p>
          ${prof ? `<a href="/institutes/${iid}" data-link class="btn btn-outline btn-sm">${L('打开资质档案', 'Open credential profile', 'Abrir perfil')} ${icon('arrow', 'ico-sm')}</a>` : ''}
        </div>

        ${peers.length ? `<div class="side-card">
          <h3>${L('同国家 / 地区其他机构', 'Other institutions in the same country / region', 'Otras instituciones del mismo país / región')}</h3>
          <ul class="side-links">${peers.map(y => `<li><a href="/clinics/${y.id}" data-link>${esc(y.name)}</a><span>${esc(y.city)}</span></li>`).join('')}</ul>
          <a href="/clinics?country=${encodeURIComponent(x.country)}" data-link class="side-more">${L('查看全部', 'View all', 'Ver todas')} ${icon('arrow', 'ico-sm')}</a>
        </div>` : ''}

        <div class="side-card side-card-cta">
          <h3>${L('需要协助核实？', 'Need help verifying?', '¿Necesitas ayuda para verificar?')}</h3>
          <p>${L('提交需求后，顾问会协助核对机构资质、预约方式与就诊准备事项。', 'Submit your needs and an advisor will help verify credentials, booking steps and preparation for your visit.', 'Envía tu consulta y un asesor te ayudará a verificar credenciales, reservas y preparación.')}</p>
          <a href="/contact" data-link class="btn btn-primary btn-sm">${L('免费咨询', 'Free consultation', 'Consulta gratuita')}</a>
        </div>
      </aside>
    </div></section>`;
  }

  /* ---------------- Institution credential profile ---------------- */
  function table(headers, rows) {
    return `<div class="profile-table-wrap"><table class="profile-table">
      <thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }
  const pill = (text, kind) => {
    const cls = kind === 'ok' ? 'pill-ok' : kind === 'warn' ? 'pill-warn' : 'pill-neutral';
    return `<span class="pill ${cls}">${esc(text)}</span>`;
  };
  const srcLabel = (s, U) => pill(s === '机构自报' || s === 'Institution-reported' ? U.srcSelf : s === '官方注册' || s === 'Official registry' ? U.srcOfficial : s === '法规 / 学会指南' || s === 'Regulation / guideline' ? U.srcGuide : U.srcThird, 'neutral');
  const statusPill = (v, U) => pill(v, /未|待|Unconfirmed|Not published|Not stated|To add|待补充/.test(v) ? 'warn' : 'neutral');

  function institutePage(id) {
    const prof = profileFor(id);
    const U = (typeof INSTITUTE_UI !== 'undefined') ? INSTITUTE_UI[state.lang] : INSTITUTE_UI.zh;
    if (!prof) {
      return `<section class="notfound"><h1>${L('档案不存在或未发布', 'Profile not found', 'Perfil no encontrado')}</h1><p>${esc(U.verifyNote)}</p><a href="/clinics" data-link class="btn btn-primary">${esc(U.backList)}</a></section>`;
    }
    const d = prof[state.lang] || prof.zh;
    const cp = (typeof COUNTRY_PROFILES !== 'undefined') ? COUNTRY_PROFILES[prof.countryKey][state.lang] : null;
    const e = (s) => esc(s);
    const clinicList = (typeof CLINICS !== 'undefined' && (CLINICS[state.lang] || CLINICS.zh)) || [];
    const linkedClinic = clinicList.find(x => x.instituteId === id);
    const siteUrl = linkedClinic ? linkedClinic.website : '';
    const ext = (s) => (s && String(s) !== '—' ? e(s) : '—');
    const n = (arr) => (arr || []).length;
    const kv = (label, valueHtml, sub) => `<div class="pf-kv"><span>${e(label)}</span><div>${valueHtml}${sub && sub !== '—' ? `<small>${e(sub)}</small>` : ''}</div></div>`;
    const fold = (title, hint, body) => `<details class="pf-fold"><summary><span class="pf-fold-title">${e(title)}</span><span class="pf-fold-hint">${e(hint)}</span><span class="pf-fold-plus">+</span></summary><div class="pf-fold-body">${body}</div></details>`;
    const itemWord = L('项', ' items', ' ítems');
    const personWord = L('位', '', '');
    return `
    <article class="profile-page">
      <div class="profile-disclosure"><div class="container">${e(U.disclosure)}</div></div>

      <section class="profile-hero"><div class="container">
        <a href="/clinics" data-link class="profile-back">← ${e(U.backList)}</a>
        <div class="profile-badge-row"><span class="profile-badge">${L('机构资质档案', 'Credential profile', 'Perfil de credenciales')}</span>${prof.sample === false ? `<span class="sample-flag sample-flag-real">${e(U.realBadge)}</span>` : `<span class="sample-flag">${e(U.sampleBadge)}</span>`}</div>
        <h1>${e(d.nameZh)}</h1>
        <p class="profile-original">${L('原文名：', 'Original: ', 'Original: ')}${e(d.nameOriginal)}</p>
        <div class="pf-hero-meta">
          <span><em>${L('国家 / 城市', 'Country / city', 'País / ciudad')}</em>${e(d.country)} · ${e(d.city)}</span>
          <span><em>${L('机构类型', 'Institution type', 'Tipo de institución')}</em>${e(d.type)}</span>
          <span><em>${e(U.verifiedLabel)}</em>${e(d.verifiedDate)}</span>
          <span><em>${e(U.reviewerLabel)}</em>${esc(editorialCredit())}</span>
        </div>
        <p class="pf-hero-note">${L('页面性质', 'Page type', 'Tipo de página')}：${e(U.natureValue)}</p>
        ${cp ? `<div class="pf-req"><strong>${L('该国关注项', 'Country-specific requirements', 'Requisitos del país')}</strong>${cp.required.map(x => `<span class="tag">${e(x)}</span>`).join('')}<small>${L('主要依据', 'Main basis', 'Base principal')}：${e(cp.guideline)}</small></div>` : ''}
      </div></section>

      ${(d.hospitalInfo || d.accreditations) ? `
      <section class="pf-section"><div class="container">
        ${d.hospitalInfo ? `<div class="pf-block"><h2 class="profile-h2">${e(U.hospitalInfoLabel)}</h2>
        <div class="hosp-grid">${d.hospitalInfo.map(r => `<div class="hosp-item"><span>${e(r.label)}</span><strong>${e(r.value)}</strong></div>`).join('')}${siteUrl ? `<div class="hosp-item"><span>${L('官网', 'Website', 'Web')}</span><strong>${e(siteUrl)}</strong></div>` : ''}</div></div>` : ''}
        ${d.accreditations ? `<div class="pf-block"><h2 class="profile-h2">${e(U.accreditLabel)}</h2>
        <p class="profile-note">${e(U.accreditNote)}</p>
        <div class="accred-grid">${d.accreditations.map(a => `<div class="accred-card ${a.kind === 'ok' ? 'accred-ok' : a.kind === 'warn' ? 'accred-warn' : ''}">
          <div class="accred-head"><span>${e(a.name)}</span><span class="pill ${a.kind === 'ok' ? 'pill-ok' : a.kind === 'warn' ? 'pill-warn' : 'pill-neutral'}">${e(a.status)}</span></div>
          <p>${e(a.body)}</p><small>${e(a.note)}</small>
        </div>`).join('')}</div></div>` : ''}
      </div></section>` : ''}

      <section class="pf-section alt"><div class="container-narrow">
        <div class="tldr"><span class="tldr-label">${e(U.tldrLabel)}</span><p>${e(d.tldr)}</p></div>
      </div></section>

      <section class="pf-section"><div class="container">
        <div class="pf-block">
          <h2 class="profile-h2">${e(U.s7)}</h2>
          <p class="profile-note">${L('禁止跨机构排名；不同口径数字不可并列比较。', 'Cross-institution ranking is prohibited; figures of different definitions must not be compared side by side.', 'Se prohíbe la clasificación entre instituciones; las cifras con definiciones distintas no deben compararse.')}</p>
          <div class="sr-grid">${d.success.map(s => `
            <div class="sr-card">
              <div class="sr-head"><strong>${e(s.value)}</strong><span>${e(s.metric)}</span></div>
              <p class="sr-def">${e(s.definition)}</p>
              <div class="sr-meta"><span>${e(s.population)}</span><span>${e(s.year)}</span>${srcLabel(s.sourceType, U)}</div>
              ${s.note ? `<small>${e(s.note)}</small>` : ''}
              ${s.sourceLink && s.sourceLink !== '—' ? `<div class="sr-src">${L('来源：', 'Source: ', 'Fuente: ')}${ext(s.sourceLink)}</div>` : ''}
            </div>`).join('')}</div>
        </div>

        <div class="pf-block pf-cols">
          <div>
            <h2 class="profile-h2">${e(U.s9)}</h2>
            <div class="pf-kv-list">${d.costs.map(r => kv(r.label, e(r.value), r.source)).join('')}</div>
          </div>
          <div>
            <h2 class="profile-h2">${e(U.s4)}</h2>
            <div class="tech-grid">${d.technologies.map(r => `<div class="tech-item"><span>${e(r.name)}</span>${statusPill(r.status, U)}</div>`).join('')}</div>
          </div>
        </div>
      </div></section>

      <section class="pf-section pf-folds"><div class="container">
        ${fold(L('机构登记与公开信息', 'Registration & public facts', 'Registro y datos públicos'), n(d.facts) + itemWord,
          `<div class="pf-kv-list pf-two-kv">${d.facts.map(r => kv(r.label, statusPill(r.value, U), r.source)).join('')}</div>`)}
        ${fold(L('医生与实验室', 'Physicians & laboratory', 'Médicos y laboratorio'), n(d.physicians) + personWord + L('医生', ' physicians', ' médicos'),
          `${table([U.name, U.reg, U.regLink, U.academic, U.srcType, U.lastChecked], d.physicians.map(p => [e(p.name), e(p.reg), ext(p.regLink), e(p.academic), e(p.sourceType), e(p.lastChecked)]))}
           <h3 class="pf-sub">${e(U.s5)}</h3>
           <div class="pf-kv-list">${d.lab.map(r => kv(r.label, statusPill(r.value, U), r.source)).join('')}</div>`)}
        ${fold(L('国际患者服务与法律边界', 'International services & legal boundaries', 'Servicios internacionales y límites legales'), L('含法律声明', 'incl. legal notice', 'incl. aviso legal'),
          `<div class="pf-kv-list pf-two-kv">${d.international.map(r => kv(r.label, statusPill(r.value, U), r.source)).join('')}</div>
           <h3 class="pf-sub">${e(U.s10)}</h3>
           <ul class="profile-legal">${d.legal.map(x => `<li>${e(x)}</li>`).join('')}</ul>
           <p class="profile-disclaimer"><strong>${L('声明', 'Disclaimer', 'Aviso')}：</strong>${e(U.legalDisclaimer)}</p>`)}
        ${fold(L('来源', 'Sources', 'Fuentes'), n(d.sources) + itemWord,
          `${table([U.field, U.srcType, U.srcLink], d.sources.map(r => [e(r.label), e(r.type), ext(r.url)]))}`)}
        ${fold(U.s12, n(d.faq) + itemWord,
          `<p class="profile-note">${e(U.faqIntro)}</p>
           <div class="profile-faq">${d.faq.map(it => `<div class="profile-faq-item"><h3>${e(it.q)}</h3><p>${e(it.a)}</p></div>`).join('')}</div>`)}
        <p class="profile-verify-note">${e(U.verifyNote)}</p>
      </div></section>
    </article>`;
  }

  function bindClinicFilters() {
    const q = document.getElementById('clinic-q');
    const country = document.getElementById('clinic-country');
    const service = document.getElementById('clinic-service');
    if (!q) return;
    /* Support deep links such as /clinics?country=俄罗斯 — only values that exist in the lists are applied. */
    const params = new URLSearchParams(window.location.search);
    const has = (sel, v) => !!v && [...sel.options].some(o => o.value === v);
    const pc = params.get('country'), ps = params.get('service'), pq = params.get('q');
    if (has(country, pc)) state.clinicFilter.country = pc;
    if (has(service, ps)) state.clinicFilter.service = ps;
    if (pq) state.clinicFilter.q = pq;
    q.value = state.clinicFilter.q;
    country.value = state.clinicFilter.country;
    service.value = state.clinicFilter.service;
    q.addEventListener('input', e => { state.clinicFilter.q = e.target.value; renderClinicCards(); });
    country.addEventListener('change', e => { state.clinicFilter.country = e.target.value; renderClinicCards(); });
    service.addEventListener('change', e => { state.clinicFilter.service = e.target.value; renderClinicCards(); });
    renderClinicCards();
  }

  function servicesPage() {
    const c = t(), p = c.servicesPage;
    return `
      ${pageHero(p.eyebrow, p.title, p.subtitle)}
      <section class="section"><div class="container">
        ${p.items.map(i => `
          <div class="service-detail">
            <div class="sd-visual">${icon(i.icon)}</div>
            <div class="sd-body"><h2>${esc(i.title)}</h2><p>${esc(i.desc)}</p>
              <h4 style="font-family:var(--sans);font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:12px">${esc(p.includes)}</h4>
              <ul class="sd-points">${i.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              <a href="/contact" data-link class="btn btn-primary btn-sm">${esc(p.detailButton)} ${icon('arrow', 'ico-sm')}</a>
            </div>
          </div>`).join('')}
        <div style="margin-top:60px;max-width:820px">
          <h2 style="font-size:1.9rem;margin-bottom:24px">${esc(p.faqTitle)}</h2>${accordion(p.faq)}
        </div>
      </div></section>`;
  }

  function about() {
    const c = t(), a = c.about;
    return `
      ${pageHero(a.eyebrow, a.title, c.footer.tagline)}
      <section class="section"><div class="container story-grid">
        <div><h2>${esc(a.storyTitle)}</h2></div>
        <div class="story-text">${a.story.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      </div></section>
      <section class="section section-cream"><div class="container">
        ${sectionHead('', a.missionTitle)}
        <div class="grid-3">${a.values.map(v => `<div class="value-card">${icon(v.icon)}<h3>${esc(v.title)}</h3><p>${esc(v.desc)}</p></div>`).join('')}</div>
      </div></section>
      <section class="section section-ink"><div class="container">
        ${sectionHead('', a.numberTitle)}
        <div class="numbers-grid">${a.numbers.map(n => `<div class="number-item"><div class="value">${esc(n.value)}</div><div class="label">${esc(n.label)}</div></div>`).join('')}</div>
      </div></section>
      <section class="section"><div class="container">
        ${sectionHead('', a.teamTitle, a.teamSubtitle, true)}
        <div class="grid-3">${a.team.map(m => `<div class="team-card">
          <div class="team-avatar">${esc(m.name.slice(0,1))}</div>
          <h3>${esc(m.name)}</h3>
          <div class="role">${esc(m.role)}</div>
          ${m.credential ? `<div class="team-credential">${icon('shield', 'ico-sm')} ${esc(m.credential)}</div>` : ''}
          <p>${esc(m.desc)}</p>
          ${m.hours ? `<div class="team-hours">${icon('clock', 'ico-sm')} ${esc(m.hours)}${m.holiday ? ' · ' + esc(m.holiday) : ''}</div>` : ''}
        </div>`).join('')}</div>
      </div></section>
      <section class="section section-cream"><div class="container">
        <div class="service-time-card">
          <div class="stc-main">
            <span class="eyebrow">${esc(a.consultService.title)}</span>
            <div class="stc-grid">
              <div class="stc-item">${icon('clock')}<div><strong>${esc(L('工作日', 'Working days', 'Días laborables'))}</strong><span>${esc(a.consultService.workday)}</span></div></div>
              <div class="stc-item">${icon('calendar', '')}<div><strong>${esc(L('节假日', 'Holidays', 'Festivos'))}</strong><span>${esc(a.consultService.holiday)}</span></div></div>
              <div class="stc-item">${icon('message')}<div><strong>${esc(L('回复时效', 'Response time', 'Tiempo de respuesta'))}</strong><span>${esc(a.consultService.response)}</span></div></div>
              <div class="stc-item">${icon('mail')}<div><strong>${esc(L('联系渠道', 'Contact channels', 'Canales de contacto'))}</strong><span>${esc(a.consultService.channels)}</span></div></div>
            </div>
            <p class="stc-urgent">${esc(a.consultService.urgent)}</p>
            <p class="stc-note">${esc(a.consultService.note)}</p>
          </div>
          <div class="stc-actions">
            <button type="button" class="btn btn-outline" data-copy="kevin19529">${icon('message', 'ico-sm')} ${esc(L('复制微信号：kevin19529', 'Copy WeChat ID: kevin19529', 'Copiar ID de WeChat: kevin19529'))}</button>
            <a href="https://wa.me/15550000000" target="_blank" rel="noopener" class="btn btn-outline">${icon('whatsapp', 'ico-sm')} ${esc(L('WhatsApp 联系顾问', 'Chat on WhatsApp', 'Escribir por WhatsApp'))}</a>
            <a href="/contact" data-link class="btn btn-outline">${esc(L('填写咨询表单', 'Fill in the form', 'Rellenar el formulario'))}</a>
          </div>
        </div>
      </div></section>`;
  }

  function contact() {
    const c = t(), d = c.contact, f = d.form;
    return `
      ${pageHero(d.eyebrow, d.title, d.subtitle)}
      <section class="section"><div class="container contact-grid">
        <div class="form-card" id="form-card">
          <h2>${esc(d.formTitle)}</h2><p style="font-size:.86rem">${esc(d.formSubtitle)}</p>
          <div id="form-body">
            <div class="form-error" id="form-error">${esc(d.errorText)}</div>
            <form id="consult-form" novalidate>
              <input type="hidden" name="_subject" value="IVFNAV 网站咨询表单">
              <input type="hidden" name="_template" value="table">
              <input type="hidden" name="_captcha" value="false">
              <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
              <div class="form-grid">
                <div class="field"><label>${esc(f.name)}</label><input name="name" placeholder="${esc(f.namePh)}"></div>
                <div class="field"><label>${esc(f.email)}</label><input name="email" type="email" placeholder="${esc(f.emailPh)}"></div>
                <div class="field full"><label>${esc(f.phone)}</label><input name="phone" placeholder="${esc(f.phonePh)}"></div>
                <div class="field full"><label>${esc(f.interest)}</label><div class="check-group">${f.interests.map((o, i) => `<div class="check-chip"><input type="checkbox" id="int-${i}" name="interest" value="${esc(o)}"><label for="int-${i}">${esc(o)}</label></div>`).join('')}</div></div>
                <div class="field full"><label>${esc(f.message)}</label><textarea name="message" placeholder="${esc(f.messagePh)}"></textarea></div>
              </div>
              <label class="agree-row"><input type="checkbox" name="agree"><span>${esc(f.agree)} <a href="/privacy" data-link style="color:var(--green);text-decoration:underline">${esc(L('隐私政策', 'Privacy Policy', 'Política de privacidad'))}</a></span></label>
              <button type="submit" class="btn btn-primary btn-block" id="submit-btn">${esc(f.submit)}</button>
              <p class="form-note">${esc(c.formExtra.submitNote)}</p>
            </form>
          </div>
        </div>
        <div class="contact-benefits">
          <div class="benefit-list">${d.benefits.map(b => `<div class="benefit">${icon(b.icon)}<div><strong>${esc(b.title)}</strong><p>${esc(b.desc)}</p></div></div>`).join('')}</div>
        </div>
        <div class="contact-direct">
          <h2 style="font-size:1.6rem;margin-bottom:8px">${esc(d.directTitle)}</h2>
          <p style="font-size:.88rem;margin-bottom:18px">${esc(d.directSubtitle)}</p>
          <div class="channel-list">${d.channels.map(ch => `
            <a class="channel" href="${esc(ch.href)}" ${ch.href.startsWith('http') || ch.href.startsWith('mailto') ? 'target="_blank" rel="noopener"' : ''} data-copy="${ch.copy ? esc(ch.copy) : ''}">
              ${icon(ch.icon)}<div class="channel-info"><strong>${esc(ch.name)}</strong><span>${esc(ch.value)}</span></div><span class="channel-action">${esc(ch.action)} →</span>
            </a>`).join('')}</div>
        </div>
      </div></section>`;
  }

  function bindCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(el => {
      if (el.dataset.copyBound) return;
      el.dataset.copyBound = '1';
      el.addEventListener('click', e => {
        const val = el.getAttribute('data-copy');
        if (!val) return;
        e.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
        toast(CONTENT[state.lang].formExtra.copied + ': ' + val);
      });
    });
  }

  function policy() {
    if (window.PolicyView && typeof window.PolicyView.list === 'function') {
      return window.PolicyView.list(state.lang, CONTENT);
    }
    if (window.PolicyView && typeof window.PolicyView.html === 'function') {
      return window.PolicyView.html(state.lang, CONTENT);
    }
    return '<section class="section"><div class="container"><p>政策内容加载失败，请刷新页面。</p></div></section>';
  }

  function policyCountryPage(slug) {
    if (window.PolicyView && typeof window.PolicyView.country === 'function') {
      const html = window.PolicyView.country(state.lang, CONTENT, slug);
      if (html) return html;
    }
    return notFound();
  }

  function knowledge() {
    const k = t().knowledge;
    return `
      ${pageHero(k.eyebrow, k.title, k.subtitle)}
      <section class="section-sm section-cream"><div class="container-narrow"><p class="kb-note">${esc(k.disclaimer)}</p></div></section>
      <section class="section"><div class="container">
        <div class="kb-chips" role="group" aria-label="${esc(k.eyebrow)}">
          <button type="button" class="kb-chip active" data-kb-cat="all">${esc(k.allLabel)} <span>${k.items.length}</span></button>
          ${k.categories.map(cat => {
            const n = k.items.filter(i => i.cat === cat.key).length;
            return `<button type="button" class="kb-chip" data-kb-cat="${esc(cat.key)}">${esc(cat.name)} <span>${n}</span></button>`;
          }).join('')}
        </div>
        <div class="kb-grid" id="kb-grid">
          ${k.items.map(it => {
            const cat = k.categories.find(c => c.key === it.cat);
            return `
            <article class="kb-card" data-kb-cat="${esc(it.cat)}">
              <a class="kb-card-link" href="/knowledge/${esc(it.id)}" data-link>
                <div class="kb-meta"><span class="kb-cat">${esc(cat ? cat.name : '')}</span></div>
                <h3>${esc(it.title)}</h3>
                <p class="kb-summary">${esc(it.summary)}</p>
                <span class="kb-more">${L('阅读全文', 'Read article', 'Leer artículo')} ${icon('arrow', 'ico-sm')}</span>
              </a>
            </article>`;
          }).join('')}
        </div>
      </div></section>
      <section class="section-sm"><div class="container">
        <div class="cta-banner">
          <div><h2>${esc(k.ctaTitle)}</h2><p>${esc(k.ctaText)}</p></div>
          <div class="buttons"><a href="/contact" data-link class="btn btn-primary">${esc(k.ctaPrimary)} ${icon('arrow')}</a><a href="/services" data-link class="btn btn-white-outline">${esc(k.ctaSecondary)}</a></div>
        </div>
      </div></section>`;
  }

  /* ---------------- Knowledge article page (/knowledge/:id) ---------------- */
  function articlePage(id) {
    const k = t().knowledge;
    const idx = k.items.findIndex(x => x.id === id);
    const x = idx >= 0 ? k.items[idx] : null;
    if (!x) return notFound();
    const cat = k.categories.find(c => c.key === x.cat);
    const prev = k.items[idx - 1], next = k.items[idx + 1];
    return `
    <section class="clinic-hero"><div class="container">
      <nav class="crumb">
        <a href="/knowledge" data-link>${esc(k.eyebrow)}</a><span>/</span>
        <span>${esc(cat ? cat.name : '')}</span>
      </nav>
      <div class="kb-article-head">
        <h1>${esc(x.title)}</h1>
        <p class="kb-article-summary">${esc(x.summary)}</p>
      </div>
    </div></section>
    <section class="section"><div class="container-narrow">
      <article class="kb-article">
        ${x.sections.map(sec => `
          <h2>${esc(sec.h)}</h2>
          ${sec.p ? `<p>${esc(sec.p)}</p>` : ''}
          ${sec.list ? `<ul>${sec.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}`).join('')}
        ${x.sources ? `<div class="kb-sources"><h2>${esc(x.sourcesTitle || L('资料来源', 'Sources', 'Fuentes'))}</h2><ul>${x.sources.map(src => `<li>${esc(src)}</li>`).join('')}</ul></div>` : ''}
        ${x.tip ? `<div class="kb-tip"><strong>${esc(k.tipLabel)}</strong>${esc(x.tip)}</div>` : ''}
      </article>
      <nav class="article-nav">
        ${prev ? `<a href="/knowledge/${esc(prev.id)}" data-link class="article-nav-item"><span>${esc(L('上一篇', 'Previous', 'Anterior'))}</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
        ${next ? `<a href="/knowledge/${esc(next.id)}" data-link class="article-nav-item article-nav-next"><span>${esc(L('下一篇', 'Next', 'Siguiente'))}</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
      </nav>
      <div class="article-back"><a href="/knowledge" data-link class="side-more">${icon('arrow', 'ico-sm')} ${esc(L('返回科普知识列表', 'Back to all articles', 'Volver a todos los artículos'))}</a></div>
      <p class="article-editorial">${esc(editorialNotice())}</p>
    </div></section>
    <section class="section-sm"><div class="container">
      <div class="cta-banner">
        <div><h2>${esc(k.ctaTitle)}</h2><p>${esc(k.ctaText)}</p></div>
        <div class="buttons"><a href="/contact" data-link class="btn btn-primary">${esc(k.ctaPrimary)} ${icon('arrow')}</a><a href="/services" data-link class="btn btn-white-outline">${esc(k.ctaSecondary)}</a></div>
      </div>
    </div></section>`;
  }

  function bindKnowledgeFilters() {
    const chips = document.querySelectorAll('.kb-chip[data-kb-cat]');
    const cards = document.querySelectorAll('.kb-card');
    if (!chips.length) return;
    chips.forEach(chip => chip.addEventListener('click', () => {
      const cat = chip.getAttribute('data-kb-cat');
      chips.forEach(x => x.classList.toggle('active', x === chip));
      cards.forEach(card => { card.style.display = (cat === 'all' || card.getAttribute('data-kb-cat') === cat) ? '' : 'none'; });
    }));
  }

  function faq() {
    const c = t(), f = c.faqPage;
    return `
      ${pageHero(f.eyebrow, f.title, f.subtitle)}
      <section class="section"><div class="container-narrow">
        <div style="text-align:center;margin-bottom:50px"><a href="/contact" data-link class="btn btn-primary">${esc(f.cta)} ${icon('arrow', 'ico-sm')}</a></div>
        ${f.groups.map(g => `<div class="faq-group"><h2>${esc(g.title)}</h2>${accordion(g.items)}</div>`).join('')}
      </div></section>`;
  }

  function privacy() {
    const p = t().privacy;
    return `
      ${pageHero(p.eyebrow, p.title, p.intro)}
      <section class="section"><div class="container"><div class="prose">
        <div class="meta">${esc(p.updated)}</div>
        ${p.sections.map(s => `<h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>`).join('')}
        <div class="contact-box"><h2 style="margin-top:0">${esc(p.contactTitle)}</h2><p>${esc(p.contactText)}</p></div>
      </div></div></section>`;
  }

  function notFound() {
    const n = t().notFound;
    return `<section class="notfound"><h1>${esc(n.title)}</h1><p>${esc(n.text)}</p><a href="/" data-link class="btn btn-primary">${esc(n.button)}</a></section>`;
  }

  const ROUTES = {
    '/': home, '/clinics': clinics, '/services': servicesPage, '/about': about,
    '/knowledge': knowledge, '/policy': policy, '/contact': contact, '/faq': faq, '/privacy': privacy
  };

  /* ---------------- Routing ---------------- */
  const instituteRoute = (p) => {
    const m = p.match(/^\/institutes\/([a-z0-9-]+)$/);
    return m ? m[1] : null;
  };
  const clinicRoute = (p) => {
    const m = p.match(/^\/clinics\/([a-z0-9-]+)$/);
    return m ? m[1] : null;
  };
  const knowledgeRoute = (p) => {
    const m = p.match(/^\/knowledge\/([a-z0-9-]+)$/);
    return m ? m[1] : null;
  };
  const policyCountryRoute = (p) => {
    const m = p.match(/^\/policy\/([a-z0-9-]+)$/);
    return m ? m[1] : null;
  };

  let policyTocObserver = null;
  function bindPolicyFilters() {
    const box = document.querySelector('.cl-filters');
    if (!box) return;
    const rows = Array.from(document.querySelectorAll('.cl-row'));
    const countEl = document.querySelector('.cl-count-num');
    const emptyEl = document.querySelector('.cl-empty');
    const state = { region: 'all', status: 'all' };
    const btns = Array.from(box.querySelectorAll('.flt-btn'));
    const apply = () => {
      let shown = 0;
      rows.forEach(row => {
        const ok = (state.region === 'all' || row.getAttribute('data-region') === state.region)
          && (state.status === 'all' || row.getAttribute('data-status') === state.status);
        row.hidden = !ok;
        if (ok) shown++;
      });
      if (countEl) countEl.textContent = String(shown);
      if (emptyEl) emptyEl.hidden = shown > 0;
    };
    btns.forEach(btn => btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-filter-group');
      const value = btn.getAttribute('data-value');
      if (state[group] === value) return;
      state[group] = value;
      btns.forEach(b => {
        if (b.getAttribute('data-filter-group') === group) b.classList.toggle('active', b === btn);
      });
      apply();
    }));
    apply();
  }

  function bindPolicyToc() {
    if (policyTocObserver) { policyTocObserver.disconnect(); policyTocObserver = null; }
    const nav = document.querySelector('.policy-toc');
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('.policy-toc-link'));
    const setActive = (id) => links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    // 点击：精确滚动到目标（预留 header+toc 高度），并即时高亮
    links.forEach(a => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      setActive(id);
      if (!target) return;
      e.preventDefault();
      const offset = 145; // header(79) + toc(54) + 余量
      const dest = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - offset);
      try {
        window.scrollTo({ top: dest, behavior: 'smooth' });
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      } catch (err) {
        window.scrollTo(0, dest); // 老浏览器兜底：无平滑滚动参数
      }
    }));
    // 滚动自动高亮（渐进增强；不支持 IntersectionObserver 时无影响）
    if (typeof IntersectionObserver === 'function') {
      const sections = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
      policyTocObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      }, { rootMargin: '-140px 0px -55% 0px', threshold: 0 });
      sections.forEach(s => policyTocObserver.observe(s));
    }
  }

  function renderRoute(keepScroll) {
    const cid = clinicRoute(state.path);
    const iid = cid ? null : instituteRoute(state.path);
    const kid = (cid || iid) ? null : knowledgeRoute(state.path);
    const pid = (cid || iid || kid) ? null : policyCountryRoute(state.path);
    const render = cid ? (() => clinicPage(cid))
      : iid ? (() => institutePage(iid))
      : kid ? (() => articlePage(kid))
      : pid ? (() => policyCountryPage(pid))
      : (ROUTES[state.path] || notFound);
    document.getElementById('app').innerHTML = render();
    renderShell();
    localizeLinks(document);
    syncSeo();
    bindAccordions();
    bindCopyButtons();
    if (state.path === '/clinics') bindClinicFilters();
    if (state.path === '/knowledge') bindKnowledgeFilters();
    if (state.path === '/policy') bindPolicyFilters();
    if (state.path === '/policy' || pid) bindPolicyToc();
    if (!keepScroll) {
      const hash = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      if (hash) { try { window.scrollTo({ top: Math.max(0, hash.getBoundingClientRect().top + window.pageYOffset - 145), behavior: 'auto' }); } catch (e) { window.scrollTo(0, hash.offsetTop); } }
      else window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
    }
  }

  /* Declared as a function (not a const) so it is hoisted: the language-restore block near the top of this
     file calls it during initialisation, before this point is reached. */
  function urlFor(lang, path) {
    return LANGS.includes(lang) && lang !== 'zh' ? '/' + lang + (path === '/' ? '/' : path) : path;
  }

  function navigate(path) {
    const loc = parseUrl(path);
    const search = (String(path).split('?')[1] || '');
    if (loc.path === state.path && loc.lang === state.lang && !search) { renderShell(); localizeLinks(document); syncSeo(); return; }
    state.lang = loc.lang;
    state.path = loc.path;
    localStorage.setItem('ivfnav-lang', state.lang);
    history.pushState({}, '', urlFor(state.lang, state.path) + (search ? '?' + search : ''));
    state.clinicFilter = { q: '', country: '', service: '' };
    document.getElementById('main-nav')?.classList.remove('open');
    renderRoute();
  }

  document.addEventListener('click', e => {
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      const nextLang = langBtn.getAttribute('data-lang');
      if (nextLang === state.lang) return;
      history.pushState({}, '', urlFor(nextLang, state.path));
      navigate(urlFor(nextLang, state.path));
      return;
    }
    const link = e.target.closest('a[data-link]');
    if (link) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('/')) { e.preventDefault(); navigate(href); }
    }
  });

  window.addEventListener('popstate', () => {
    const loc = parseUrl(window.location.href);
    state.lang = loc.lang;
    state.path = loc.path;
    renderRoute();
  });

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* Contact form submit — FormSubmit.co AJAX → contact@ivfnav.com */
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'consult-form') return;
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();
    const errEl = document.getElementById('form-error');
    if (!name || (!email && !phone)) { errEl.style.display = 'block'; return; }
    errEl.style.display = 'none';
    const btn = document.getElementById('submit-btn');
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = t().contact.form.submitting;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      let res;
      try {
        res = await fetch('https://formsubmit.co/ajax/contact@ivfnav.com', {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' },
          signal: controller.signal
        });
      } finally { clearTimeout(timer); }
      let json = null;
      try { json = await res.json(); } catch (_) { json = null; }
      const raw = json ? (json.success !== undefined ? json.success : json.ok) : false;
      const ok = res.ok && json && !json.error && (raw === true || raw === 'true' || (typeof raw === 'string' && /success|true/i.test(raw)));
      if (!ok) throw new Error('form submit rejected');
      document.getElementById('form-body').innerHTML = `
        <div class="success-panel">
          <div class="success-icon"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
          <h3>${esc(t().contact.successTitle)}</h3><p>${esc(t().contact.successText)}</p>
          <button type="button" class="btn btn-outline" id="again-btn" style="margin-top:24px">${esc(t().contact.successAgain)}</button>
        </div>`;
      document.getElementById('again-btn').addEventListener('click', () => renderRoute(true));
    } catch (_) {
      btn.disabled = false;
      btn.textContent = originalLabel;
      errEl.textContent = t().formExtra.sendFailed;
      errEl.style.display = 'block';
    }
  });

  renderRoute();
})();
