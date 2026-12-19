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

  /* 法规原文与官方原文链接（policy-lawtexts.js） */
  function PLT() { return global.PolicyLawTexts || (typeof window !== 'undefined' && window.PolicyLawTexts) || null; }
  function lawTextSection(lang, slug) {
    const plt = PLT();
    const d = plt ? plt.forSlug(slug) : null;
    if (!d) return '';
    const lab = (k) => plt.label(lang, k);
    const law = d.law[lang] || d.law.zh;
    const texts = d.texts[lang] || d.texts.zh || [];
    const paras = texts.map(t => `<p>${esc(t)}</p>`).join('');
    const urls = (d.urls || []).map(u => `<a class="src-link" href="${esc(u.url)}" target="_blank" rel="noopener noreferrer">${esc(u.label)} ${EXT}</a>`).join('');
    return `
      <section class="section" id="cd-lawtext"><div class="cd-block">
        <h2>${esc(lab('title'))}</h2>
        <div class="cd-law-name"><span class="cd-law-k">${esc(lab('law'))}：</span><strong>${esc(law)}</strong></div>
        ${urls ? `<div class="cd-law-links"><span class="cd-law-k">${esc(lab('official'))}：</span><div class="cd-sources-links">${urls}</div></div>` : ''}
        <div class="cd-law-body">${paras}</div>
        <p class="cd-disclaimer">${esc(lab('note'))}</p>
      </div></section>`;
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

  /* ---------------- 政策首页：可筛选的国家列表（参考 gsurrogacy） ---------------- */
  function PM() { return global.PolicyMeta || (typeof window !== 'undefined' && window.PolicyMeta) || null; }

  /* 取另一语言的国名（三语按 groups 展平顺序一致），用于表格里「中文 / English」双行 */
  function altNames(lang, CONTENT, model) {
    const other = lang === 'zh' ? 'en' : 'zh';
    const otherModel = buildModel((CONTENT[other] || CONTENT.zh).policy);
    return model.map((x, i) => (otherModel[i] && otherModel[i].name) || '');
  }

  function list(lang, CONTENT) {
    const p = (CONTENT[lang] || CONTENT.zh).policy;
    const model = buildModel(p);
    const base = lang === 'zh' ? '' : '/' + lang;
    const pm = PM();
    const metas = pm || { regionOf: () => 'other', REGIONS: [{ key: 'all', zh: '全部', en: 'All', es: 'Todos' }], STATUS: [], LEGEND: {}, label: (i, l) => i[l] || i.en };
    const alt = altNames(lang, CONTENT, model);
    const altLang = lang === 'zh' ? 'EN' : '中文';

    // 只有实际收录国家的地区才显示筛选按钮
    const usedRegions = {};
    model.forEach((x, i) => { usedRegions[metas.regionOf(x.slug)] = true; });
    const regionBtns = metas.REGIONS.filter(r => r.key === 'all' || usedRegions[r.key])
      .map((r, i) => `<button type="button" class="flt-btn${i === 0 ? ' active' : ''}" data-filter-group="region" data-value="${esc(r.key)}">${esc(metas.label(r, lang))}</button>`).join('');
    const statusBtns = metas.STATUS.map((s, i) => `<button type="button" class="flt-btn${i === 0 ? ' active' : ''}" data-filter-group="status" data-value="${esc(s.key)}">${esc(metas.label(s, lang))}</button>`).join('');

    // 表格行
    const ps = (typeof global !== 'undefined' && (global.PolicySources || (typeof window !== 'undefined' && window.PolicySources))) || null;
    const rows = model.map((x, i) => {
      const href = base + '/policy/' + x.slug;
      const region = metas.regionOf(x.slug);
      const srcs = ps ? ps.forSlug(x.slug) : [];
      const srcHtml = srcs.length
        ? srcs.slice(0, 2).map(s => `<a class="src-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} <span class="src-ext" aria-hidden="true">↗</span></a>`).join('')
        : `<span class="cd-sources-none">—</span>`;
      const verified = (x.timeline && x.timeline.date && x.timeline.date !== 'current') ? x.timeline.date : '—';
      const summary = String(x.summary || '');
      const goLabel = L(lang, '查看详情', 'View details', 'Ver detalles');
      return `<tr class="cl-row" data-region="${esc(region)}" data-status="${esc(x.tone)}" data-name="${esc(x.name)} ${esc(alt[i])}">
        <td class="cl-country"><a href="${esc(href)}" data-link><strong>${esc(x.name)}</strong><span class="cl-alt">${esc(alt[i])} · ${esc(altLang)}</span><span class="cl-go">${esc(goLabel)} <span class="cl-go-arrow">→</span></span></a></td>
        <td class="cl-status"><span class="cl-badge cl-${esc(x.tone)}"><i></i>${esc(x.groupName)}</span></td>
        <td class="cl-desc">${esc(summary)}</td>
        <td class="cl-src">${srcHtml}</td>
        <td class="cl-verify">${esc(verified)}</td>
      </tr>`;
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
        <div class="cl-filters">
          <div class="flt-group"><span class="flt-label">${esc(L(lang, '地区', 'Region', 'Región'))}</span><div class="flt-opts">${regionBtns}</div></div>
          <div class="flt-group"><span class="flt-label">${esc(L(lang, '状态', 'Status', 'Estado'))}</span><div class="flt-opts">${statusBtns}</div></div>
        </div>
        <p class="cl-count" aria-live="polite">${esc(L(lang, '共', 'Showing', 'Mostrando'))} <strong class="cl-count-num">${model.length}</strong> ${esc(L(lang, '个国家 / 地区', 'countries / regions', 'países / regiones'))}</p>
        <div class="cl-table-wrap"><table class="cl-table">
          <thead><tr>
            <th>${esc(L(lang, '国家 / 地区', 'Country / region', 'País / región'))}</th>
            <th>${esc(L(lang, '法律状态', 'Legal status', 'Estatus legal'))}</th>
            <th>${esc(L(lang, '概况', 'Overview', 'Resumen'))}</th>
            <th>${esc(L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'))}</th>
            <th>${esc(L(lang, '最后核实', 'Last verified', 'Última verificación'))}</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
        <p class="cl-empty" hidden>${esc(L(lang, '没有符合当前筛选条件的国家 / 地区。', 'No countries / regions match the current filters.', 'No hay países / regiones que coincidan con los filtros.'))}</p>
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

  /* ---------------- 国家详情页：参考 gsurrogacy 国别页结构，仅用真实数据 ---------------- */
  function country(lang, CONTENT, slug) {
    const p = (CONTENT[lang] || CONTENT.zh).policy;
    const model = buildModel(p);
    const idx = model.findIndex(x => x.slug === slug);
    if (idx < 0) return null;
    const item = model[idx];
    const regs = regulationsFor(item, p, lang);
    const base = lang === 'zh' ? '' : '/' + lang;
    const back = base + '/policy';
    const pm = PM();
    const metas = pm || { regionOf: () => 'other', REGIONS: [], label: (i, l) => i[l] || i.en };

    // 英文名（表格已用 altNames，这里取 en model 同名）
    const enModel = buildModel((CONTENT.en || CONTENT.zh).policy);
    const enName = (enModel[idx] && enModel[idx].name) || slug.replace(/-/g, ' ');
    const regionKey = metas.regionOf(slug);
    const regionObj = metas.REGIONS.find(r => r.key === regionKey);
    const regionName = regionObj ? metas.label(regionObj, lang) : '';
    const verified = (item.timeline && item.timeline.date && item.timeline.date !== 'current') ? item.timeline.date : '';

    // 官方来源数量
    const ps = PS();
    const srcList = ps ? ps.forSlug(slug) : [];
    const srcCount = srcList.length;

    // 最新法规阶段
    const latestStage = (item.timeline && ((p.stageLabels && p.stageLabels[item.timeline.stage]) || item.timeline.stage)) || L(lang, '现行框架', 'Current framework', 'Marco vigente');

    // 侧栏目录项
    const tocItems = [
      { id: 'cd-summary', label: L(lang, '国家概览', 'Overview', 'Resumen') },
      { id: 'cd-timeline', label: L(lang, '法规时间线', 'Legal timeline', 'Cronología legal') },
      ...(item.focus ? [{ id: 'cd-focus', label: L(lang, '专题解读', 'In-depth', 'Análisis') }] : []),
      ...(slug === 'georgia' ? [{ id: 'cd-report', label: L(lang, '一手报道', 'First-hand report', 'Reportaje') }] : []),
      ...(PLT() && PLT().forSlug(slug) ? [{ id: 'cd-lawtext', label: PLT().label(lang, 'title') }] : []),
      { id: 'cd-sources', label: L(lang, '官方来源', 'Official sources', 'Fuentes oficiales') }
    ];

    // 对比其他国家：同状态（tone）的其它国家，最多 5 个；不足则取相邻
    let peers = model.filter(x => x.slug !== slug && x.tone === item.tone).slice(0, 5);
    if (peers.length < 3) peers = model.filter(x => x.slug !== slug && !peers.includes(x)).slice(0, 3);
    const peersHtml = peers.map(x => {
      const gname = x.groupName || '';
      return `<a href="${esc(base + '/policy/' + x.slug)}" data-link class="cd-peer"><span>${esc(x.name)}</span><em class="cd-peer-tone cd-${esc(x.tone)}">${esc(gname)}</em></a>`;
    }).join('');

    const tocHtml = tocItems.map((t, i) => `<a href="#${esc(t.id)}" data-link class="policy-toc-link${i === 0 ? ' active' : ''}">${esc(t.label)}</a>`).join('');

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

    const keyFacts = [
      { k: L(lang, '法律状态', 'Legal status', 'Estatus legal'), v: item.groupName, tone: item.tone },
      { k: L(lang, '最新阶段', 'Latest stage', 'Última etapa'), v: latestStage },
      { k: L(lang, '最后核实', 'Last verified', 'Última verificación'), v: verified || L(lang, '长期有效框架', 'Long-standing framework', 'Marco de larga vigencia') },
      { k: L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'), v: srcCount ? (srcCount + ' ' + L(lang, '条可核验链接', 'verifiable links', 'enlaces verificables')) : L(lang, '暂无公开官方链接', 'No public official link', 'Sin enlace oficial público') }
    ];
    const keyFactsHtml = keyFacts.map(f => `<div class="cd-fact"><span class="cd-fact-k">${esc(f.k)}</span><span class="cd-fact-v${f.tone ? ' cd-fact-' + esc(f.tone) : ''}">${esc(f.v)}</span></div>`).join('');

    return `
      <section class="page-hero cd-hero"><div class="container">
        <nav class="cd-crumb" aria-label="breadcrumb"><a href="${esc(back)}" data-link>${esc(L(lang, '各国最新政策', 'Latest Policies by Country', 'Últimas políticas por país'))}</a><span>/</span><span>${esc(item.name)}</span></nav>
        <div class="cd-hero-top">
          <div>
            <span class="eyebrow">${esc(regionName)} · ${esc(String(enName).toUpperCase())}</span>
            <h1>${esc(item.name)} · ${esc(L(lang, '辅助生殖与代孕法规', 'Assisted reproduction & surrogacy law', 'Ley de reproducción asistida y gestación subrogada'))}</h1>
          </div>
          <span class="cl-badge cl-${esc(item.tone)} cd-hero-badge"><i></i>${esc(item.groupName)}</span>
        </div>
        <p class="lead">${esc(item.summary)}</p>
        ${verified ? `<p class="cd-verified">${esc(L(lang, '最后核实', 'Last verified', 'Última verificación'))} ${esc(verified)}</p>` : ''}
      </div></section>

      <section class="section-sm"><div class="container">
        <div class="cd-keyfacts">${keyFactsHtml}</div>
      </div></section>

      <div class="cd-layout container">
        <main class="cd-main">
          <section class="section" id="cd-summary"><div class="cd-block">
            <h2>${esc(L(lang, '国家概览', 'Overview', 'Resumen'))}</h2>
            <ul class="cd-overview-list">
              <li><strong>${esc(L(lang, '法律状态', 'Legal status', 'Estatus legal'))}：</strong>${esc(item.groupName)}</li>
              <li><strong>${esc(L(lang, '最新阶段', 'Latest stage', 'Última etapa'))}：</strong>${esc(latestStage)}${verified ? '（' + esc(verified) + '）' : ''}</li>
              ${item.ivfRow ? `<li><strong>IVF：</strong>${esc(item.ivfRow[3] || item.ivfRow[1] || '')}</li>` : ''}
              <li><strong>${esc(L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'))}：</strong>${srcCount ? esc(L(lang, '本页列出', 'Listed below', 'Listado abajo')) + ' ' + srcCount + ' ' + esc(L(lang, '条可核验链接', 'verifiable links', 'enlaces verificables')) : esc(L(lang, '暂无公开官方链接', 'No public official link', 'Sin enlace oficial público'))}</li>
            </ul>
            <p class="cd-disclaimer">${esc(L(lang, '各国政策处于动态调整中，具体内容以当地官方最新公布为准；本页仅供信息参考，不构成法律或医疗建议。', 'Policies change; verify with local official sources. For reference only—not legal or medical advice.', 'Las políticas cambian; verifica con fuentes oficiales. Solo referencia, no asesoría legal o médica.'))}</p>
          </div></section>

          <section class="section" id="cd-timeline"><div class="cd-block">
            <h2>${esc(L(lang, '法规与政策时间线', 'Regulations & policy timeline', 'Cronología de normativas y políticas'))}</h2>
            <p class="cd-block-sub">${esc(L(lang, '按时间倒序排列，最新动态在前；「现行」为长期有效的法规框架与准入规则。', 'Newest first; “Current” entries are long-standing frameworks and access rules.', 'Más reciente primero; «Vigente» son marcos y reglas de acceso de larga vigencia.'))}</p>
            <ol class="cd-timeline">${timelineHtml}</ol>
          </div></section>

          ${focusHtml}
          ${embeddedArticle(lang, CONTENT, slug)}
          ${lawTextSection(lang, slug)}

          <section class="section" id="cd-sources"><div class="cd-block">
            <h2>${esc(L(lang, '官方来源', 'Official sources', 'Fuentes oficiales'))}</h2>
            ${officialSources(lang, slug, false)}
          </div></section>
        </main>

        <aside class="cd-aside">
          <div class="cd-aside-card cd-aside-toc">
            <div class="cd-aside-title">${esc(L(lang, '本页目录', 'On this page', 'En esta página'))}</div>
            <nav class="policy-toc"><div class="policy-toc-links cd-aside-links">${tocHtml}</div></nav>
          </div>
          <div class="cd-aside-card">
            <div class="cd-aside-title">${esc(L(lang, '对比其他国家', 'Compare other countries', 'Comparar otros países'))}</div>
            ${peersHtml}
            <a href="${esc(back)}" data-link class="cd-peer-all">${esc(L(lang, '查看全部国家', 'View all countries', 'Ver todos los países'))} ${ARROW}</a>
          </div>
        </aside>
      </div>

      <section class="section-sm"><div class="container-narrow"><a href="${esc(back)}" data-link class="cd-back">← ${esc(L(lang, '返回国家列表', 'Back to all countries', 'Volver a todos los países'))}</a></div></section>
      ${ctaBanner(lang)}`;
  }

  /* 兼容旧调用 */
  const html = (lang, CONTENT) => list(lang, CONTENT);

  global.PolicyView = { list, country, html, buildModel, regulationsFor, SLUGS };
})(typeof window !== 'undefined' ? window : globalThis);
