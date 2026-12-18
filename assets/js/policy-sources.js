/* IVFNAV — 各国政策法规的官方来源入口（三语共用，URL 不随语言变化）
 * 每条政策事件/国家对应一个官方机构或官方法规库的可核验来源。
 * type: 'law' 官方法规原文 | 'portal' 官方主管机构/法规库入口
 * 仅收录真实、可访问的官方 URL；无确切法条原文时指向该国官方门户，不编造具体条文链接。
 */
(function (root) {
  'use strict';

  var SOURCES = {
    'russia': [
      { type: 'law', label: '第 538-FZ 号联邦法律全文 · 《俄罗斯报》', url: 'https://rg.ru/documents/2022/12/22/document-federalnyj-zakon-538.html' },
      { type: 'law', label: '俄联邦政府第 882 号决议 · Garant 官方法规库', url: 'https://www.garant.ru/products/ipo/prime/doc/406872600/' },
      { type: 'portal', label: '莫斯科州检察院 · 法律解读', url: 'https://epp.genproc.gov.ru/ru/proc_50/activity/legal-education/explain/e474156/' }
    ],
    'georgia': [
      { type: 'law', label: '格鲁吉亚议会 · 立法背景与法案', url: 'https://www.parliament.ge/en/media/news/zaza-lominadze-israelis-sagangebo-da-sruluflebian-elchs-shekhvda' },
      { type: 'portal', label: '格鲁吉亚议会官网', url: 'https://www.parliament.ge/' }
    ],
    'mainland-china': [
      { type: 'law', label: '国家卫健委 ·《人类辅助生殖技术管理办法》（卫生部令第 14 号）', url: 'https://www.nhc.gov.cn/wjw/c100221/202201/e61040c5c38c4b4696cdb3ee68ee27e1.shtml' },
      { type: 'portal', label: '国家卫生健康委员会', url: 'https://www.nhc.gov.cn/' }
    ],
    'canada': [
      { type: 'law', label: '加拿大司法部法规库 ·《辅助人类生殖法》第 6 条（禁止商业代孕）', url: 'https://laws-lois.justice.gc.ca/eng/acts/A-13.4/section-6.html' },
      { type: 'portal', label: '加拿大司法部官方法规库', url: 'https://laws-lois.justice.gc.ca/' }
    ],
    'kazakhstan': [
      { type: 'law', label: '哈萨克斯坦官方法规库 Adilet ·《婚姻家庭法》第 54–57 条（代孕）', url: 'https://adilet.zan.kz/eng/docs/K1100000518' },
      { type: 'portal', label: '哈萨克斯坦官方法律信息系统 Adilet', url: 'https://adilet.zan.kz/' }
    ],
    'new-zealand': [
      { type: 'law', label: '新西兰立法库 ·《2004 年儿童保育法》（代孕亲权）', url: 'https://legislation.govt.nz/act/public/2004/0090/latest/DLM6027816.html' },
      { type: 'portal', label: '新西兰官方法规库 Legislation.govt.nz', url: 'https://legislation.govt.nz/' }
    ],
    'japan': [
      { type: 'portal', label: '日本厚生劳动省 · 辅助生殖医疗', url: 'https://www.mhlw.go.jp/' },
      { type: 'portal', label: '日本 e-Gov 法令检索', url: 'https://elaws.e-gov.go.jp/' }
    ],
    'thailand': [
      { type: 'portal', label: '泰国卫生部 · 辅助生殖监管', url: 'https://www.moph.go.th/' }
    ],
    'greece': [
      { type: 'portal', label: '希腊议会 · 已颁布法律检索', url: 'https://hellenicparliament.gr/en' },
      { type: 'portal', label: '希腊政府公报（Et Gr），官方立法公布', url: 'https://www.et.gr/' }
    ],
    'colombia': [
      { type: 'portal', label: '哥伦比亚参议院 · 法案与立法', url: 'https://www.senado.gov.co/' },
      { type: 'portal', label: '哥伦比亚宪法法院 · 判例库', url: 'https://www.corteconstitucional.gov.co/' }
    ],
    'kyrgyzstan': [
      { type: 'portal', label: '吉尔吉斯斯坦司法部 · 法律信息数据库', url: 'https://cbd.minjust.gov.kg/' },
      { type: 'portal', label: '吉尔吉斯斯坦议会（最高议会）', url: 'https://www.kenesh.kg/' }
    ],
    'ukraine': [
      { type: 'portal', label: '乌克兰最高拉达（议会）· 法案库', url: 'https://itd.rada.gov.ua/' },
      { type: 'portal', label: '乌克兰卫生部', url: 'https://moz.gov.ua/' }
    ],
    'argentina': [
      { type: 'portal', label: '阿根廷最高法院 · 判决与司法信息', url: 'https://www.csjn.gov.ar/' },
      { type: 'portal', label: '阿根廷官方公报（Boletín Oficial）', url: 'https://www.boletinoficial.gob.ar/' }
    ],
    'armenia': [
      { type: 'portal', label: '亚美尼亚国民议会 · 立法', url: 'https://www.parliament.am/' },
      { type: 'portal', label: '亚美尼亚卫生部', url: 'https://www.moh.am/' }
    ],
    'united-states': [
      { type: 'portal', label: '美国国会 · 联邦立法检索 Congress.gov', url: 'https://www.congress.gov/' },
      { type: 'portal', label: '美国卫生与公众服务部（HHS）', url: 'https://www.hhs.gov/' }
    ],
    'mexico': [
      { type: 'portal', label: '墨西哥官方公报（DOF）· 联邦法律', url: 'https://www.dof.gob.mx/' },
      { type: 'portal', label: '墨西哥卫生部', url: 'https://www.gob.mx/salud' }
    ],
    'ghana': [
      { type: 'portal', label: '加纳议会 · 法案与法律', url: 'https://www.parliament.gh/' },
      { type: 'portal', label: '加纳卫生部', url: 'https://www.moh.gov.gh/' }
    ],
    'cyprus-south': [
      { type: 'portal', label: '塞浦路斯（南部）官方政府门户', url: 'https://www.gov.cy/' },
      { type: 'portal', label: '塞浦路斯卫生部', url: 'https://www.moh.gov.cy/' }
    ],
    'cyprus-north': [
      { type: 'portal', label: '塞浦路斯（北部）政府门户', url: 'https://www.gov.ct.tr/' }
    ],
    'albania': [
      { type: 'portal', label: '阿尔巴尼亚官方公报与立法门户（Qbz）', url: 'https://qbz.gov.al/' },
      { type: 'portal', label: '阿尔巴尼亚卫生部', url: 'https://shemsu.gov.al/' }
    ],
    'kenya': [
      { type: 'portal', label: '肯尼亚官方公报（Kenya Gazette）', url: 'https://www.kenyalaw.org/kl/index.php?id=109' },
      { type: 'portal', label: '肯尼亚卫生部', url: 'https://health.go.ke/' }
    ],
    'south-africa': [
      { type: 'portal', label: '南非政府官方立法与公报（GovZa）', url: 'https://www.gov.za/documents/acts' },
      { type: 'portal', label: '南非司法部', url: 'https://www.justice.gov.za/' }
    ],
    'denmark': [
      { type: 'portal', label: '丹麦官方立法门户（Retsinformation）', url: 'https://www.retsinformation.dk/' },
      { type: 'portal', label: '丹麦卫生局', url: 'https://www.stps.dk/' }
    ],
    'ireland': [
      { type: 'portal', label: '爱尔兰官方法规库（Irish Statute Book）', url: 'https://www.irishstatutebook.ie/' },
      { type: 'portal', label: '爱尔兰卫生部', url: 'https://www.gov.ie/en/department-of-health/' }
    ],
    'taiwan-china': [
      { type: 'portal', label: '中国台湾卫生福利主管部门', url: 'https://www.mohw.gov.tw/' },
      { type: 'portal', label: '中国台湾地区法规检索（法务主管部门）', url: 'https://law.moj.gov.tw/' }
    ],
    'hong-kong-china': [
      { type: 'portal', label: '中国香港特区政府 · 法例检索（电子版香港法例）', url: 'https://www.elegislation.gov.hk/' },
      { type: 'portal', label: '中国香港特区政府卫生署', url: 'https://www.dh.gov.hk/' }
    ]
  };

  var LABELS = {
    zh: { official: '官方来源', law: '官方法规原文', portal: '官方机构 / 法规库', none: '暂无可核验的官方公开链接' },
    en: { official: 'Official sources', law: 'Official legal text', portal: 'Official body / law database', none: 'No verifiable official public link available' },
    es: { official: 'Fuentes oficiales', law: 'Texto legal oficial', portal: 'Organismo / base legal oficial', none: 'No hay enlace oficial público verificable' }
  };

  var api = {
    sources: SOURCES,
    labels: LABELS,
    /* 返回某国的官方来源数组（无则空） */
    forSlug: function (slug) { return SOURCES[slug] || []; },
    label: function (lang, key) { return (LABELS[lang] || LABELS.zh)[key] || ''; }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PolicySources = api;
  if (typeof window !== 'undefined') window.PolicySources = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
