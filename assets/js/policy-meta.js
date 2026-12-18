/* policy-meta.js — 政策页地理归类与筛选项（纯地理事实，非法律判断）
 * 地区/状态用于筛选；各国法律状态仍以 content.js 的 groups/tone 为准。
 * 挂到 window.PolicyMeta，供 policy-view.js 渲染与预渲染共用。
 */
(function (global) {
  'use strict';

  // slug -> 地区 key（地理归类，非法律判断）
  var REGION_OF = {
    'united-states': 'north-america',
    'canada': 'north-america',
    'mexico': 'latin-america',
    'colombia': 'latin-america',
    'argentina': 'latin-america',
    'united-kingdom': 'europe',
    'ireland': 'europe',
    'denmark': 'europe',
    'greece': 'europe',
    'albania': 'europe',
    'russia': 'eastern-europe',
    'ukraine': 'eastern-europe',
    'georgia': 'central-asia-caucasus',
    'armenia': 'central-asia-caucasus',
    'kazakhstan': 'central-asia-caucasus',
    'kyrgyzstan': 'central-asia-caucasus',
    'cyprus-south': 'europe',
    'cyprus-north': 'europe',
    'japan': 'east-asia',
    'mainland-china': 'east-asia',
    'taiwan-china': 'east-asia',
    'hong-kong-china': 'east-asia',
    'thailand': 'southeast-asia',
    'vietnam': 'southeast-asia',
    'malaysia': 'southeast-asia',
    'india': 'south-asia',
    'new-zealand': 'oceania',
    'australia': 'oceania',
    'ghana': 'africa',
    'kenya': 'africa',
    'south-africa': 'africa'
  };

  // 地区三语标签（顺序即筛选按钮顺序）
  var REGIONS = [
    { key: 'all',              zh: '全部',       en: 'All',                  es: 'Todos' },
    { key: 'north-america',    zh: '北美',       en: 'North America',        es: 'América del Norte' },
    { key: 'latin-america',    zh: '拉美',       en: 'Latin America',        es: 'América Latina' },
    { key: 'europe',           zh: '欧洲',       en: 'Europe',               es: 'Europa' },
    { key: 'eastern-europe',   zh: '东欧',       en: 'Eastern Europe',       es: 'Europa del Este' },
    { key: 'central-asia-caucasus', zh: '中亚与高加索', en: 'Central Asia & Caucasus', es: 'Asia Central y Cáucaso' },
    { key: 'east-asia',        zh: '东亚',       en: 'East Asia',            es: 'Asia Oriental' },
    { key: 'southeast-asia',   zh: '东南亚',     en: 'Southeast Asia',       es: 'Sudeste Asiático' },
    { key: 'south-asia',       zh: '南亚',       en: 'South Asia',           es: 'Asia Meridional' },
    { key: 'oceania',          zh: '大洋洲',     en: 'Oceania',              es: 'Oceanía' },
    { key: 'africa',           zh: '非洲',       en: 'Africa',               es: 'África' }
  ];

  // 状态筛选：基于 content.js 现有 group 的 tone（open/info/warn/risk），不引入新法律判断
  var STATUS = [
    { key: 'all',       zh: '全部',   en: 'All',          es: 'Todos' },
    { key: 'open',      zh: '开放',   en: 'Open',         es: 'Abierto' },
    { key: 'info',      zh: '有条件', en: 'Conditional',  es: 'Condicionado' },
    { key: 'warn',      zh: '收紧中', en: 'Tightening',   es: 'Restringiendo' },
    { key: 'risk',      zh: '高风险', en: 'High risk',    es: 'Alto riesgo' }
  ];

  // 状态图例（对应现有 group 的 tone），真实分组名由 content.groups 提供，这里只给说明文案
  var LEGEND = {
    open: { zh: '有成文法或稳定实践，仍可依法开展（可能有人群限制）。', en: 'Statute or stable practice; still available (restrictions may apply).', es: 'Ley o práctica estable; aún disponible (puede haber restricciones).' },
    info: { zh: '仅利他、需法院审批，或对外国人设有较严格条件。', en: 'Altruistic only, court approval, or stricter conditions for foreigners.', es: 'Solo altruista, con aprobación judicial o condiciones estrictas.' },
    warn: { zh: '正在收紧或关停，存在明确立法动向，需持续关注。', en: 'Tightening or winding down; clear legislative moves—monitor closely.', es: 'Restricción o cierre en curso; cambios legislativos claros.' },
    risk: { zh: '法律禁止或存在重大法律 / 滞留风险。', en: 'Prohibited, or significant legal / stay-related risk.', es: 'Prohibido o riesgo legal / de permanencia importante.' }
  };

  function regionOf(slug) { return REGION_OF[slug] || 'other'; }

  function label(item, lang) {
    if (!item) return '';
    return item[lang] != null ? item[lang] : item.en;
  }

  global.PolicyMeta = {
    REGION_OF: REGION_OF,
    REGIONS: REGIONS,
    STATUS: STATUS,
    LEGEND: LEGEND,
    regionOf: regionOf,
    label: label
  };
})(typeof window !== 'undefined' ? window : globalThis);
