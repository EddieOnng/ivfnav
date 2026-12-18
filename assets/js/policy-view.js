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

  /* 官方来源（policy-sources.js）渲染为可点击链接；无来源时给出说明 */
  const EXT = '<span class="src-ext" aria-hidden="true">↗</span>';
  function PS() { return global.PolicySources || (typeof window !== 'undefined' && window.PolicySources) || null; }
  function officialSources(lang, slug, compact) {
    const ps = PS();
    const list = ps ? ps.forSlug(slug) : [];
    if (!list.length) return `<div class="cd-sources${compact ? ' compact' : ''}"><span class="cd-sources-label">${esc(ps ? ps.label(lang, 'official') : L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'))}</span><span class="cd-sources-none">${esc(ps ? ps.label(lang, 'none') : L(lang, '暂无可核验的官方公开链接', 'No verifiable official public link available', 'No hay enlace oficial público verificable'))}</span></div>`;
    const links = list.map(s => {
      const kind = ps.label(lang, s.type);
      return `<a class="src-link src-${esc(s.type)}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${kind ? `<span class="src-kind">${esc(kind)} · </span>` : ''}${esc(s.label)} ${EXT}</a>`;
    }).join('');
    return `<div class="cd-sources${compact ? ' compact' : ''}"><span class="cd-sources-label">${esc(ps ? ps.label(lang, 'official') : L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'))}</span><div class="cd-sources-links">${links}</div></div>`;
  }

  /* 把综述 sources 里的纯文本（标题：URL）解析为可点击链接；保留无 URL 的文本 */
  function focusSources(lang, sources) {
    if (!sources || !sources.length) return '';
    const items = sources.map(raw => {
      const m = String(raw).match(/^(.*?)[：:]\s*(https?:\/\/\S+)\s*$/);
      if (m) {
        return `<li><a class="src-link" href="${esc(m[2])}" target="_blank" rel="noopener noreferrer">${esc(m[1])} ${EXT}</a></li>`;
      }
      return `<li>${esc(raw)}</li>`;
    }).join('');
    return `<ul>${items}</ul>`;
  }

  /* 格鲁吉亚一手报道：把知识库文章正文内嵌进详情页（不再是单独跳转） */
  function embeddedArticle(lang, CONTENT, slug) {
    if (slug !== 'georgia') return '';
    const items = (CONTENT[lang] && CONTENT[lang].knowledge && CONTENT[lang].knowledge.items) || [];
    const x = items.find(it => it.id === 'georgia-surrogacy-ban-2026');
    if (!x) return '';
    const secs = (x.sections || []).map(sec => `
      <section class="pf-sec"><h3>${esc(sec.h)}</h3>
        ${sec.p ? `<p>${esc(sec.p)}</p>` : ''}
        ${sec.list ? `<ul class="emb-list">${sec.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
      </section>`).join('');
    const srcs = focusSources(lang, x.sources);
    return `
      <section class="section section-cream" id="cd-report"><div class="container-narrow">
        <div class="pf-head"><span class="pf-badge">${esc(L(lang, '一手报道整理', 'First-hand report', 'Reportaje de primera mano'))}</span><h2>${esc(x.title)}</h2><p class="pf-lead">${esc(x.summary)}</p></div>
        <div class="pf-body">${secs}</div>
        ${x.sourcesTitle ? `<div class="pf-sources"><h3>${esc(x.sourcesTitle)}</h3>${srcs}</div>` : ''}
        ${x.tip ? `<p class="pf-note">${esc(x.tip)}</p>` : ''}
      </div></section>`;
  }

  const pageHero = (eyebrow, title, sub, note) => `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h1>${esc(title)}</h1>
        <p class="lead">${esc(sub)}</p>
        ${note ? `<p class="hero-note">${esc(note)}</p>` : ''}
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
      ${pageHero(p.eyebrow, p.title, p.subtitle, p.note)}
      <section class="section" id="country-list"><div class="container">
        <div class="policy-summary"><span class="policy-summary-num">${model.length}</span><span>${esc(p.countLabel)}</span><span class="policy-summary-sep">·</span><span>${esc(L(lang, '点击国家查看全部法规', 'Open a country for all its regulations', 'Abre un país para ver todas sus normativas'))}</span></div>
        ${countryNameGrid(lang, model, null, base)}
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

  /* 居中的国家名字网格：一行放几个，自动换行；点击进入对应详情页 */
  function countryNameGrid(lang, model, currentSlug, base, title) {
    const t = title || L(lang, '按国家 / 地区浏览', 'Browse by country / region', 'Explorar por país / región');
    const items = model.map(x => {
      const href = base + '/policy/' + x.slug;
      const cur = x.slug === currentSlug;
      return `<a href="${esc(href)}" data-link class="cng-item${cur ? ' current' : ''}"${cur ? ' aria-current="page"' : ''}>${esc(x.name)}</a>`;
    }).join('');
    return `<div class="cng"><div class="cng-title">${esc(t)}</div><div class="cng-grid">${items}</div></div>`;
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
      ...(item.focus ? [{ href: '#cd-focus', label: L(lang, '专题解读', 'In-depth', 'Análisis') }] : []),
      ...(slug === 'georgia' ? [{ href: '#cd-report', label: L(lang, '一手报道', 'First-hand report', 'Reportaje') }] : [])
    ];

    const timelineHtml = regs.map((e) => `
      <li class="cd-item cd-${esc(e.kind)} cd-tone-${esc(e.tone)}">
        <div class="cd-when">
          <span class="cd-date">${esc((e.date && e.date !== 'current') ? e.date : (p.currentLabel || L(lang, '现行', 'Current', 'Vigente')))}</span>
          <span class="cd-label">${esc(e.label)}</span>
        </div>
        <div class="cd-dot" aria-hidden="true"></div>
        <div class="cd-body"><p>${esc(e.text)}</p>${officialSources(lang, slug, true)}</div>
      </li>`).join('');

    let focusHtml = '';
    if (item.focus) {
      const f = item.focus;
      const sections = (f.sections || []).map(sec => `<section class="pf-sec"><h3>${esc(sec.h)}</h3><p>${esc(sec.p)}</p></section>`).join('');
      const sources = focusSources(lang, f.sources);
      focusHtml = `
        <section class="section" id="cd-focus"><div class="container-narrow">
          <div class="pf-head"><span class="pf-badge">${esc(f.badge)}</span><h2>${esc(f.title)}</h2><p class="pf-lead">${esc(f.lead)}</p></div>
          <div class="pf-body">${sections}</div>
          ${f.sourcesTitle ? `<div class="pf-sources"><h3>${esc(f.sourcesTitle)}</h3>${sources}</div>` : ''}
          ${f.note ? `<p class="pf-note">${esc(f.note)}</p>` : ''}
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
      <section class="section-sm cng-section"><div class="container">
        ${countryNameGrid(lang, model, slug, base)}
      </div></section>
      <section class="section"><div class="container-narrow">
        <p class="cd-summary">${esc(item.summary)}</p>
        <div class="cd-section-head"><h2>${esc(L(lang, '法规与政策时间线', 'Regulations & policy timeline', 'Cronología de normativas y políticas'))}</h2><p>${esc(L(lang, '按时间倒序排列，最新动态在前；「现行」为长期有效的法规框架与准入规则。', 'Newest first; “Current” entries are long-standing frameworks and access rules.', 'Más reciente primero; «Vigente» son marcos y reglas de acceso de larga vigencia.'))}</p></div>
        <ol class="cd-timeline">${timelineHtml}</ol>
      </div></section>
      ${focusHtml}
      ${embeddedArticle(lang, CONTENT, slug)}
      <section class="section-sm"><div class="container-narrow"><a href="${esc(back)}" data-link class="cd-back">← ${esc(L(lang, '返回国家列表', 'Back to all countries', 'Volver a todos los países'))}</a></div></section>
      ${ctaBanner(lang)}`;
  }

  /* 兼容旧调用 */
  const html = (lang, CONTENT) => list(lang, CONTENT);

  global.PolicyView = { list, country, html, buildModel, regulationsFor, SLUGS };
})(typeof window !== 'undefined' ? window : globalThis);
