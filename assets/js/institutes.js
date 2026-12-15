/* ============================================================
   ivfnav — 机构资质档案数据（中文 / English）
   ------------------------------------------------------------
   设计原则（务必遵守，改动此文件时不要破坏）：
   1. 本页是"可核验的机构资质档案"，不是介绍/推荐页。
   2. 凡需一手来源的字段：有来源才填，并标注来源类型与链接；
      没有来源一律写 "未在公开来源中确认" / "Not confirmed in public sources"，
      绝不允许编造注册号、医生姓名、审核人或成功率数字。
   3. 当前为【示例样板数据】，机构名带 "(示例)/(Sample)" 标记，
      审核人/注册号等以占位呈现，待你补全真实资料后再上线。
   4. 成功率分栏展示，禁止跨机构排名、禁止只截取单个百分比。
   ============================================================ */

/* 页面通用 UI 文案（中英） */
const INSTITUTE_UI = {
  zh: {
    disclosure: '本页为辅助生殖机构资质与公开信息档案，不构成医疗建议，不排序、不评分、不推荐机构。所有事实性字段均标注来源与最后核验日期。',
    sampleBadge: '示例样板数据 · 上线前须替换真实资料并补齐来源',
    tldrLabel: '一句话结论（TL;DR）',
    verifiedLabel: '最后核验',
    reviewerLabel: '医学审核人',
    reviewerMissing: '待指定（须具名、资质可查，签字后方可发布）',
    natureLabel: '页面性质',
    natureValue: '信息汇编 · 非医疗广告',
    s1: '机构身份', s2: '准入摘要', s3: '机构事实卡', s4: '技术范围',
    s5: '实验室与认证', s6: '医生执业档案', s7: '成功率数据', s8: '国际患者服务',
    s9: '费用信息', s10: '法律与风险边界', s11: '来源与修订记录', s12: '常见问题',
    field: '字段', content: '内容', basis: '依据 / 来源',
    item: '项目', status: '标注', name: '姓名', reg: '执业注册号 / 资质', regLink: '注册库链接',
    langs: '语言', academic: '公开学术 / 教学身份', srcType: '来源类型', srcLink: '来源链接',
    lastChecked: '最后核验', metric: '指标', value: '数值', definition: '口径',
    population: '人群', year: '年份', note: '备注',
    srcSelf: '机构自报', srcOfficial: '官方注册', srcGuide: '法规 / 学会指南', srcThird: '第三方',
    statusConfirm: '未在公开来源中确认', statusPublic: '机构公开信息', statusReg: '官方注册范围',
    notPublished: '待补充一手来源后方可发布',
    backList: '返回机构档案索引', verifyNote: '本页字段如无一手来源均标注为未确认；请勿据此作出医疗或法律决定。',
    revisedDate: '日期', revisedChange: '修改内容', revisedBy: '审核人',
    faqIntro: '以下问题按用户提问方式撰写，每段答案后附来源，便于机器摘取。',
    downloadNote: '档案数据可核验，来源链接见下方。',
    legalDisclaimer: '本页不引导跨境就医，不构成法律或医疗建议。'
  },
  en: {
    disclosure: 'This page is a credential and public-information profile for an assisted-reproduction institution. It is not medical advice and does not rank, score, or recommend providers. Every factual field carries a source and a last-verified date.',
    sampleBadge: 'Sample data · Replace with real records and complete sources before publishing',
    tldrLabel: 'At a glance (TL;DR)',
    verifiedLabel: 'Last verified',
    reviewerLabel: 'Medical reviewer',
    reviewerMissing: 'To be assigned (named, verifiable credentials, signed before publishing)',
    natureLabel: 'Page type',
    natureValue: 'Information compilation · Not medical advertising',
    s1: 'Institution identity', s2: 'Eligibility summary', s3: 'Institution facts', s4: 'Treatment scope',
    s5: 'Laboratory & accreditation', s6: 'Physician profiles', s7: 'Success-rate data', s8: 'International patient services',
    s9: 'Cost information', s10: 'Legal & risk boundaries', s11: 'Sources & revision log', s12: 'Frequently asked questions',
    field: 'Field', content: 'Content', basis: 'Basis / source',
    item: 'Item', status: 'Label', name: 'Name', reg: 'Registration / credential', regLink: 'Registry link',
    langs: 'Languages', academic: 'Public academic / teaching role', srcType: 'Source type', srcLink: 'Source link',
    lastChecked: 'Last verified', metric: 'Metric', value: 'Value', definition: 'Definition',
    population: 'Population', year: 'Year', note: 'Note',
    srcSelf: 'Institution-reported', srcOfficial: 'Official registry', srcGuide: 'Regulation / society guideline', srcThird: 'Third party',
    statusConfirm: 'Not confirmed in public sources', statusPublic: 'Institution public info', statusReg: 'Official registered scope',
    notPublished: 'Pending a primary source before publishing',
    backList: 'Back to institution index', verifyNote: 'Fields without a primary source are marked unconfirmed. Do not use this page to make medical or legal decisions.',
    revisedDate: 'Date', revisedChange: 'Change', revisedBy: 'Reviewer',
    faqIntro: 'Questions are written as user asks; each answer cites its source for machine extraction.',
    downloadNote: 'Profile data is verifiable; source links appear below.',
    legalDisclaimer: 'This page does not facilitate cross-border treatment and is not legal or medical advice.'
  },
  es: {
    disclosure: 'Esta página es un perfil de credenciales e información pública de una institución de reproducción asistida. No constituye asesoramiento médico y no clasifica, puntúa ni recomienda proveedores. Cada dato factual lleva una fuente y una fecha de verificación.',
    sampleBadge: 'Datos de ejemplo · Sustitúyelos por registros reales y completa las fuentes antes de publicar',
    tldrLabel: 'De un vistazo (TL;DR)',
    verifiedLabel: 'Última verificación',
    reviewerLabel: 'Revisor médico',
    reviewerMissing: 'Por asignar (con nombre, credenciales verificables y firma antes de publicar)',
    natureLabel: 'Tipo de página',
    natureValue: 'Recopilación de información · No es publicidad médica',
    s1: 'Identidad de la institución', s2: 'Resumen de elegibilidad', s3: 'Datos de la institución', s4: 'Alcance de tratamientos',
    s5: 'Laboratorio y acreditación', s6: 'Perfiles de médicos', s7: 'Datos de tasas de éxito', s8: 'Servicios para pacientes internacionales',
    s9: 'Información de costes', s10: 'Límites legales y de riesgo', s11: 'Fuentes y registro de revisiones', s12: 'Preguntas frecuentes',
    field: 'Campo', content: 'Contenido', basis: 'Base / fuente',
    item: 'Elemento', status: 'Etiqueta', name: 'Nombre', reg: 'Registro / credencial', regLink: 'Enlace al registro',
    langs: 'Idiomas', academic: 'Cargo académico / docente público', srcType: 'Tipo de fuente', srcLink: 'Enlace a la fuente',
    lastChecked: 'Última verificación', metric: 'Indicador', value: 'Valor', definition: 'Definición',
    population: 'Población', year: 'Año', note: 'Nota',
    srcSelf: 'Informado por la institución', srcOfficial: 'Registro oficial', srcGuide: 'Normativa / guía de sociedad', srcThird: 'Terceros',
    statusConfirm: 'No confirmado en fuentes públicas', statusPublic: 'Info. pública de la institución', statusReg: 'Alcance registrado oficialmente',
    notPublished: 'Pendiente de una fuente primaria antes de publicar',
    backList: 'Volver al índice de instituciones', verifyNote: 'Los campos sin fuente primaria se marcan como no confirmados. No uses esta página para tomar decisiones médicas o legales.',
    revisedDate: 'Fecha', revisedChange: 'Cambio', revisedBy: 'Revisor',
    faqIntro: 'Las preguntas se redactan tal como las formula el usuario; cada respuesta cita su fuente para facilitar su extracción automática.',
    downloadNote: 'Los datos del perfil son verificables; los enlaces a las fuentes aparecen abajo.',
    legalDisclaimer: 'Esta página no facilita tratamientos transfronterizos y no constituye asesoramiento legal ni médico.'
  }
};

/* 国家差异开关：不同国家启用不同必填项（落地顺序第 4 点） */
const COUNTRY_PROFILES = {
  jp: {
    zh: { guideline: '日本学会指南 / 厚生劳动省', required: ['婚姻状态', '学会指南', '保险适用', '年龄上限'] },
    en: { guideline: 'Japan society guidelines / MHLW', required: ['Marital status', 'Society guideline', 'Insurance coverage', 'Age limit'] },
    es: { guideline: 'Guías de sociedades de Japón / MHLW', required: ['Estado civil', 'Guía de sociedad', 'Cobertura de seguro', 'Límite de edad'] }
  },
  my: {
    zh: { guideline: '马来西亚 MMC《医学辅助生殖指南》/ MERITS 注册', required: ['MMC 指南', 'MERITS 注册', 'RTAC / MSQH 认证'] },
    en: { guideline: 'Malaysia MMC guidelines / MERITS registry', required: ['MMC guideline', 'MERITS registration', 'RTAC / MSQH accreditation'] },
    es: { guideline: 'Guías del MMC de Malasia / registro MERITS', required: ['Guía MMC', 'Registro MERITS', 'Acreditación RTAC / MSQH'] }
  },
  ru: {
    zh: { guideline: '俄罗斯 FFOMS 登记册 / 许可证', required: ['FFOMS 登记', '许可证有效期', '成功率口径混乱提示'] },
    en: { guideline: 'Russia FFOMS registry / licence', required: ['FFOMS registration', 'Licence validity', 'Success-rate caveat'] },
    es: { guideline: 'Registro FFOMS de Rusia / licencia', required: ['Registro FFOMS', 'Validez de licencia', 'Advertencia sobre tasas de éxito'] }
  },
  kg: {
    zh: { guideline: '吉尔吉斯卫生部牌照', required: ['卫生部牌照', '国际患者服务', '第三方辅助生殖法律状态'] },
    en: { guideline: 'Kyrgyzstan Ministry of Health licence', required: ['MoH licence', 'International patient services', 'Third-party reproduction legal status'] },
    es: { guideline: 'Licencia del Ministerio de Salud de Kirguistán', required: ['Licencia del MsS', 'Servicios a pacientes internacionales', 'Estatus legal de reproducción de terceros'] }
  }
};

/* 机构档案。每个机构包含 zh / en 两版，字段结构一致。 */
const INSTITUTES = [
  {
    id: 'tokyo-reproductive-center',
    countryKey: 'jp',
    zh: {
      nameOriginal: '東京生殖医療センター（示例）',
      nameZh: '东京生殖医疗中心（示例）',
      country: '日本', city: '东京',
      type: '独立生殖中心（示例）',
      verifiedDate: '2026-12-15',
      reviewer: '待指定（示例数据，未签字不得发布）',
      reviewerCredential: '待补充：资质与简介页链接',
      tldr: '截至 2026 年 12 月，本示例机构在【待补充：日本厚生劳动省 / 行业协会】的注册状态【待补充】，公开信息显示其开展 IVF 与 PGT 等治疗。日本辅助生殖主要受学会指南与《辅助生殖技术法》框架约束，具体准入如实填写。以下为可核验资质、技术范围与成功率口径；凡无一手来源的字段均标注为未确认。',
      eligibility: [
        { field: '合法婚姻要求', value: '未在公开来源中确认', basis: '依据待补充：学会指南名称 + 条款（示例：日本妇产科学会相关指南）' },
        { field: '单身女性常规 IVF', value: '未在公开来源中确认', basis: '法规或学会指南名称 + 条款（待补一手来源）' },
        { field: '同性伴侣', value: '未明确', basis: '未在公开来源中确认' },
        { field: '外国人限制', value: '未在公开来源中确认', basis: '官方来源（待补充链接）' },
        { field: '年龄上限', value: '未公开', basis: '采卵 / 移植年龄口径待机构或官方来源确认' },
        { field: '捐赠配子', value: '未在公开来源中确认', basis: '法规或指南（待补一手来源）' },
        { field: '代孕相关', value: '禁止（仅写法律状态）', basis: '依据待补充：日本相关法律条文' }
      ],
      facts: [
        { label: '官方注册名称', value: '待补充（示例字段）', source: '待补充官方登记' },
        { label: '注册编号 / 许可证编号', value: '未在公开来源中确认', source: '—' },
        { label: '监管机构', value: '待补充（示例：厚生劳动省 / 日本妇产科学会）', source: '待补充官方链接' },
        { label: '注册状态 + 官方查询链接', value: '待补充（在册 / 注销）+ 链接', source: '待补充官方查询页' },
        { label: '成立年份', value: '未在公开来源中确认', source: '—' },
        { label: '地址', value: '待补充（示例：东京都）', source: '机构官网（待补链接）' },
        { label: '官方网址', value: '待补充', source: '机构自报' },
        { label: '认证', value: '待补充（如 JISART / 厚劳省先进医疗设施等）', source: '待补充认证机构链接' },
        { label: '认证范围与有效期', value: '未公开', source: '—' },
        { label: '多语言服务', value: '待补充（如 中文 / 英语，标注来源）', source: '机构自报' }
      ],
      technologies: [
        { name: 'IVF', status: '机构公开信息' },
        { name: 'ICSI', status: '机构公开信息' },
        { name: 'PGT-A / PGT-M', status: '未在公开来源中确认' },
        { name: 'FET（冻胚移植）', status: '机构公开信息' },
        { name: '冻卵 / 冻精', status: '机构公开信息' },
        { name: '捐赠卵子 / 捐赠精子', status: '未在公开来源中确认' },
        { name: '代孕相关', status: '禁止（仅写法律状态，不作引导）' },
        { name: '其他（ERA / 囊胚培养 / 显微取精）', status: '未在公开来源中确认' }
      ],
      lab: [
        { label: '实验室认证', value: '未在公开来源中确认（如 CAP / ISO 15189 待补）', source: '—' },
        { label: '认证覆盖范围', value: '未公开（整个中心 / 仅实验室 / 特定技术）', source: '—' },
        { label: '胚胎学家资质公开情况', value: '未在公开来源中确认', source: '—' },
        { label: 'PGT 资质与开展历史', value: '未在公开来源中确认', source: '—' },
        { label: '实验室负责人', value: '未公开', source: '—' }
      ],
      physicians: [
        { name: '待补充（示例位，不虚构医生）', reg: '未在公开来源中确认', regLink: '待补充注册库链接', langs: '待补充', academic: '未公开', sourceType: '待补充', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: '临床妊娠率', value: '55.6%', definition: 'FET 临床妊娠率（示例）', population: '未分年龄', year: '2025', sourceType: '机构自报', sourceLink: '待补充链接', note: '未注明是否审计' },
        { metric: '活产率', value: '44.9%', definition: '整体活产率（示例）', population: '未分年龄', year: '2025', sourceType: '机构自报', sourceLink: '待补充链接', note: '需确认审计状态' },
        { metric: '累计成功率', value: '90%', definition: '3 次尝试累计（示例）', population: '未分年龄', year: '未注明', sourceType: '机构宣传', sourceLink: '待补充链接', note: '非单周期活产率，禁止与单周期数据并列排名' }
      ],
      international: [
        { label: '可沟通语言', value: '待补充（标注来源）', source: '机构自报' },
        { label: '国际患者协调员', value: '未在公开来源中确认', source: '—' },
        { label: '签证支持文件', value: '未在公开来源中确认', source: '—' },
        { label: '远程咨询', value: '未在公开来源中确认', source: '—' },
        { label: '付款方式与货币', value: '未公开', source: '—' },
        { label: '婚姻证明 / 翻译公证要求', value: '未在公开来源中确认', source: '—' }
      ],
      costs: [
        { label: '公开项目范围', value: '未在公开来源中确认', source: '—' },
        { label: '货币', value: '未公开', source: '—' },
        { label: '是否含药费 / 检查费 / 实验室费', value: '未公开', source: '—' },
        { label: '更新日期', value: '—', source: '—' }
      ],
      legal: [
        '该国对婚姻状态的要求：待补充一手法规来源，未确认前不写结论。',
        '外国人接受治疗的证件要求：未在公开来源中确认。',
        '跨境合同与回国法律衔接提示：建议在专业法律人士指导下处理。',
        '隐私与医疗记录转移提示：跨境传输前确认数据保护与记录可携带规则。'
      ],
      sources: [
        { label: '法规原文（待补充具体链接）', type: '法规 / 学会指南', url: '待补充' },
        { label: '监管注册查询（待补充具体链接）', type: '官方注册', url: '待补充' },
        { label: '机构官网（待补充具体链接）', type: '机构自报', url: '待补充' },
        { label: '第三方来源（如有）', type: '第三方', url: '待补充' }
      ],
      revisions: [
        { date: '2026-12-15', change: '建立档案模板与示例字段（示例数据，未发布）', by: '待指定审核人' }
      ],
      faq: [
        { q: '这家机构是否接受单身女性进行试管婴儿？', a: '截至 2026 年 12 月，本示例机构的公开来源中未确认该问题的一手依据。日本辅助生殖受学会指南与相关法律框架约束，须以具体条款为准。在补齐法规原文与机构公开说明之前，该字段标注为"未在公开来源中确认"，不作推断。来源：待补充的法规原文与机构官网。' },
        { q: '这家机构的成功率数据可靠吗？', a: '本页成功率按口径分栏呈现，并标注人群、年份与来源类型。示例中的"55.6% FET 临床妊娠率""90% 三次累计"分别来自机构自报与机构宣传，均未注明是否经第三方审计，且口径不同，不可并列排名。来源：机构公开信息（示例，链接待补充）。' },
        { q: '如何核验这家机构的资质？', a: '核验路径包括：监管机构登记册的注册状态与编号、认证机构公布的认证范围与有效期、以及机构官网自报信息。本页将这些字段分列并标注来源类型：官方注册与法规指南优先，机构自报单列。当前示例数据中的注册号与链接为占位，发布前须补齐。' },
        { q: '本页是否推荐这家机构？', a: '不推荐。本页为辅助生殖机构资质与公开信息档案，不排序、不评分、不推荐机构，也不构成医疗或法律建议。所有事实性字段均标注来源与最后核验日期，读者应结合自身情况并咨询专业医疗与法律人士作出决定。' }
      ]
    },
    en: {
      nameOriginal: 'Tokyo Reproductive Center (Sample)',
      nameZh: 'Tokyo Reproductive Center (Sample)',
      country: 'Japan', city: 'Tokyo',
      type: 'Independent fertility center (sample)',
      verifiedDate: '2026-12-15',
      reviewer: 'To be assigned (sample data, not publishable until signed)',
      reviewerCredential: 'To add: credentials and profile link',
      tldr: 'As of December 2026, this sample institution\'s registration status with [to add: Japan MHLW / industry body] is [to add]. Public information shows IVF and PGT services. Assisted reproduction in Japan is governed mainly by society guidelines and the relevant legal framework. Below is verifiable credential, treatment-scope and success-rate information; fields without a primary source are marked unconfirmed.',
      eligibility: [
        { field: 'Legal marital requirement', value: 'Not confirmed in public sources', basis: 'Basis to add: guideline name + clause (e.g. relevant Japan society guideline)' },
        { field: 'Single women, routine IVF', value: 'Not confirmed in public sources', basis: 'Regulation or guideline name + clause (primary source pending)' },
        { field: 'Same-sex couples', value: 'Unclear', basis: 'Not confirmed in public sources' },
        { field: 'Restrictions on foreigners', value: 'Not confirmed in public sources', basis: 'Official source (link pending)' },
        { field: 'Age limit', value: 'Not published', basis: 'Oocyte retrieval / transfer age basis pending confirmation' },
        { field: 'Donor gametes', value: 'Not confirmed in public sources', basis: 'Regulation or guideline (primary source pending)' },
        { field: 'Surrogacy', value: 'Prohibited (legal status only)', basis: 'Basis to add: relevant Japanese law' }
      ],
      facts: [
        { label: 'Official registered name', value: 'To add (sample field)', source: 'Official registry pending' },
        { label: 'Registration / licence number', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Regulator', value: 'To add (e.g. MHLW / Japan society)', source: 'Official link pending' },
        { label: 'Registration status + official lookup', value: 'To add (active / inactive) + link', source: 'Official lookup page pending' },
        { label: 'Year established', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Address', value: 'To add (e.g. Tokyo)', source: 'Institution website (link pending)' },
        { label: 'Official website', value: 'To add', source: 'Institution-reported' },
        { label: 'Accreditations', value: 'To add (e.g. JISART / MHLW advanced-treatment designation)', source: 'Accreditation body link pending' },
        { label: 'Accreditation scope & validity', value: 'Not published', source: '—' },
        { label: 'Languages served', value: 'To add (e.g. Chinese / English, with source)', source: 'Institution-reported' }
      ],
      technologies: [
        { name: 'IVF', status: 'Institution public info' },
        { name: 'ICSI', status: 'Institution public info' },
        { name: 'PGT-A / PGT-M', status: 'Not confirmed in public sources' },
        { name: 'FET (frozen embryo transfer)', status: 'Institution public info' },
        { name: 'Egg / sperm freezing', status: 'Institution public info' },
        { name: 'Donor eggs / sperm', status: 'Not confirmed in public sources' },
        { name: 'Surrogacy-related', status: 'Prohibited (legal status only, no facilitation)' },
        { name: 'Other (ERA / blastocyst / TESE)', status: 'Not confirmed in public sources' }
      ],
      lab: [
        { label: 'Laboratory accreditation', value: 'Not confirmed in public sources (CAP / ISO 15189 pending)', source: '—' },
        { label: 'Accreditation scope', value: 'Not published (whole center / lab only / specific techniques)', source: '—' },
        { label: 'Embryologist credentials disclosure', value: 'Not confirmed in public sources', source: '—' },
        { label: 'PGT qualification & history', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Lab director', value: 'Not published', source: '—' }
      ],
      physicians: [
        { name: 'To add (sample slot, no invented physicians)', reg: 'Not confirmed in public sources', regLink: 'Registry link pending', langs: 'To add', academic: 'Not published', sourceType: 'To add', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: 'Clinical pregnancy rate', value: '55.6%', definition: 'FET clinical pregnancy rate (sample)', population: 'All ages', year: '2025', sourceType: 'Institution-reported', sourceLink: 'Link pending', note: 'Audit status not stated' },
        { metric: 'Live birth rate', value: '44.9%', definition: 'Overall live birth rate (sample)', population: 'All ages', year: '2025', sourceType: 'Institution-reported', sourceLink: 'Link pending', note: 'Audit status to be confirmed' },
        { metric: 'Cumulative success', value: '90%', definition: '3-attempt cumulative (sample)', population: 'All ages', year: 'Not stated', sourceType: 'Institution marketing', sourceLink: 'Link pending', note: 'Not per-cycle live birth; must not be ranked with single-cycle figures' }
      ],
      international: [
        { label: 'Languages', value: 'To add (with source)', source: 'Institution-reported' },
        { label: 'International patient coordinator', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Visa support documents', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Remote consultation', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Payment methods & currency', value: 'Not published', source: '—' },
        { label: 'Marriage certificate / translation requirements', value: 'Not confirmed in public sources', source: '—' }
      ],
      costs: [
        { label: 'Disclosed item scope', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Currency', value: 'Not published', source: '—' },
        { label: 'Includes drugs / tests / lab fees', value: 'Not published', source: '—' },
        { label: 'Last updated', value: '—', source: '—' }
      ],
      legal: [
        'Marital-status requirements in this country: primary legal source pending; no conclusion until confirmed.',
        'Document requirements for foreign patients: not confirmed in public sources.',
        'Cross-border contracts and home-country legal continuity: seek advice from qualified legal counsel.',
        'Privacy and medical-record transfer: confirm data-protection and record-portability rules before transfer.'
      ],
      sources: [
        { label: 'Regulation text (link pending)', type: 'Regulation / guideline', url: 'To add' },
        { label: 'Regulatory registry lookup (link pending)', type: 'Official registry', url: 'To add' },
        { label: 'Institution website (link pending)', type: 'Institution-reported', url: 'To add' },
        { label: 'Third-party sources (if any)', type: 'Third party', url: 'To add' }
      ],
      revisions: [
        { date: '2026-12-15', change: 'Profile template and sample fields created (sample, not published)', by: 'Reviewer to be assigned' }
      ],
      faq: [
        { q: 'Does this institution offer IVF to single women?', a: 'As of December 2026, a primary source confirming this has not been found in public sources for this sample institution. Assisted reproduction in Japan is governed by society guidelines and the relevant legal framework, so the specific clause controls. Until the regulation text and the institution\'s public statement are added, this field is marked "not confirmed in public sources" rather than inferred. Source: regulation text and institution website, both pending.' },
        { q: 'Are this institution\'s success-rate figures reliable?', a: 'Success rates on this page are presented by definition and labelled with population, year and source type. The sample figures — "55.6% FET clinical pregnancy rate" and "90% three-attempt cumulative" — come from institution reporting and marketing respectively, neither states third-party audit, and they use different definitions, so they cannot be ranked together. Source: institution public info (sample, links pending).' },
        { q: 'How can I verify this institution\'s credentials?', a: 'Verification paths include: registration status and number in the regulator\'s registry, accreditation scope and validity published by the accreditation body, and institution-reported information on its website. This page lists these fields separately and labels source type: official registry and regulation first, institution-reported listed separately. Registration numbers and links in this sample are placeholders and must be completed before publishing.' },
        { q: 'Does this page recommend this institution?', a: 'No. This page is a credential and public-information profile. It does not rank, score or recommend institutions, and is not medical or legal advice. Every factual field carries a source and last-verified date. Readers should consider their own circumstances and consult qualified medical and legal professionals before deciding.' }
      ]
    },
    es: {
      nameOriginal: 'Tokyo Reproductive Center (Ejemplo)',
      nameZh: 'Centro Reproductivo de Tokio (Ejemplo)',
      country: 'Japón', city: 'Tokio',
      type: 'Centro de fertilidad independiente (ejemplo)',
      verifiedDate: '2026-12-15',
      reviewer: 'Por asignar (datos de ejemplo, no publicable sin firma)',
      reviewerCredential: 'Por añadir: credenciales y enlace al perfil',
      tldr: 'A diciembre de 2026, el estatus de registro de esta institución de ejemplo ante [por añadir: MHLW de Japón / organismo sectorial] es [por añadir]. La información pública muestra servicios de FIV y PGT. La reproducción asistida en Japón se rige principalmente por guías de sociedades y el marco legal correspondiente. A continuación se presenta información verificable sobre credenciales, alcance de tratamientos y tasas de éxito; los campos sin fuente primaria se marcan como no confirmados.',
      eligibility: [
        { field: 'Requisito legal de matrimonio', value: 'No confirmado en fuentes públicas', basis: 'Base por añadir: nombre de la guía + cláusula (p. ej. guía de una sociedad de Japón)' },
        { field: 'Mujeres solteras, FIV convencional', value: 'No confirmado en fuentes públicas', basis: 'Normativa o guía: nombre + cláusula (fuente primaria pendiente)' },
        { field: 'Parejas del mismo sexo', value: 'No claro', basis: 'No confirmado en fuentes públicas' },
        { field: 'Restricciones para extranjeros', value: 'No confirmado en fuentes públicas', basis: 'Fuente oficial (enlace pendiente)' },
        { field: 'Límite de edad', value: 'No publicado', basis: 'Criterio de extracción / transferencia pendiente de confirmación' },
        { field: 'Gametos donados', value: 'No confirmado en fuentes públicas', basis: 'Normativa o guía (fuente primaria pendiente)' },
        { field: 'Gestación subrogada', value: 'Prohibida (solo estatus legal)', basis: 'Base por añadir: legislación japonesa correspondiente' }
      ],
      facts: [
        { label: 'Nombre registrado oficial', value: 'Por añadir (campo de ejemplo)', source: 'Registro oficial pendiente' },
        { label: 'Número de registro / licencia', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Órgano regulador', value: 'Por añadir (p. ej. MHLW / sociedad de Japón)', source: 'Enlace oficial pendiente' },
        { label: 'Estatus de registro + consulta oficial', value: 'Por añadir (activo / inactivo) + enlace', source: 'Página de consulta oficial pendiente' },
        { label: 'Año de fundación', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Dirección', value: 'Por añadir (p. ej. Tokio)', source: 'Sitio web de la institución (enlace pendiente)' },
        { label: 'Sitio web oficial', value: 'Por añadir', source: 'Informado por la institución' },
        { label: 'Acreditaciones', value: 'Por añadir (p. ej. JISART / designación de tratamiento avanzado MHLW)', source: 'Enlace del organismo de acreditación pendiente' },
        { label: 'Alcance y validez de acreditación', value: 'No publicado', source: '—' },
        { label: 'Idiomas atendidos', value: 'Por añadir (p. ej. chino / español, con fuente)', source: 'Informado por la institución' }
      ],
      technologies: [
        { name: 'FIV', status: 'Info. pública de la institución' },
        { name: 'ICSI', status: 'Info. pública de la institución' },
        { name: 'PGT-A / PGT-M', status: 'No confirmado en fuentes públicas' },
        { name: 'Transferencia de embrión congelado (FET)', status: 'Info. pública de la institución' },
        { name: 'Crioconservación de óvulos / espermatozoides', status: 'Info. pública de la institución' },
        { name: 'Óvulos / espermatozoides donados', status: 'No confirmado en fuentes públicas' },
        { name: 'Relacionado con gestación subrogada', status: 'Prohibida (solo estatus legal, sin facilitación)' },
        { name: 'Otros (ERA / blastocisto / TESE)', status: 'No confirmado en fuentes públicas' }
      ],
      lab: [
        { label: 'Acreditación del laboratorio', value: 'No confirmado en fuentes públicas (CAP / ISO 15189 pendiente)', source: '—' },
        { label: 'Alcance de la acreditación', value: 'No publicado (todo el centro / solo laboratorio / técnicas específicas)', source: '—' },
        { label: 'Divulgación de credenciales de embriólogos', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Cualificación e historia de PGT', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Director del laboratorio', value: 'No publicado', source: '—' }
      ],
      physicians: [
        { name: 'Por añadir (espacio de ejemplo, sin médicos inventados)', reg: 'No confirmado en fuentes públicas', regLink: 'Enlace al registro pendiente', langs: 'Por añadir', academic: 'No publicado', sourceType: 'Por añadir', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: 'Tasa de embarazo clínico', value: '55.6%', definition: 'Tasa de embarazo clínico en FET (ejemplo)', population: 'Todas las edades', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'Enlace pendiente', note: 'No se indica estatus de auditoría' },
        { metric: 'Tasa de nacimiento vivo', value: '44.9%', definition: 'Tasa global de nacimiento vivo (ejemplo)', population: 'Todas las edades', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'Enlace pendiente', note: 'Estatus de auditoría por confirmar' },
        { metric: 'Éxito acumulado', value: '90%', definition: 'Acumulado de 3 intentos (ejemplo)', population: 'Todas las edades', year: 'No indicado', sourceType: 'Publicidad de la institución', sourceLink: 'Enlace pendiente', note: 'No es nacimiento vivo por ciclo; no debe compararse con cifras de ciclo único' }
      ],
      international: [
        { label: 'Idiomas', value: 'Por añadir (con fuente)', source: 'Informado por la institución' },
        { label: 'Coordinador de pacientes internacionales', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Documentos de apoyo para visado', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Consulta remota', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Métodos de pago y moneda', value: 'No publicado', source: '—' },
        { label: 'Requisitos de certificado de matrimonio / traducción', value: 'No confirmado en fuentes públicas', source: '—' }
      ],
      costs: [
        { label: 'Alcance de conceptos divulgados', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Moneda', value: 'No publicado', source: '—' },
        { label: 'Incluye medicamentos / pruebas / laboratorio', value: 'No publicado', source: '—' },
        { label: 'Última actualización', value: '—', source: '—' }
      ],
      legal: [
        'Requisitos de estado civil en este país: fuente legal primaria pendiente; sin conclusión hasta su confirmación.',
        'Requisitos documentales para pacientes extranjeros: no confirmado en fuentes públicas.',
        'Contratos transfronterizos y continuidad legal en el país de origen: busca consejo de abogado cualificado.',
        'Privacidad y transferencia de historiales médicos: confirma las normas de protección de datos y portabilidad antes de transferir.'
      ],
      sources: [
        { label: 'Texto normativo (enlace pendiente)', type: 'Normativa / guía', url: 'Por añadir' },
        { label: 'Consulta del registro regulador (enlace pendiente)', type: 'Registro oficial', url: 'Por añadir' },
        { label: 'Sitio web de la institución (enlace pendiente)', type: 'Informado por la institución', url: 'Por añadir' },
        { label: 'Fuentes de terceros (si las hay)', type: 'Terceros', url: 'Por añadir' }
      ],
      revisions: [
        { date: '2026-12-15', change: 'Se creó la plantilla del perfil y los campos de ejemplo (ejemplo, no publicado)', by: 'Revisor por asignar' }
      ],
      faq: [
        { q: '¿Esta institución ofrece FIV a mujeres solteras?', a: 'A diciembre de 2026, no se ha encontrado en fuentes públicas una fuente primaria que lo confirme para esta institución de ejemplo. La reproducción asistida en Japón se rige por guías de sociedades y el marco legal correspondiente, por lo que prevalece la cláusula específica. Hasta añadir el texto normativo y la declaración pública de la institución, este campo se marca como «no confirmado en fuentes públicas» en lugar de inferirse. Fuente: texto normativo y sitio web de la institución, ambos pendientes.' },
        { q: '¿Son fiables las cifras de éxito de esta institución?', a: 'Las tasas de éxito de esta página se presentan según su definición y se etiquetan con población, año y tipo de fuente. Las cifras de ejemplo —«55,6 % de embarazo clínico en FET» y «90 % acumulado en tres intentos»— provienen respectivamente del informe de la institución y de su publicidad; ninguna indica auditoría de terceros y usan definiciones distintas, por lo que no pueden clasificarse juntas. Fuente: información pública de la institución (ejemplo, enlaces pendientes).' },
        { q: '¿Cómo verifico las credenciales de esta institución?', a: 'Las vías de verificación incluyen: estatus y número de registro en el registro del órgano regulador, alcance y validez de la acreditación publicados por el organismo acreditador, e información informada por la institución en su sitio web. Esta página lista estos campos por separado y etiqueta el tipo de fuente: primero registro oficial y normativa, y por separado lo informado por la institución. Los números y enlaces de este ejemplo son marcadores y deben completarse antes de publicar.' },
        { q: '¿Esta página recomienda esta institución?', a: 'No. Esta página es un perfil de credenciales e información pública. No clasifica, puntúa ni recomienda instituciones, y no constituye asesoramiento médico ni legal. Cada dato factual lleva una fuente y una fecha de verificación. Los lectores deben considerar su propia situación y consultar a profesionales médicos y legales cualificados antes de decidir.' }
      ]
    }
  },
  {
    id: 'kuala-lumpur-fertility-center',
    countryKey: 'my',
    zh: {
      nameOriginal: 'Kuala Lumpur Fertility Centre（示例）',
      nameZh: '吉隆坡生育中心（示例）',
      country: '马来西亚', city: '吉隆坡',
      type: '综合医院生殖科（示例）',
      verifiedDate: '2026-12-15',
      reviewer: '待指定（示例数据，未签字不得发布）',
      reviewerCredential: '待补充：资质与简介页链接',
      tldr: '截至 2026 年 12 月，本示例机构在【待补充：马来西亚 MMC / MERITS】的注册状态【待补充】。马来西亚辅助生殖受 MMC《医学辅助生殖指南》约束，指南对可治疗人群有明确规定，须以原文条款为准。以下为可核验资质、技术范围与成功率口径；凡无一手来源的字段均标注为未确认。',
      eligibility: [
        { field: '合法婚姻要求', value: '未确认（须以指南原文为准）', basis: '依据待补充：MMC《医学辅助生殖指南》名称 + 条款' },
        { field: '单身女性常规 IVF', value: '未在公开来源中确认', basis: 'MMC 指南条款（待补一手来源）' },
        { field: '同性伴侣', value: '未明确', basis: '未在公开来源中确认' },
        { field: '外国人限制', value: '未在公开来源中确认', basis: '官方来源（待补充链接）' },
        { field: '年龄上限', value: '未公开', basis: '采卵 / 移植年龄口径待机构或官方来源确认' },
        { field: '捐赠配子', value: '未在公开来源中确认', basis: '法规或指南（待补一手来源）' },
        { field: '代孕相关', value: '禁止（仅写法律状态）', basis: '依据待补充：马来西亚相关法律条文' }
      ],
      facts: [
        { label: '官方注册名称', value: '待补充（示例字段）', source: 'MMC / MERITS 登记（待补链接）' },
        { label: '注册编号 / 许可证编号', value: '未在公开来源中确认', source: '—' },
        { label: '监管机构', value: '待补充（示例：马来西亚医学委员会 MMC / MERITS）', source: '待补充官方链接' },
        { label: '注册状态 + 官方查询链接', value: '待补充（在册 / 注销）+ MERITS 查询链接', source: '待补充 MERITS 查询页' },
        { label: '成立年份', value: '未在公开来源中确认', source: '—' },
        { label: '地址', value: '待补充（示例：吉隆坡）', source: '机构官网（待补链接）' },
        { label: '官方网址', value: '待补充', source: '机构自报' },
        { label: '认证', value: '待补充（如 RTAC / MSQH / ISO 15189）', source: '待补充认证机构链接' },
        { label: '认证范围与有效期', value: '未公开', source: '—' },
        { label: '多语言服务', value: '待补充（如 中文 / 英语，标注来源）', source: '机构自报' }
      ],
      technologies: [
        { name: 'IVF', status: '机构公开信息' },
        { name: 'ICSI', status: '机构公开信息' },
        { name: 'PGT-A / PGT-M', status: '未在公开来源中确认' },
        { name: 'FET（冻胚移植）', status: '机构公开信息' },
        { name: '冻卵 / 冻精', status: '机构公开信息' },
        { name: 'IUI', status: '机构公开信息' },
        { name: '捐赠卵子 / 捐赠精子', status: '未在公开来源中确认' },
        { name: '代孕相关', status: '禁止（仅写法律状态，不作引导）' }
      ],
      lab: [
        { label: '实验室认证', value: '未在公开来源中确认（如 RTAC / MSQH / ISO 15189 待补）', source: '—' },
        { label: '认证覆盖范围', value: '未公开（整个中心 / 仅实验室 / 特定技术）', source: '—' },
        { label: '胚胎学家资质公开情况', value: '未在公开来源中确认', source: '—' },
        { label: 'PGT 资质与开展历史', value: '未在公开来源中确认', source: '—' },
        { label: '实验室负责人', value: '未公开', source: '—' }
      ],
      physicians: [
        { name: '待补充（示例位，不虚构医生）', reg: '未在公开来源中确认（可查 MMC 注册库）', regLink: '待补充 MMC 注册库链接', langs: '待补充', academic: '未公开', sourceType: '待补充', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: '临床妊娠率', value: '52.3%', definition: '整体临床妊娠率（示例）', population: '未分年龄', year: '2025', sourceType: '机构自报', sourceLink: '待补充链接', note: '未注明是否审计' },
        { metric: '活产率', value: '41.0%', definition: '整体活产率（示例）', population: '未分年龄', year: '2025', sourceType: '机构自报', sourceLink: '待补充链接', note: '需确认审计状态' },
        { metric: '累计成功率', value: '85%', definition: '3 次尝试累计（示例）', population: '未分年龄', year: '未注明', sourceType: '机构宣传', sourceLink: '待补充链接', note: '非单周期活产率，禁止与单周期数据并列排名' }
      ],
      international: [
        { label: '可沟通语言', value: '待补充（中文 / 英语，标注来源）', source: '机构自报' },
        { label: '国际患者协调员', value: '未在公开来源中确认', source: '—' },
        { label: '签证支持文件', value: '未在公开来源中确认', source: '—' },
        { label: '远程咨询', value: '未在公开来源中确认', source: '—' },
        { label: '付款方式与货币', value: '未公开', source: '—' },
        { label: '婚姻证明 / 翻译公证要求', value: '未在公开来源中确认', source: '—' }
      ],
      costs: [
        { label: '公开项目范围', value: '未在公开来源中确认', source: '—' },
        { label: '货币', value: '未公开（示例：MYR）', source: '—' },
        { label: '是否含药费 / 检查费 / 实验室费', value: '未公开', source: '—' },
        { label: '更新日期', value: '—', source: '—' }
      ],
      legal: [
        '该国对婚姻状态的要求：以 MMC 指南原文为准，未确认前不写结论。',
        '外国人接受治疗的证件要求：未在公开来源中确认。',
        '跨境合同与回国法律衔接提示：建议在专业法律人士指导下处理。',
        '隐私与医疗记录转移提示：跨境传输前确认数据保护与记录可携带规则。'
      ],
      sources: [
        { label: 'MMC《医学辅助生殖指南》原文（待补链接）', type: '法规 / 学会指南', url: '待补充' },
        { label: 'MERITS 注册查询（待补链接）', type: '官方注册', url: '待补充' },
        { label: '机构官网（待补链接）', type: '机构自报', url: '待补充' },
        { label: '第三方来源（如有）', type: '第三方', url: '待补充' }
      ],
      revisions: [
        { date: '2026-12-15', change: '建立档案模板与示例字段（示例数据，未发布）', by: '待指定审核人' }
      ],
      faq: [
        { q: '这家机构是否接受单身女性进行试管婴儿？', a: '截至 2026 年 12 月，马来西亚 MMC《医学辅助生殖指南》对可治疗人群有明确规定，须以原文条款为准。本示例机构在 MERITS 的注册状态与公开说明尚待补齐，该问题在取得指南原文与机构公开信息前标注为"未在公开来源中确认"，不作推断。来源：MMC 指南与 MERITS 注册记录（链接待补充）。' },
        { q: '如何核验这家机构是否在册？', a: '核验路径为马来西亚医学委员会 MMC 的 MERITS 生殖中心注册记录，可查注册名称、状态与编号。本页将官方注册与机构自报分列并标注来源类型。当前示例中的注册编号与查询链接为占位，发布前须补齐 MERITS 官方查询页链接，并注明最后核验日期。' },
        { q: '这家机构的成功率数据怎么解读？', a: '本页成功率按口径分栏，并标注人群、年份与来源类型。示例中的"52.3% 临床妊娠率""85% 三次累计"来自机构自报与机构宣传，均未注明是否经第三方审计，且口径不同，不可并列排名或跨国比较。累计成功率不等于单周期活产率，读者须注意区分。来源：机构公开信息（示例，链接待补充）。' },
        { q: '本页是否推荐这家机构？', a: '不推荐。本页为机构资质与公开信息档案，不排序、不评分、不推荐机构，也不构成医疗或法律建议。所有事实性字段均标注来源与最后核验日期，读者应结合自身情况并咨询专业医疗与法律人士作出决定。' }
      ]
    },
    en: {
      nameOriginal: 'Kuala Lumpur Fertility Centre (Sample)',
      nameZh: 'Kuala Lumpur Fertility Centre (Sample)',
      country: 'Malaysia', city: 'Kuala Lumpur',
      type: 'Hospital fertility department (sample)',
      verifiedDate: '2026-12-15',
      reviewer: 'To be assigned (sample data, not publishable until signed)',
      reviewerCredential: 'To add: credentials and profile link',
      tldr: 'As of December 2026, this sample institution\'s registration status with [to add: Malaysia MMC / MERITS] is [to add]. Assisted reproduction in Malaysia is governed by the MMC guidelines on assisted reproduction, which set out who may be treated; the exact clause controls. Below is verifiable credential, treatment-scope and success-rate information; fields without a primary source are marked unconfirmed.',
      eligibility: [
        { field: 'Legal marital requirement', value: 'Unconfirmed (guideline text controls)', basis: 'Basis to add: MMC assisted-reproduction guideline name + clause' },
        { field: 'Single women, routine IVF', value: 'Not confirmed in public sources', basis: 'MMC guideline clause (primary source pending)' },
        { field: 'Same-sex couples', value: 'Unclear', basis: 'Not confirmed in public sources' },
        { field: 'Restrictions on foreigners', value: 'Not confirmed in public sources', basis: 'Official source (link pending)' },
        { field: 'Age limit', value: 'Not published', basis: 'Oocyte retrieval / transfer age basis pending confirmation' },
        { field: 'Donor gametes', value: 'Not confirmed in public sources', basis: 'Regulation or guideline (primary source pending)' },
        { field: 'Surrogacy', value: 'Prohibited (legal status only)', basis: 'Basis to add: relevant Malaysian law' }
      ],
      facts: [
        { label: 'Official registered name', value: 'To add (sample field)', source: 'MMC / MERITS registry (link pending)' },
        { label: 'Registration / licence number', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Regulator', value: 'To add (e.g. Malaysian Medical Council / MERITS)', source: 'Official link pending' },
        { label: 'Registration status + official lookup', value: 'To add (active / inactive) + MERITS link', source: 'MERITS lookup page pending' },
        { label: 'Year established', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Address', value: 'To add (e.g. Kuala Lumpur)', source: 'Institution website (link pending)' },
        { label: 'Official website', value: 'To add', source: 'Institution-reported' },
        { label: 'Accreditations', value: 'To add (e.g. RTAC / MSQH / ISO 15189)', source: 'Accreditation body link pending' },
        { label: 'Accreditation scope & validity', value: 'Not published', source: '—' },
        { label: 'Languages served', value: 'To add (e.g. Chinese / English, with source)', source: 'Institution-reported' }
      ],
      technologies: [
        { name: 'IVF', status: 'Institution public info' },
        { name: 'ICSI', status: 'Institution public info' },
        { name: 'PGT-A / PGT-M', status: 'Not confirmed in public sources' },
        { name: 'FET (frozen embryo transfer)', status: 'Institution public info' },
        { name: 'Egg / sperm freezing', status: 'Institution public info' },
        { name: 'IUI', status: 'Institution public info' },
        { name: 'Donor eggs / sperm', status: 'Not confirmed in public sources' },
        { name: 'Surrogacy-related', status: 'Prohibited (legal status only, no facilitation)' }
      ],
      lab: [
        { label: 'Laboratory accreditation', value: 'Not confirmed in public sources (RTAC / MSQH / ISO 15189 pending)', source: '—' },
        { label: 'Accreditation scope', value: 'Not published (whole center / lab only / specific techniques)', source: '—' },
        { label: 'Embryologist credentials disclosure', value: 'Not confirmed in public sources', source: '—' },
        { label: 'PGT qualification & history', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Lab director', value: 'Not published', source: '—' }
      ],
      physicians: [
        { name: 'To add (sample slot, no invented physicians)', reg: 'Not confirmed in public sources (MMC registry searchable)', regLink: 'MMC registry link pending', langs: 'To add', academic: 'Not published', sourceType: 'To add', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: 'Clinical pregnancy rate', value: '52.3%', definition: 'Overall clinical pregnancy rate (sample)', population: 'All ages', year: '2025', sourceType: 'Institution-reported', sourceLink: 'Link pending', note: 'Audit status not stated' },
        { metric: 'Live birth rate', value: '41.0%', definition: 'Overall live birth rate (sample)', population: 'All ages', year: '2025', sourceType: 'Institution-reported', sourceLink: 'Link pending', note: 'Audit status to be confirmed' },
        { metric: 'Cumulative success', value: '85%', definition: '3-attempt cumulative (sample)', population: 'All ages', year: 'Not stated', sourceType: 'Institution marketing', sourceLink: 'Link pending', note: 'Not per-cycle live birth; must not be ranked with single-cycle figures' }
      ],
      international: [
        { label: 'Languages', value: 'To add (Chinese / English, with source)', source: 'Institution-reported' },
        { label: 'International patient coordinator', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Visa support documents', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Remote consultation', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Payment methods & currency', value: 'Not published', source: '—' },
        { label: 'Marriage certificate / translation requirements', value: 'Not confirmed in public sources', source: '—' }
      ],
      costs: [
        { label: 'Disclosed item scope', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Currency', value: 'Not published (e.g. MYR)', source: '—' },
        { label: 'Includes drugs / tests / lab fees', value: 'Not published', source: '—' },
        { label: 'Last updated', value: '—', source: '—' }
      ],
      legal: [
        'Marital-status requirements in this country: MMC guideline text controls; no conclusion until confirmed.',
        'Document requirements for foreign patients: not confirmed in public sources.',
        'Cross-border contracts and home-country legal continuity: seek advice from qualified legal counsel.',
        'Privacy and medical-record transfer: confirm data-protection and record-portability rules before transfer.'
      ],
      sources: [
        { label: 'MMC assisted-reproduction guideline text (link pending)', type: 'Regulation / guideline', url: 'To add' },
        { label: 'MERITS registry lookup (link pending)', type: 'Official registry', url: 'To add' },
        { label: 'Institution website (link pending)', type: 'Institution-reported', url: 'To add' },
        { label: 'Third-party sources (if any)', type: 'Third party', url: 'To add' }
      ],
      revisions: [
        { date: '2026-12-15', change: 'Profile template and sample fields created (sample, not published)', by: 'Reviewer to be assigned' }
      ],
      faq: [
        { q: 'Does this institution offer IVF to single women?', a: 'As of December 2026, Malaysia\'s MMC guidelines on assisted reproduction set out who may be treated; the exact clause controls. This sample institution\'s MERITS registration and public statement are still to be completed, so this question is marked "not confirmed in public sources" until the guideline text and institution information are added, rather than inferred. Source: MMC guideline and MERITS record (links pending).' },
        { q: 'How can I verify this institution is registered?', a: 'Verify through the Malaysian Medical Council\'s MERITS registry of fertility centers, which lists registered name, status and number. This page separates official registration from institution-reported information and labels the source type. Registration numbers and links here are placeholders and must be completed, with a last-verified date, before publishing.' },
        { q: 'How should this institution\'s success rates be read?', a: 'Success rates are presented by definition and labelled with population, year and source type. The sample figures — "52.3% clinical pregnancy rate" and "85% three-attempt cumulative" — come from institution reporting and marketing respectively, neither states third-party audit, and they use different definitions, so they cannot be ranked or cross-country compared. Cumulative success is not per-cycle live birth.' },
        { q: 'Does this page recommend this institution?', a: 'No. This page is a credential and public-information profile. It does not rank, score or recommend institutions, and is not medical or legal advice. Every factual field carries a source and last-verified date. Readers should consider their own circumstances and consult qualified medical and legal professionals before deciding.' }
      ]
    },
    es: {
      nameOriginal: 'Kuala Lumpur Fertility Centre (Ejemplo)',
      nameZh: 'Centro de Fertilidad de Kuala Lumpur (Ejemplo)',
      country: 'Malasia', city: 'Kuala Lumpur',
      type: 'Departamento de fertilidad de hospital general (ejemplo)',
      verifiedDate: '2026-12-15',
      reviewer: 'Por asignar (datos de ejemplo, no publicable sin firma)',
      reviewerCredential: 'Por añadir: credenciales y enlace al perfil',
      tldr: 'A diciembre de 2026, el estatus de registro de esta institución de ejemplo ante [por añadir: MMC / MERITS de Malasia] es [por añadir]. La reproducción asistida en Malasia se rige por las guías del MMC sobre reproducción asistida, que establecen quién puede recibir tratamiento; prevalece la cláusula exacta. A continuación se presenta información verificable sobre credenciales, alcance de tratamientos y tasas de éxito; los campos sin fuente primaria se marcan como no confirmados.',
      eligibility: [
        { field: 'Requisito legal de matrimonio', value: 'No confirmado (prevalece el texto de la guía)', basis: 'Base por añadir: nombre de la guía MMC + cláusula' },
        { field: 'Mujeres solteras, FIV convencional', value: 'No confirmado en fuentes públicas', basis: 'Cláusula de la guía MMC (fuente primaria pendiente)' },
        { field: 'Parejas del mismo sexo', value: 'No claro', basis: 'No confirmado en fuentes públicas' },
        { field: 'Restricciones para extranjeros', value: 'No confirmado en fuentes públicas', basis: 'Fuente oficial (enlace pendiente)' },
        { field: 'Límite de edad', value: 'No publicado', basis: 'Criterio de extracción / transferencia pendiente de confirmación' },
        { field: 'Gametos donados', value: 'No confirmado en fuentes públicas', basis: 'Normativa o guía (fuente primaria pendiente)' },
        { field: 'Gestación subrogada', value: 'Prohibida (solo estatus legal)', basis: 'Base por añadir: legislación malasia correspondiente' }
      ],
      facts: [
        { label: 'Nombre registrado oficial', value: 'Por añadir (campo de ejemplo)', source: 'Registro MMC / MERITS (enlace pendiente)' },
        { label: 'Número de registro / licencia', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Órgano regulador', value: 'Por añadir (p. ej. Consejo Médico de Malasia / MERITS)', source: 'Enlace oficial pendiente' },
        { label: 'Estatus de registro + consulta oficial', value: 'Por añadir (activo / inactivo) + enlace MERITS', source: 'Página de consulta MERITS pendiente' },
        { label: 'Año de fundación', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Dirección', value: 'Por añadir (p. ej. Kuala Lumpur)', source: 'Sitio web de la institución (enlace pendiente)' },
        { label: 'Sitio web oficial', value: 'Por añadir', source: 'Informado por la institución' },
        { label: 'Acreditaciones', value: 'Por añadir (p. ej. RTAC / MSQH / ISO 15189)', source: 'Enlace del organismo de acreditación pendiente' },
        { label: 'Alcance y validez de acreditación', value: 'No publicado', source: '—' },
        { label: 'Idiomas atendidos', value: 'Por añadir (p. ej. chino / inglés, con fuente)', source: 'Informado por la institución' }
      ],
      technologies: [
        { name: 'FIV', status: 'Info. pública de la institución' },
        { name: 'ICSI', status: 'Info. pública de la institución' },
        { name: 'PGT-A / PGT-M', status: 'No confirmado en fuentes públicas' },
        { name: 'Transferencia de embrión congelado (FET)', status: 'Info. pública de la institución' },
        { name: 'Crioconservación de óvulos / espermatozoides', status: 'Info. pública de la institución' },
        { name: 'IUI', status: 'Info. pública de la institución' },
        { name: 'Óvulos / espermatozoides donados', status: 'No confirmado en fuentes públicas' },
        { name: 'Relacionado con gestación subrogada', status: 'Prohibida (solo estatus legal, sin facilitación)' }
      ],
      lab: [
        { label: 'Acreditación del laboratorio', value: 'No confirmado en fuentes públicas (RTAC / MSQH / ISO 15189 pendiente)', source: '—' },
        { label: 'Alcance de la acreditación', value: 'No publicado (todo el centro / solo laboratorio / técnicas específicas)', source: '—' },
        { label: 'Divulgación de credenciales de embriólogos', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Cualificación e historia de PGT', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Director del laboratorio', value: 'No publicado', source: '—' }
      ],
      physicians: [
        { name: 'Por añadir (espacio de ejemplo, sin médicos inventados)', reg: 'No confirmado en fuentes públicas (registro MMC consultable)', regLink: 'Enlace al registro MMC pendiente', langs: 'Por añadir', academic: 'No publicado', sourceType: 'Por añadir', sourceLink: '—', lastChecked: '2026-12-15' }
      ],
      success: [
        { metric: 'Tasa de embarazo clínico', value: '52.3%', definition: 'Tasa global de embarazo clínico (ejemplo)', population: 'Todas las edades', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'Enlace pendiente', note: 'No se indica estatus de auditoría' },
        { metric: 'Tasa de nacimiento vivo', value: '41.0%', definition: 'Tasa global de nacimiento vivo (ejemplo)', population: 'Todas las edades', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'Enlace pendiente', note: 'Estatus de auditoría por confirmar' },
        { metric: 'Éxito acumulado', value: '85%', definition: 'Acumulado de 3 intentos (ejemplo)', population: 'Todas las edades', year: 'No indicado', sourceType: 'Publicidad de la institución', sourceLink: 'Enlace pendiente', note: 'No es nacimiento vivo por ciclo; no debe compararse con cifras de ciclo único' }
      ],
      international: [
        { label: 'Idiomas', value: 'Por añadir (chino / inglés, con fuente)', source: 'Informado por la institución' },
        { label: 'Coordinador de pacientes internacionales', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Documentos de apoyo para visado', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Consulta remota', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Métodos de pago y moneda', value: 'No publicado', source: '—' },
        { label: 'Requisitos de certificado de matrimonio / traducción', value: 'No confirmado en fuentes públicas', source: '—' }
      ],
      costs: [
        { label: 'Alcance de conceptos divulgados', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Moneda', value: 'No publicado (p. ej. MYR)', source: '—' },
        { label: 'Incluye medicamentos / pruebas / laboratorio', value: 'No publicado', source: '—' },
        { label: 'Última actualización', value: '—', source: '—' }
      ],
      legal: [
        'Requisitos de estado civil en este país: prevalece el texto de la guía MMC; sin conclusión hasta su confirmación.',
        'Requisitos documentales para pacientes extranjeros: no confirmado en fuentes públicas.',
        'Contratos transfronterizos y continuidad legal en el país de origen: busca consejo de abogado cualificado.',
        'Privacidad y transferencia de historiales médicos: confirma las normas de protección de datos y portabilidad antes de transferir.'
      ],
      sources: [
        { label: 'Texto de la guía MMC sobre reproducción asistida (enlace pendiente)', type: 'Normativa / guía', url: 'Por añadir' },
        { label: 'Consulta del registro MERITS (enlace pendiente)', type: 'Registro oficial', url: 'Por añadir' },
        { label: 'Sitio web de la institución (enlace pendiente)', type: 'Informado por la institución', url: 'Por añadir' },
        { label: 'Fuentes de terceros (si las hay)', type: 'Terceros', url: 'Por añadir' }
      ],
      revisions: [
        { date: '2026-12-15', change: 'Se creó la plantilla del perfil y los campos de ejemplo (ejemplo, no publicado)', by: 'Revisor por asignar' }
      ],
      faq: [
        { q: '¿Esta institución ofrece FIV a mujeres solteras?', a: 'A diciembre de 2026, las guías del MMC de Malasia sobre reproducción asistida establecen quién puede recibir tratamiento; prevalece la cláusula exacta. El estatus de registro en MERITS y la declaración pública de esta institución de ejemplo están aún por completar, por lo que este campo se marca como «no confirmado en fuentes públicas» hasta añadir el texto de la guía y la información de la institución, en lugar de inferirse. Fuente: guía MMC y registro MERITS (enlaces pendientes).' },
        { q: '¿Cómo verifico que esta institución está registrada?', a: 'La vía de verificación es el registro MERITS del Consejo Médico de Malasia para centros de fertilidad, que lista el nombre, estatus y número registrados. Esta página separa el registro oficial de la información informada por la institución y etiqueta el tipo de fuente. Los números y enlaces de este ejemplo son marcadores y deben completarse, con una fecha de verificación, antes de publicar.' },
        { q: '¿Cómo se interpretan las tasas de éxito de esta institución?', a: 'Las tasas de éxito se presentan según su definición y se etiquetan con población, año y tipo de fuente. Las cifras de ejemplo —«52,3 % de embarazo clínico» y «85 % acumulado en tres intentos»— provienen respectivamente del informe de la institución y de su publicidad; ninguna indica auditoría de terceros y usan definiciones distintas, por lo que no pueden clasificarse ni compararse entre países. El éxito acumulado no equivale al nacimiento vivo por ciclo.' },
        { q: '¿Esta página recomienda esta institución?', a: 'No. Esta página es un perfil de credenciales e información pública. No clasifica, puntúa ni recomienda instituciones, y no constituye asesoramiento médico ni legal. Cada dato factual lleva una fuente y una fecha de verificación. Los lectores deben considerar su propia situación y consultar a profesionales médicos y legales cualificados antes de decidir.' }
      ]
    }
  }
];
