/* ============================================================
   IVFNAV — 政策页渲染（国家列表 + 国家详情）
   纯函数、无 DOM 依赖：SPA(app.js) 与静态预渲染脚本共用同一份模板。
   - list(lang, CONTENT)             → 政策首页：26 国卡片，每国露 2 条最新政策
   - country(lang, CONTENT, slug)    → 国家详情：该国所有 IVF 法规按时间倒序
   数据全部来自 content.js 现有真实字段，不编造法律条文。
   ============================================================ */
(function (global) {
  'use strict';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = (lang, zh, en, es) => lang === 'zh' ? zh : lang === 'es' ? es : en;
  const ARROW = '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';

  const pageHero = (eyebrow, title, sub) => `
    <section class="page-hero"><div class="container">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(sub)}</p>
    </div></section>`;

  /* 稳定 slug：按 groups 展平顺序（三语一致）。URL 用英文 slug，跨语言共用。 */
  const SLUGS = [
    'united-states', 'mexico', 'ghana', 'armenia', 'russia', 'georgia', 'colombia',
    'kyrgyzstan', 'kazakhstan', 'ukraine', 'thailand', 'cyprus-south', 'cyprus-north',
    'greece', 'argentina', 'albania', 'kenya', 'south-africa', 'canada', 'denmark',
    'new-zealand', 'ireland', 'taiwan-china', 'hong-kong-china', 'mainland-china', 'japan'
  ];

  const norm = (name) => String(name || '').toLowerCase().replace(/\s+/g, '').replace(/[（）()·\/-]/g, '');

  /* 把 timeline / policyFocus / ivfTable 按国家关联，展平成稳定顺序的模型 */
  function buildModel(p) {
    const tl = {};
    (p.timeline || []).forEach(t => { tl[norm(t.country)] = t; });
    const focuses = Array.isArray(p.policyFocus) ? p.policyFocus : (p.policyFocus ? [p.policyFocus] : []);
    const ivfRows = {};
    ((p.ivfTable && p.ivfTable.rows) || []).forEach(r => { ivfRows[norm(r[0])] = r; });
    const flat = [];
    (p.groups || []).forEach((g) => (g.countries || []).forEach((c) => {
      const key = norm(c.name);
      flat.push({
        slug: SLUGS[flat.length] || ('country-' + flat.length),
        name: c.name,
        summary: c.summary,
        tone: g.tone || '',
        groupName: g.name,
        timeline: tl[key] || null,
        focus: focuses.find(f => String(f.badge || '').includes(c.name)) || null,
        ivfRow: ivfRows[key] || ivfRows[norm(String(c.name).replace(/（.*?）/g, ''))] || null
      });
    }));
    return flat;
  }

  /* 日期排序键：YYYY-MM / YYYY / current。current 视为最旧（现行长期状态置底）。 */
  function dateRank(d) {
    if (!d || d === 'current') return -1;
    const m = String(d).match(/((?:19|20)\d{2})(?:-(\d{1,2}))?/);
    if (!m) return -1;
    return parseInt(m[1], 10) * 12 + parseInt(m[2] || '12', 10);
  }

  /* 组装某国的法规事件（全部来自真实字段），按时间倒序 */
  function regulationsFor(item, p, lang) {
    const evts = [];
    if (item.timeline) {
      evts.push({
        kind: 'update',
        date: item.timeline.date,
        label: (p.stageLabels && p.stageLabels[item.timeline.stage]) || item.timeline.stage || '',
        text: item.timeline.text,
        tone: item.timeline.tone || item.tone
      });
    }
    if (item.summary) {
      evts.push({ kind: 'framework', date: 'current', label: p.currentLabel || L(lang, '现行', 'Current', 'Vigente'), text: item.summary, tone: item.tone });
    }
    if (item.ivfRow) {
      const r = item.ivfRow;
      const text = [
        r[1] ? L(lang, '婚姻条件：', 'Marriage: ', 'Matrimonio: ') + r[1] : '',
        r[2] ? L(lang, '配子捐赠：', 'Gamete donation: ', 'Donación de gametos: ') + r[2] : '',
        r[3] ? L(lang, '监管机构：', 'Regulator: ', 'Autoridad: ') + r[3] : ''
      ].filter(Boolean).join('　');
      evts.push({ kind: 'ivf', date: 'current', label: L(lang, 'IVF 准入', 'IVF access', 'Acceso FIV'), text, tone: 'info' });
    }
    evts.sort((a, b) => dateRank(b.date) - dateRank(a.date));
    return evts;
  }

  /* ---------------- 政策首页：国家列表 ---------------- */
  function list(lang, CONTENT) {
    const p = (CONTENT[lang] || CONTENT.zh).policy;
    const model = buildModel(p);
    const links = [
      { href: lang === 'zh' ? '/policy' : '/' + lang + '/policy', label: L(lang, '国家列表', 'By country', 'Por país') },
      ...(p.ivfTable ? [{ href: '#policy-ivf', label: L(lang, 'IVF 速查表', 'IVF quick guide', 'Guía rápida de FIV') }] : [])
    ];
    const base = lang === 'zh' ? '' : '/' + lang;

    const cards = model.map(item => {
      const regs = regulationsFor(item, p, lang);
      const top2 = regs.slice(0, 2);
      const href = base + '/policy/' + item.slug;
      return `<article class="cc-card cc-${esc(item.tone)}" id="${esc(item.slug)}">
        <div class="cc-head">
          <h2><a href="${esc(href)}" data-link>${esc(item.name)}</a></h2>
          <span class="cc-group">${esc(item.groupName)}</span>
        </div>
        <div class="cc-lines">
          ${top2.map(e => `<div class="cc-line"><span class="cc-line-tag${e.date !== 'current' ? ' cc-line-dated' : ''}">${esc((e.date && e.date !== 'current') ? e.date : e.label)}</span><span class="cc-line-text">${esc(e.text)}</span></div>`).join('')}
        </div>
        <a href="${esc(href)}" data-link class="cc-more">${esc(L(lang, '查看全部法规', 'View all regulations', 'Ver todas las normativas'))} ${ARROW}</a>
      </article>`;
    }).join('');

    const ivfHtml = p.ivfTable ? `
      <section class="section section-cream" id="policy-ivf"><div class="container">
        <div class="policy-table-head"><h2>${esc(p.ivfTable.title)}</h2><p>${esc(p.ivfTable.subtitle)}</p></div>
        <div class="policy-table-wrap"><table class="policy-table">
          <thead><tr>${p.ivfTable.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${p.ivfTable.rows.map(r => `<tr>${r.map((cell, i) => `<td${i === 0 ? ' class="policy-table-country"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <p class="policy-note policy-table-note">${esc(p.ivfTable.note)}</p>
      </div></section>` : '';

    return `
      ${pageHero(p.eyebrow, p.title, p.subtitle)}
      ${tocBar(lang, links, 0)}
      <section class="section-sm section-cream"><div class="container-narrow"><p class="policy-note">${esc(p.note)}</p></div></section>
      <section class="section" id="country-list"><div class="container">
        <div class="policy-summary"><span class="policy-summary-num">${model.length}</span><span>${esc(p.countLabel)}</span><span class="policy-summary-sep">·</span><span>${esc(L(lang, '点击国家查看全部法规', 'Open a country for all its regulations', 'Abre un país para ver todas sus normativas'))}</span></div>
        <div class="cc-grid">${cards}</div>
      </div></section>
      ${ivfHtml}
      ${ctaBanner(lang)}`;
  }

  function tocBar(lang, links, activeIdx) {
    return `<nav class="policy-toc" aria-label="${esc(L(lang, '本页目录', 'On this page', 'En esta página'))}"><div class="policy-toc-inner">
      <span class="policy-toc-label">${esc(L(lang, '本页导航', 'On this page', 'En esta página'))}</span>
      <div class="policy-toc-links">${links.map((it, i) => `<a href="${esc(it.href)}" data-link class="policy-toc-link${i === activeIdx ? ' active' : ''}">${esc(it.label)}</a>`).join('')}</div>
    </div></nav>`;
  }

  function ctaBanner(lang) {
    return `<section class="section-sm"><div class="container">
      <div class="cta-banner">
        <div><h2>${esc(L(lang, '需要一对一咨询？', 'Need one-on-one advice?', '¿Necesitas asesoramiento personal?'))}</h2><p>${esc(L(lang, '顾问可协助解读各国政策与就诊路径。', 'An advisor can explain each country’s rules and treatment path.', 'Un asesor puede explicarte las normas y el camino de tratamiento de cada país.'))}</p></div>
        <div class="buttons"><a href="${lang === 'zh' ? '/contact' : '/' + lang + '/contact'}" data-link class="btn btn-primary">${esc(L(lang, '免费咨询顾问', 'Ask an advisor', 'Consultar a un asesor'))} ${ARROW}</a></div>
      </div>
    </div></section>`;
  }

  /* ---------------- 国家详情页：所有法规按时间倒序 ---------------- */
  function country(lang, CONTENT, slug) {
    const p = (CONTENT[lang] || CONTENT.zh).policy;
    const model = buildModel(p);
    const idx = model.findIndex(x => x.slug === slug);
    if (idx < 0) return null;
    const item = model[idx];
    const regs = regulationsFor(item, p, lang);
    const base = lang === 'zh' ? '' : '/' + lang;
    const back = base + '/policy';

    const links = [
      { href: back, label: '← ' + L(lang, '返回国家列表', 'All countries', 'Todos los países') },
      { href: back + '#' + model[Math.max(0, idx - 1)].slug, label: L(lang, '上一国', 'Previous', 'Anterior') },
      { href: back + '#' + model[Math.min(model.length - 1, idx + 1)].slug, label: L(lang, '下一国', 'Next', 'Siguiente') },
      ...(item.focus ? [{ href: '#cd-focus', label: L(lang, '专题解读', 'In-depth', 'Análisis') }] : [])
    ];

    const timelineHtml = regs.map((e) => `
      <li class="cd-item cd-${esc(e.kind)} cd-tone-${esc(e.tone)}">
        <div class="cd-when">
          <span class="cd-date">${esc((e.date && e.date !== 'current') ? e.date : (p.currentLabel || L(lang, '现行', 'Current', 'Vigente')))}</span>
          <span class="cd-label">${esc(e.label)}</span>
        </div>
        <div class="cd-dot" aria-hidden="true"></div>
        <div class="cd-body"><p>${esc(e.text)}</p></div>
      </li>`).join('');

    let focusHtml = '';
    if (item.focus) {
      const f = item.focus;
      const sections = (f.sections || []).map(sec => `<section class="pf-sec"><h3>${esc(sec.h)}</h3><p>${esc(sec.p)}</p></section>`).join('');
      const sources = (f.sources || []).map(src => `<li>${esc(src)}</li>`).join('');
      focusHtml = `
        <section class="section" id="cd-focus"><div class="container-narrow">
          <div class="pf-head"><span class="pf-badge">${esc(f.badge)}</span><h2>${esc(f.title)}</h2><p class="pf-lead">${esc(f.lead)}</p></div>
          <div class="pf-body">${sections}</div>
          <div class="pf-sources"><h3>${esc(f.sourcesTitle)}</h3><ul>${sources}</ul></div>
          ${f.note ? `<p class="pf-note">${esc(f.note)}</p>` : ''}
          ${f.readMore ? `<div class="pf-readmore"><a href="${esc(f.readMore.href)}" data-link class="btn btn-outline">${esc(f.readMore.text)}</a></div>` : ''}
        </div></section>`;
    }

    const lastUpdate = item.timeline && item.timeline.date && item.timeline.date !== 'current'
      ? '　·　' + esc(L(lang, '最近更新', 'Last update', 'Última actualización')) + ' ' + esc(item.timeline.date) : '';

    return `
      <section class="page-hero cd-hero"><div class="container">
        <span class="eyebrow">${esc(L(lang, '国家法规详情', 'Country law detail', 'Detalle legal por país'))}</span>
        <h1>${esc(item.name)} · ${esc(L(lang, '辅助生殖与代孕法规', 'Assisted reproduction & surrogacy law', 'Ley de reproducción asistida y gestación subrogada'))}</h1>
        <p class="lead">${esc(item.groupName)}${lastUpdate}</p>
      </div></section>
      ${tocBar(lang, links, -1)}
      <section class="section"><div class="container-narrow">
        <p class="cd-summary">${esc(item.summary)}</p>
        <div class="cd-section-head"><h2>${esc(L(lang, '法规与政策时间线', 'Regulations & policy timeline', 'Cronología de normativas y políticas'))}</h2><p>${esc(L(lang, '按时间倒序排列，最新动态在前；「现行」为长期有效的法规框架与准入规则。', 'Newest first; “Current” entries are long-standing frameworks and access rules.', 'Más reciente primero; «Vigente» son marcos y reglas de acceso de larga vigencia.'))}</p></div>
        <ol class="cd-timeline">${timelineHtml}</ol>
      </div></section>
      ${focusHtml}
      <section class="section-sm"><div class="container-narrow"><a href="${esc(back)}" data-link class="cd-back">← ${esc(L(lang, '返回国家列表', 'Back to all countries', 'Volver a todos los países'))}</a></div></section>
      ${ctaBanner(lang)}`;
  }

  /* 兼容旧调用 */
  const html = (lang, CONTENT) => list(lang, CONTENT);

  global.PolicyView = { list, country, html, buildModel, regulationsFor, SLUGS };
})(typeof window !== 'undefined' ? window : globalThis);
