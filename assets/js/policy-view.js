/* ============================================================
   IVFNAV — 政策页渲染（国家主体结构）
   纯函数、无 DOM 依赖：SPA(app.js) 与静态预渲染脚本共用同一份模板，
   保证动态页与预渲染页结构永远一致。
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

  /* 国家名归一化：去空白、括号、大小写，兼容「塞浦路斯（南部）」等差异 */
  const norm = (name) => String(name || '').toLowerCase().replace(/\s+/g, '').replace(/[（）()]/g, '');

  /*  categoría 辅助：把 timeline / focus 按国家关联到 groups */
  function buildModel(p) {
    const tl = {};
    (p.timeline || []).forEach(t => { tl[norm(t.country)] = t; });
    const focuses = Array.isArray(p.policyFocus) ? p.policyFocus : (p.policyFocus ? [p.policyFocus] : []);
    return (p.groups || []).map((g, gi) => ({
      group: g,
      index: gi,
      countries: (g.countries || []).map(c => {
        const t = tl[norm(c.name)] || {};
        const focus = focuses.find(f => String(f.badge || '').includes(c.name)) || null;
        return { country: c, timeline: t, focus };
      })
    }));
  }

  function focusBlock(focus, lang, p) {
    if (!focus) return '';
    const sections = (focus.sections || []).map(sec => `
      <section class="pf-sec"><h4>${esc(sec.h)}</h4><p>${esc(sec.p)}</p></section>`).join('');
    const sources = (focus.sources || []).map(src => `<li>${esc(src)}</li>`).join('');
    return `
      <div class="pc-focus">
        <div class="pf-head"><span class="pf-badge">${esc(focus.badge)}</span><h4 class="pf-title">${esc(focus.title)}</h4></div>
        <p class="pf-lead">${esc(focus.lead)}</p>
        <div class="pf-body">${sections}</div>
        <div class="pf-sources"><strong>${esc(focus.sourcesTitle)}</strong><ul>${sources}</ul></div>
        ${focus.note ? `<p class="pf-note">${esc(focus.note)}</p>` : ''}
        ${focus.readMore ? `<div class="pf-readmore"><a href="${esc(focus.readMore.href)}" data-link class="btn btn-outline">${esc(focus.readMore.text)}</a></div>` : ''}
      </div>`;
  }

  function countryCard(item, lang, p) {
    const { country, timeline, focus } = item;
    const label = p.stageLabels[timeline.stage] || timeline.stage || '';
    const date = timeline.date === 'current' || !timeline.date ? p.currentLabel : timeline.date;
    const tone = timeline.tone || '';
    const latest = timeline.text ? `
      <div class="pc-latest"><span class="pc-latest-tag">${esc(L(lang, '最新动态', 'Latest update', 'Última actualización'))}</span><span class="pc-date">${esc(date)}</span><p>${esc(timeline.text)}</p></div>` : '';
    return `<details class="pc-item pc-${esc(tone)}${focus ? ' has-focus' : ''}">
      <summary class="pc-sum">
        <span class="pc-head"><strong class="pc-country">${esc(country.name)}</strong>${label ? `<span class="pt-badge pt-badge-${esc(timeline.stage || 'stable')}">${esc(label)}</span>` : ''}${focus ? `<span class="pc-more">${esc(L(lang, '法规专题', 'Legal focus', 'Enfoque legal'))}</span>` : ''}</span>
        <span class="pc-brief">${esc(country.summary)}</span>
        <span class="pc-caret" aria-hidden="true"></span>
      </summary>
      <div class="pc-detail">
        ${latest}
        ${focusBlock(focus, lang, p)}
      </div>
    </details>`;
  }

  function html(lang, CONTENT) {
    const p = (CONTENT[lang] || CONTENT.zh).policy;
    const model = buildModel(p);
    const total = (p.groups || []).reduce((n, g) => n + (g.countries || []).length, 0);
    const tocItems = [
      ...model.map(m => ({ id: 'policy-group-' + m.index, label: m.group.name })),
      ...(p.ivfTable ? [{ id: 'policy-ivf', label: L(lang, 'IVF 速查表', 'IVF quick guide', 'Guía rápida de FIV') }] : [])
    ];
    const groupsHtml = model.map(m => {
      const g = m.group;
      return `<section class="section policy-group" id="policy-group-${m.index}"><div class="container">
        <div class="pg-head"><span class="pg-tone pg-tone-${esc(g.tone || '')}"></span><div><h2>${esc(g.name)}<span class="pg-count">${m.countries.length}</span></h2><p>${esc(g.desc || '')}</p></div></div>
        <div class="pc-list">${m.countries.map(c => countryCard(c, lang, p)).join('')}</div>
      </div></section>`;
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
      <nav class="policy-toc" aria-label="${esc(L(lang, '本页目录', 'On this page', 'En esta página'))}"><div class="policy-toc-inner">
        <span class="policy-toc-label">${esc(L(lang, '本页导航', 'On this page', 'En esta página'))}</span>
        <div class="policy-toc-links">${tocItems.map((it, i) => `<a href="#${it.id}" class="policy-toc-link${i === 0 ? ' active' : ''}">${esc(it.label)}</a>`).join('')}</div>
      </div></nav>
      <section class="section-sm section-cream"><div class="container-narrow"><p class="policy-note">${esc(p.note)}</p></div></section>
      <section class="section-sm" id="policy-groups"><div class="container">
        <div class="policy-summary"><span class="policy-summary-num">${total}</span><span>${esc(p.countLabel)}</span><span class="policy-summary-sep">·</span><span>${esc(p.groups.length)}</span><span>${esc(L(lang, '类政策状态', 'policy categories', 'categorías de estado'))}</span></div>
        <p class="policy-group-hint">${esc(L(lang, '按政策状态浏览各国；点击国家查看法规最新动态与深度解读。', 'Browse countries by policy status; open a country for its latest legal update and in-depth review.', 'Explora los países por estado de política; abre uno para ver su actualización legal y análisis detallado.'))}</p>
      </div></section>
      ${groupsHtml}
      ${ivfHtml}
      <section class="section-sm"><div class="container">
        <div class="cta-banner">
          <div><h2>${esc(L(lang, '需要一对一咨询？', 'Need one-on-one advice?', '¿Necesitas asesoramiento personal?'))}</h2><p>${esc(L(lang, '顾问可协助解读各国政策与就诊路径。', 'An advisor can explain each country’s rules and treatment path.', 'Un asesor puede explicarte las normas y el camino de tratamiento de cada país.'))}</p></div>
          <div class="buttons"><a href="${lang === 'zh' ? '/contact' : '/' + lang + '/contact'}" data-link class="btn btn-primary">${esc(L(lang, '免费咨询顾问', 'Ask an advisor', 'Consultar a un asesor'))} ${ARROW}</a></div>
        </div>
      </div></section>`;
  }

  global.PolicyView = { html, buildModel };
})(typeof window !== 'undefined' ? window : globalThis);
