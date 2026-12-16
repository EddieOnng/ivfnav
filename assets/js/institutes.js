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
    realBadge: '公开来源档案 · 2026-12-16 核验（非示例数据）',
    hospitalInfoLabel: '医院信息',
    accreditLabel: '日本辅助生殖资质认证',
    accreditNote: '日本开展 IVF/ICSI 须登记为日本产妇人科学会（JSOG）生殖辅助医疗实施设施；开展 PGT-A / PGT-M / PGT-SR 须另行获得 JSOG 着床前遗传学检查实施设施承认。医生个人资质另列。',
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
    realBadge: 'Public-source profile · verified 2026-12-16 (not sample data)',
    hospitalInfoLabel: 'Hospital information',
    accreditLabel: 'Japan assisted-reproduction accreditation',
    accreditNote: 'In Japan, IVF/ICSI is performed at ART facilities registered with the Japan Society of Obstetrics and Gynecology (JSOG); PGT-A / PGT-M / PGT-SR additionally requires JSOG approval as a preimplantation genetic testing facility. Physician credentials are listed separately.',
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
    realBadge: 'Perfil de fuentes públicas · verificado el 2026-12-16 (no es dato de ejemplo)',
    hospitalInfoLabel: 'Información del hospital',
    accreditLabel: 'Acreditaciones japonesas de reproducción asistida',
    accreditNote: 'En Japón, la FIV/ICSI se realiza en instalaciones de TRA registradas ante la Sociedad Japonesa de Obstetricia y Ginecología (JSOG); el PGT-A / PGT-M / PGT-SR requiere además la aprobación de la JSOG como centro de diagnóstico genético preimplantacional. Las credenciales médicas se listan por separado.',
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
  /* ============================================================
     真实机构档案（2026-12-16 新增）：日本 杉山产妇人科 新宿院 / 六本木女性诊所 六本木院
     数据来源：两家医院官网公开页面（链接见 sources）。
     说明：日本辅助生殖两项设施认证——
       ① 日本产妇人科学会（JSOG）生殖辅助医疗实施设施登录（ART 实施设施）
       ② 日本产妇人科学会（JSOG）着床前遗传学检查（PGT）实施设施承认（PGT-A/PGT-M/PGT-SR）
     未在官网/公开来源确认的字段一律标注未确认，不作推断。
     ============================================================ */
  {
    id: 'sugiyama-clinic-shinjuku',
    countryKey: 'jp',
    sample: false,
    zh: {
      nameOriginal: '杉山産婦人科 新宿',
      nameZh: '杉山产妇人科 新宿院',
      country: '日本', city: '东京',
      type: '生殖医疗专科院区（杉山产妇人科集团）',
      verifiedDate: '2026-12-16',
      reviewer: '待指定（发布前由具名审核人复核）',
      reviewerCredential: '待补充：审核人资质与简介页',
      tldr: '截至 2026 年 12 月，杉山产妇人科新宿院是杉山产妇人科集团旗下专注体外受精（ART）的生殖医疗院区。官网公开开展 IVF、ICSI（全例 Piezo-ICSI）、PGT-A/PGT-SR、卵子冷冻、难治性着床不全门诊与日归宫腔镜手术，并称集团拥有 80 余年历史、16 名生殖医疗专门医。院方国际患者页面说明：仅新宿院接诊海外患者，可协助预约中文口译，不协助签证与交通。该院为日本产妇人科学会（JSOG）生殖辅助医疗实施设施，并按 JSOG 承认范围开展 PGT-A/PGT-SR；两项认证的登记编号未在公开来源中确认。',
      hospitalInfo: [
        { label: '地址', value: '〒160-0023 东京都新宿区西新宿 1-19-6 山手新宿大厦（新宿站步行约 2 分钟）' },
        { label: '电话', value: '+81-3-5381-3000（初诊预约专用同号）' },
        { label: '诊疗时间', value: '周一/三/五 8:30–12:00、15:00–19:00；周二/四/六 8:30–12:00、14:00–16:00；周日及节假日 8:30–12:00（仅部分 IVF 周期，按官网说明）' },
        { label: '休诊日', value: '官网未设固定休诊日；周日及节假日仅限部分周期诊疗，初诊与部分时段需预约' },
        { label: '官网', value: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: '规模与医生', value: '集团 80 余年历史；生殖医疗专门医 16 名、内窥镜手术专门医 10 名（集团官网）' },
        { label: '费用与助成', value: '2022 年 4 月起体外受精等纳入日本保险（仅限日本医保资格者）；官网自述为特定不妊治疗助成指定医疗机构，并公开保险与自费价格 PDF' }
      ],
      accreditations: [
        {
          name: '日本产妇人科学会（JSOG）生殖辅助医疗实施设施登录',
          status: '已登记（ART 实施设施）',
          body: '官网开展体外受精（IVF）、显微授精（Piezo-ICSI）等 ART 项目，并按 JSOG ART 登记制度上报治疗周期。',
          note: '登记编号未在公开来源中确认；来源：院方官网诊疗内容与 JSOG ART 登记制度。',
          kind: 'ok'
        },
        {
          name: '日本产妇人科学会（JSOG）着床前遗传学检查（PGT）实施设施承认',
          status: '已开展 PGT-A / PGT-SR',
          body: '官网列明 PGT-A、PGT-SR，并注明仅限 JSOG 适应条件：女方 35 岁以上、胚移植 2 次以上未成功、或 2 次以上流死产史等；全部自费。',
          note: 'PGT-M 未在官网单列，标注未确认；来源：院方官网 PGT 说明页。',
          kind: 'ok'
        },
        {
          name: '特定不妊治疗助成制度 指定医疗机构（厚生劳动省）',
          status: '官网自述为指定医疗机构',
          body: '院方说明其为特定不妊治疗助成制度指定医疗机构，并提示各自治体另有助成；海外患者不适用日本保险与助成。',
          note: '来源：院方官网助成制度说明页。',
          kind: 'ok'
        }
      ],
      eligibility: [
        { field: '合法婚姻要求', value: '法律婚夫妇（学会指南与院方保险诊疗说明）', basis: '院方官网：保险诊疗需确认婚姻关系；JSOG ART 登记面向法律婚夫妇' },
        { field: '单身女性常规 IVF', value: '未在公开来源中确认', basis: '院方官网未列单身女性 ART 说明' },
        { field: '同性伴侣', value: '未在公开来源中确认', basis: '院方官网未列相关说明' },
        { field: '外国人限制', value: '仅新宿院接诊海外患者；需提前预约', basis: '院方国际患者页面（仅新宿院接受海外患者）' },
        { field: '年龄上限', value: '无法律年龄上限；43 岁起保险不适用，自费可咨询', basis: '院方官网保险适用年龄与次数说明' },
        { field: '捐赠配子', value: '未在公开来源中确认（官网诊疗项目未列第三方配子）', basis: '院方官网诊疗内容页' },
        { field: '代孕相关', value: '禁止（仅写法律状态）', basis: 'JSOG 关于代理孕胎的见解' }
      ],
      facts: [
        { label: '官方注册名称', value: '杉山産婦人科 新宿（官网标注：医疗法人社団杉一会）', source: '院方官网新宿院页面' },
        { label: '注册编号 / 许可证编号', value: '未在公开来源中确认', source: '—' },
        { label: '监管机构', value: '日本产妇人科学会（ART 登记、PGT 承认）；厚生劳动省（保险诊疗）', source: '院方官网与 JSOG 公开制度' },
        { label: '注册状态 + 官方查询链接', value: 'JSOG ART 实施设施、PGT 实施设施（官网公开开展）；登记编号未公开', source: '院方官网（查询页链接待补）' },
        { label: '成立年份', value: '集团 80 余年历史；新宿院生殖医疗中心于 2018 年迁入现址', source: '院方官网集团介绍与第三方整理' },
        { label: '地址', value: '〒160-0023 东京都新宿区西新宿 1-19-6 山手新宿大厦', source: '院方官网新宿院页面' },
        { label: '官方网址', value: 'https://www.sugiyama.or.jp/shinjuku/', source: '机构自报' },
        { label: '认证', value: 'JSOG 生殖辅助医疗实施设施；JSOG 着床前遗传学检查（PGT-A/PGT-SR）实施设施；特定不妊治疗助成指定医疗机构', source: '院方官网' },
        { label: '认证范围与有效期', value: 'PGT 按 JSOG 适应条件执行（自费）；有效期未公开', source: '院方官网 PGT 说明页' },
        { label: '多语言服务', value: '日语；新宿院可预约中文口译（院方中文资料/第三方整理），其他语言需自行安排', source: '院方国际患者页面 / 第三方整理' }
      ],
      technologies: [
        { name: 'IVF（体外受精）', status: '机构公开信息' },
        { name: 'ICSI（显微授精，全例 Piezo-ICSI）', status: '机构公开信息' },
        { name: 'PGT-A / PGT-SR', status: '机构公开信息（JSOG 适应条件内）' },
        { name: 'PGT-M', status: '未在公开来源中确认' },
        { name: 'FET（冻融胚胎移植）', status: '机构公开信息' },
        { name: '冻卵 / 冻精', status: '机构公开信息' },
        { name: '捐赠卵子 / 捐赠精子', status: '未在公开来源中确认（官网未列）' },
        { name: '代孕相关', status: '禁止（仅写法律状态，不作引导）' },
        { name: '其他（ERA、IMSI/PICSI、PRP、MD-TESE、宫腔镜、IUI）', status: '机构公开信息' }
      ],
      lab: [
        { label: '实验室认证', value: '未在公开来源中确认（官网未公布 CAP / ISO 认证）', source: '—' },
        { label: '认证覆盖范围', value: '未公开', source: '—' },
        { label: '胚胎学家资质公开情况', value: '未在公开来源中确认（官网有医局会/实验室会议页面）', source: '院方官网' },
        { label: 'PGT 资质与开展历史', value: '按 JSOG 承认范围开展 PGT-A/PGT-SR（官网公开），开展例数未公开', source: '院方官网 PGT 页' },
        { label: '实验室负责人', value: '未公开', source: '—' }
      ],
      physicians: [
        { name: '生殖医疗专门医 16 名（集团在籍）', reg: '日本生殖医学会 生殖医疗专门医（院方说明）', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: '日语（新宿院可预约中文口译）', academic: '—', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' },
        { name: '内窥镜手术专门医 10 名（集团在籍）', reg: '院方说明', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: '日语', academic: '—', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: '融解胚移植临床妊娠率（新宿院・40 岁以下）', value: '50.7%', definition: '2024 年冻融胚胎移植：每移植临床妊娠率（3,301 移植）', population: '40 岁以下', year: '2024', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '官网公开；同页列有丸之内院数据，不可与本表其他口径并列比较' },
        { metric: '融解胚移植临床妊娠率（新宿院・40 岁以上）', value: '31.3%', definition: '2024 年冻融胚胎移植：每移植临床妊娠率（1,347 移植）', population: '40 岁以上', year: '2024', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '官网公开' },
        { metric: '保险诊疗 ART 累计妊娠率（40 岁以下）', value: '80% 以上（3 次累计）', definition: '2022-04 至 2025-03、保险诊疗下按胚移植次数的累计妊娠率', population: '40 岁以下', year: '2022–2025', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '累计口径，非单周期；院方称 6 次累计接近 100%、出产率约 90%' },
        { metric: '保险诊疗 ART 累计妊娠率（40–42 岁）', value: '72%（3 次累计）', definition: '同上', population: '40–42 岁', year: '2022–2025', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '累计口径；院方称出产率 55%' },
        { metric: 'PGT-A 正常胚移植临床妊娠率（40 岁以上）', value: '59.0%', definition: '2023 年 PGT-A 正常胚（含嵌合体胚）每移植周期临床妊娠率（98/166 周期）', population: '40 岁以上', year: '2023', sourceType: '机构自报', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '35–39 岁 53.8%（42/78）；35 岁以下 65.4%（51/78）' }
      ],
      international: [
        { label: '可沟通语言', value: '日语；新宿院可预约中文口译，其他语言需自行安排', source: '院方国际患者页面 / 第三方整理' },
        { label: '国际患者协调员', value: '仅新宿院接诊海外患者（官网明示）', source: '院方国际患者页面' },
        { label: '签证支持文件', value: '院方不协助签证与交通安排（官网明示）', source: '院方国际患者页面' },
        { label: '远程咨询', value: '未在公开来源中确认', source: '—' },
        { label: '付款方式与货币', value: '未在公开来源中确认（日本保险仅限日本医保资格者）', source: '—' },
        { label: '婚姻证明 / 翻译公证要求', value: '保险诊疗需确认婚姻关系；海外自费患者材料要求请向院方确认', source: '院方官网' }
      ],
      costs: [
        { label: '公开项目范围', value: '官网公开保险适用费用（2024-06 起）与自费诊疗费用 PDF，另设先进医疗费用页', source: '院方官网费用页' },
        { label: '货币', value: 'JPY（日元）', source: '院方官网' },
        { label: '是否含药费 / 检查费 / 实验室费', value: '分项列出；实际总额因方案、取卵数与用药而异', source: '院方官网' },
        { label: '更新日期', value: '保险费用 2024-06；自费费用表 2022-04 起', source: '院方官网' }
      ],
      legal: [
        '日本 ART 以法律婚夫妇为对象，按 JSOG 指南与 ART 登记制度执行；海外患者不适用日本保险与自治体助成。',
        '日本不允许代孕；JSOG 对代理孕胎持否定见解，本页仅作法律状态说明。',
        'PGT-A/PGT-SR 仅限 JSOG 规定适应条件，全部自费；PGT-M 是否开展需向院方确认。',
        '跨境就医的签证、病历翻译与回国衔接需自行安排，院方不提供签证与交通协助。'
      ],
      sources: [
        { label: '杉山产妇人科 新宿院官网', type: '机构自报', url: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: '杉山产妇人科 生殖医疗科（院区与诊疗内容）', type: '机构自报', url: 'https://www.sugiyama.or.jp/reproduction/' },
        { label: '体外受精/PGT 说明与治疗成绩页', type: '机构自报', url: 'https://www.sugiyama.or.jp/ivf/page4' },
        { label: '海外患者页面（仅新宿院）', type: '机构自报', url: 'https://www.sugiyama.or.jp/introduction/international/' },
        { label: '费用页', type: '机构自报', url: 'https://www.sugiyama.or.jp/reproduction/cost' }
      ],
      revisions: [
        { date: '2026-12-16', change: '新建公开来源档案：录入医院信息、两项 JSOG 认证、诊疗范围、成功率口径与费用信息（待具名审核人复核）', by: '待指定审核人' }
      ],
      faq: [
        { q: '杉山产妇人科新宿院有哪些日本辅助生殖认证？', a: '官网公开开展体外受精（IVF）与显微授精（Piezo-ICSI），属于日本产妇人科学会（JSOG）生殖辅助医疗实施设施登录机构；同时按 JSOG 承认范围开展着床前遗传学检查 PGT-A/PGT-SR（仅限 35 岁以上、2 次以上移植失败或 2 次以上流死产史等适应条件，全部自费）。两项认证的登记编号未在公开来源中确认。来源：院方官网新宿院及 PGT 说明页。' },
        { q: '海外患者可以去哪个院区？有中文服务吗？', a: '院方国际患者页面明示：仅新宿院接受海外患者；可协助预约中文口译，其他语言需自行安排；院方不协助签证与交通。建议出发前向院方确认预约与翻译安排。来源：院方国际患者页面。' },
        { q: '官网公布的成功率数字怎么理解？', a: '官网分别公布：2024 年新宿院冻融胚移植每移植临床妊娠率 40 岁以下 50.7%（3,301 移植）、40 岁以上 31.3%（1,347 移植）；保险诊疗 2022-04 至 2025-03 累计（3 次移植）妊娠率 40 岁以下 80% 以上、40–42 岁 72%；2023 年 PGT-A 正常胚移植 40 岁以上 59.0%。累计率不是单周期活产率，不同口径不可并列排名，具体方案效果需由医生评估。来源：院方官网治疗成绩页。' },
        { q: '本页是否推荐这家医院？', a: '不推荐。本页为机构资质与公开信息档案，不排序、不评分、不推荐机构，也不构成医疗或法律建议。所有事实字段标注来源与最后核验日期，未确认字段已明确标注。' }
      ]
    },
    en: {
      nameOriginal: 'Sugiyama Clinic Shinjuku (杉山産婦人科 新宿)',
      nameZh: 'Sugiyama Clinic Shinjuku',
      country: 'Japan', city: 'Tokyo',
      type: 'Reproductive medicine clinic (Sugiyama Clinic Group)',
      verifiedDate: '2026-12-16',
      reviewer: 'To be assigned (named reviewer sign-off required before publishing)',
      reviewerCredential: 'To add: reviewer credentials and profile link',
      tldr: 'As of December 2026, Sugiyama Clinic Shinjuku is the IVF-focused reproductive medicine site of the Sugiyama Clinic Group. Its official site lists IVF, ICSI (Piezo-ICSI for all cases), PGT-A/PGT-SR, egg freezing, a recurrent implantation failure clinic and same-day hysteroscopic surgery, and states the group has 80+ years of history and 16 reproductive medicine specialists. The international page says only the Shinjuku clinic accepts overseas patients, can arrange Chinese interpretation, and does not assist with visas or transport. It is a Japan Society of Obstetrics and Gynecology (JSOG) ART registered facility and performs PGT-A/PGT-SR within JSOG-approved indications; registration numbers are not confirmed in public sources.',
      hospitalInfo: [
        { label: 'Address', value: 'Yamate Shinjuku Bldg, 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023 (about 2 min on foot from Shinjuku Station)' },
        { label: 'Phone', value: '+81-3-5381-3000 (also first-visit booking)' },
        { label: 'Hours', value: 'Mon/Wed/Fri 8:30–12:00 and 15:00–19:00; Tue/Thu/Sat 8:30–12:00 and 14:00–16:00; Sun/holidays 8:30–12:00 (selected IVF cycles only, per official site)' },
        { label: 'Closed', value: 'No fixed weekly closure listed; Sundays and holidays cover selected cycles only; booking required for first visits and some slots' },
        { label: 'Website', value: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: 'Scale & physicians', value: 'Group with 80+ years of history; 16 reproductive medicine specialists and 10 endoscopic surgery specialists (group site)' },
        { label: 'Costs & subsidies', value: 'IVF covered by Japanese national insurance since April 2022 (eligible Japanese insurance holders only); the clinic states it is a designated institution for the Tokyo/Japan infertility subsidy and publishes insurance and self-pay fee PDFs' }
      ],
      accreditations: [
        {
          name: 'JSOG ART Facility Registration (Japan Society of Obstetrics and Gynecology)',
          status: 'Registered ART facility',
          body: 'The official site lists IVF and Piezo-ICSI and states cycles are reported under the JSOG ART registry.',
          note: 'Registration number not confirmed in public sources; source: clinic official site and JSOG ART registry system.',
          kind: 'ok'
        },
        {
          name: 'JSOG Preimplantation Genetic Testing (PGT) Facility Approval',
          status: 'PGT-A / PGT-SR offered',
          body: 'The official site lists PGT-A and PGT-SR under JSOG indications only: women aged 35+, two or more unsuccessful embryo transfers, or two or more pregnancy losses; fully self-pay.',
          note: 'PGT-M is not listed on the official site and is marked unconfirmed; source: clinic PGT page.',
          kind: 'ok'
        },
        {
          name: 'Designated institution, Government infertility treatment subsidy programme',
          status: 'Stated on official site',
          body: 'The clinic states it is a designated institution for the government infertility treatment subsidy and notes local municipal schemes; overseas patients are not eligible for Japanese insurance or subsidies.',
          note: 'Source: clinic official site subsidy page.',
          kind: 'ok'
        }
      ],
      eligibility: [
        { field: 'Legal marital requirement', value: 'Legally married couples (society guideline and clinic insurance statement)', basis: 'Clinic site: insurance treatment requires marital status confirmation; JSOG ART registry covers legally married couples' },
        { field: 'Single women, routine IVF', value: 'Not confirmed in public sources', basis: 'No statement on single women on the clinic site' },
        { field: 'Same-sex couples', value: 'Not confirmed in public sources', basis: 'No statement on the clinic site' },
        { field: 'Restrictions on foreigners', value: 'Only the Shinjuku clinic accepts overseas patients; booking required', basis: 'Clinic international patient page' },
        { field: 'Age limit', value: 'No legal age limit; insurance ends at 43, self-pay consultation possible', basis: 'Clinic insurance age and cycle rules' },
        { field: 'Donor gametes', value: 'Not confirmed in public sources (not listed among services)', basis: 'Clinic service list' },
        { field: 'Surrogacy', value: 'Prohibited (legal status only)', basis: 'JSOG statement on surrogate pregnancy' }
      ],
      facts: [
        { label: 'Official registered name', value: 'Sugiyama Clinic Shinjuku (clinic site: Medical Corporation Sugi-Ikkai)', source: 'Clinic Shinjuku page' },
        { label: 'Registration / licence number', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Regulator', value: 'JSOG (ART registry, PGT approval); Ministry of Health, Labour and Welfare (insurance care)', source: 'Clinic site and JSOG public rules' },
        { label: 'Registration status + official lookup', value: 'JSOG ART facility and PGT facility (listed as offered); registration number not published', source: 'Clinic site (lookup link pending)' },
        { label: 'Year established', value: 'Group 80+ years; Shinjuku reproductive centre at current site since 2018', source: 'Clinic group introduction and third-party summary' },
        { label: 'Address', value: 'Yamate Shinjuku Bldg, 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023', source: 'Clinic Shinjuku page' },
        { label: 'Official website', value: 'https://www.sugiyama.or.jp/shinjuku/', source: 'Institution-reported' },
        { label: 'Accreditations', value: 'JSOG ART facility; JSOG PGT (PGT-A/PGT-SR) facility; designated infertility subsidy institution', source: 'Clinic official site' },
        { label: 'Accreditation scope & validity', value: 'PGT under JSOG indications (self-pay); validity not published', source: 'Clinic PGT page' },
        { label: 'Languages served', value: 'Japanese; Chinese interpretation can be arranged at Shinjuku (clinic Chinese materials / third-party summary); other languages self-arranged', source: 'Clinic international page / third-party summary' }
      ],
      technologies: [
        { name: 'IVF', status: 'Institution public info' },
        { name: 'ICSI (Piezo-ICSI for all cases)', status: 'Institution public info' },
        { name: 'PGT-A / PGT-SR', status: 'Institution public info (within JSOG indications)' },
        { name: 'PGT-M', status: 'Not confirmed in public sources' },
        { name: 'FET (frozen embryo transfer)', status: 'Institution public info' },
        { name: 'Egg / sperm freezing', status: 'Institution public info' },
        { name: 'Donor eggs / sperm', status: 'Not confirmed in public sources (not listed)' },
        { name: 'Surrogacy-related', status: 'Prohibited (legal status only, no facilitation)' },
        { name: 'Other (ERA, IMSI/PICSI, PRP, MD-TESE, hysteroscopy, IUI)', status: 'Institution public info' }
      ],
      lab: [
        { label: 'Laboratory accreditation', value: 'Not confirmed in public sources (no CAP / ISO accreditation published)', source: '—' },
        { label: 'Accreditation scope', value: 'Not published', source: '—' },
        { label: 'Embryologist credentials disclosure', value: 'Not confirmed in public sources (clinic publishes lab meeting page)', source: 'Clinic site' },
        { label: 'PGT qualification & history', value: 'PGT-A/PGT-SR within JSOG approval (clinic site); case volume not published', source: 'Clinic PGT page' },
        { label: 'Laboratory director', value: 'Not published', source: '—' }
      ],
      physicians: [
        { name: '16 reproductive medicine specialists (group)', reg: 'JSRM-certified reproductive medicine specialists (clinic statement)', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: 'Japanese (Chinese interpretation can be arranged at Shinjuku)', academic: '—', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' },
        { name: '10 endoscopic surgery specialists (group)', reg: 'Clinic statement', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: 'Japanese', academic: '—', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: 'Frozen-thawed embryo transfer clinical pregnancy rate (Shinjuku, under 40)', value: '50.7%', definition: '2024 FET: clinical pregnancies per transfer (3,301 transfers)', population: 'Under 40', year: '2024', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Published on clinic site; Marunouchi figures also listed and must not be ranked against other definitions' },
        { metric: 'Frozen-thawed embryo transfer clinical pregnancy rate (Shinjuku, 40+)', value: '31.3%', definition: '2024 FET: clinical pregnancies per transfer (1,347 transfers)', population: '40 and over', year: '2024', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Published on clinic site' },
        { metric: 'Cumulative pregnancy rate, insured ART (under 40)', value: '80%+ (3 transfers)', definition: 'Cumulative pregnancy rate by number of transfers under Japanese insurance, Apr 2022 – Mar 2025', population: 'Under 40', year: '2022–2025', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Cumulative, not per-cycle; clinic states near 100% by 6 transfers and about 90% live birth' },
        { metric: 'Cumulative pregnancy rate, insured ART (40–42)', value: '72% (3 transfers)', definition: 'Same definition', population: '40–42', year: '2022–2025', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Cumulative; clinic states 55% live birth' },
        { metric: 'PGT-A euploid transfer clinical pregnancy rate (40+)', value: '59.0%', definition: '2023 clinical pregnancies per transfer of PGT-A euploid embryos (including mosaic) (98/166 cycles)', population: '40 and over', year: '2023', sourceType: 'Institution-reported', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '35–39: 53.8% (42/78); under 35: 65.4% (51/78)' }
      ],
      international: [
        { label: 'Languages', value: 'Japanese; Chinese interpretation can be arranged at Shinjuku; other languages self-arranged', source: 'Clinic international page / third-party summary' },
        { label: 'International patient coordinator', value: 'Only Shinjuku accepts overseas patients (clinic states)', source: 'Clinic international page' },
        { label: 'Visa support documents', value: 'No visa or transport assistance (clinic states)', source: 'Clinic international page' },
        { label: 'Remote consultation', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Payment methods & currency', value: 'Not confirmed in public sources (Japanese insurance only for eligible holders)', source: '—' },
        { label: 'Marriage certificate / translation requirements', value: 'Insurance care requires marital status confirmation; overseas self-pay documents to confirm with clinic', source: 'Clinic site' }
      ],
      costs: [
        { label: 'Published scope', value: 'Insurance fee page (from June 2024) and self-pay fee PDF; advanced medical care fees listed separately', source: 'Clinic fee pages' },
        { label: 'Currency', value: 'JPY', source: 'Clinic site' },
        { label: 'Includes medication / tests / lab fees', value: 'Itemised; total varies with protocol, egg count and medication', source: 'Clinic site' },
        { label: 'Last updated', value: 'Insurance fees June 2024; self-pay schedule from April 2022', source: 'Clinic site' }
      ],
      legal: [
        'Japanese ART is offered to legally married couples under JSOG guidelines and the ART registry; overseas patients are not covered by Japanese insurance or local subsidies.',
        'Surrogacy is not permitted in Japan; JSOG opposes surrogate pregnancy. This page only records legal status.',
        'PGT-A/PGT-SR is limited to JSOG indications and fully self-pay; confirm PGT-M availability with the clinic.',
        'Visa, medical record translation and cross-border follow-up are the patient\'s responsibility; the clinic does not assist with visas or transport.'
      ],
      sources: [
        { label: 'Sugiyama Clinic Shinjuku official site', type: 'Institution-reported', url: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: 'Sugiyama Clinic reproductive medicine department', type: 'Institution-reported', url: 'https://www.sugiyama.or.jp/reproduction/' },
        { label: 'IVF / PGT explanation and outcomes page', type: 'Institution-reported', url: 'https://www.sugiyama.or.jp/ivf/page4' },
        { label: 'International patients page (Shinjuku only)', type: 'Institution-reported', url: 'https://www.sugiyama.or.jp/introduction/international/' },
        { label: 'Fee page', type: 'Institution-reported', url: 'https://www.sugiyama.or.jp/reproduction/cost' }
      ],
      revisions: [
        { date: '2026-12-16', change: 'Created public-source profile: hospital information, two JSOG accreditations, treatment scope, outcome definitions and fees (pending named reviewer sign-off)', by: 'Reviewer to be assigned' }
      ],
      faq: [
        { q: 'What Japanese assisted-reproduction accreditations does Sugiyama Clinic Shinjuku hold?', a: 'Its official site lists IVF and Piezo-ICSI, and the clinic is a JSOG ART registered facility reporting cycles to the JSOG ART registry. It also offers PGT-A/PGT-SR within JSOG-approved indications (women 35+, two or more failed transfers, or two or more pregnancy losses; fully self-pay). Registration numbers are not confirmed in public sources. Source: clinic Shinjuku and PGT pages.' },
        { q: 'Which campus accepts overseas patients and is Chinese support available?', a: 'The clinic\'s international page states that only the Shinjuku clinic accepts overseas patients. Chinese interpretation can be arranged; other languages must be self-arranged; the clinic does not arrange visas or transport. Confirm booking and interpretation when scheduling. Source: clinic international page.' },
        { q: 'How should the published success rates be read?', a: 'The clinic publishes: 2024 FET clinical pregnancy per transfer at Shinjuku — 50.7% under 40 (3,301 transfers) and 31.3% at 40+ (1,347 transfers); insured ART cumulative pregnancy by 3 transfers (Apr 2022–Mar 2025) — 80%+ under 40 and 72% at 40–42; 2023 PGT-A euploid transfer at 40+ — 59.0%. Cumulative figures are not per-cycle live birth rates and must not be ranked against other definitions. Source: clinic outcomes page.' },
        { q: 'Does this page recommend the clinic?', a: 'No. This is a credential and public-information profile. It does not rank, score or recommend providers and is not medical or legal advice. Every factual field carries a source and last-verified date; unconfirmed fields are labelled as such.' }
      ]
    },
    es: {
      nameOriginal: 'Sugiyama Clinic Shinjuku (杉山産婦人科 新宿)',
      nameZh: 'Clínica Sugiyama Shinjuku',
      country: 'Japón', city: 'Tokio',
      type: 'Clínica de medicina reproductiva (Grupo Sugiyama)',
      verifiedDate: '2026-12-16',
      reviewer: 'Por asignar (se requiere revisión firmada con nombre antes de publicar)',
      reviewerCredential: 'Por añadir: credenciales y enlace al perfil del revisor',
      tldr: 'A diciembre de 2026, la Clínica Sugiyama Shinjuku es la sede de medicina reproductiva centrada en FIV del Grupo Sugiyama. Su web oficial incluye FIV, ICSI (Piezo-ICSI en todos los casos), PGT-A/PGT-SR, congelación de óvulos, consulta de fallo recurrente de implantación y cirugía histeroscópica ambulatoria; el grupo declara más de 80 años de historia y 16 especialistas en medicina reproductiva. La página internacional indica que solo la sede de Shinjuku atiende a pacientes extranjeros, puede gestionar interpretación en chino y no ayuda con visados ni transporte. Es instalación de TRA registrada ante la Sociedad Japonesa de Obstetricia y Ginecología (JSOG) y realiza PGT-A/PGT-SR dentro de las indicaciones aprobadas por la JSOG; los números de registro no se confirman en fuentes públicas.',
      hospitalInfo: [
        { label: 'Dirección', value: 'Edificio Yamate Shinjuku, 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokio 160-0023 (a unos 2 min a pie de la estación Shinjuku)' },
        { label: 'Teléfono', value: '+81-3-5381-3000 (también reservas de primera visita)' },
        { label: 'Horario', value: 'Lun/Mié/Vie 8:30–12:00 y 15:00–19:00; Mar/Jue/Sáb 8:30–12:00 y 14:00–16:00; Dom/festivos 8:30–12:00 (solo ciclos de FIV seleccionados, según la web oficial)' },
        { label: 'Cerrado', value: 'Sin cierre semanal fijo publicado; domingos y festivos solo ciclos seleccionados; primera visita y algunas franjas con cita' },
        { label: 'Web', value: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: 'Tamaño y médicos', value: 'Grupo con más de 80 años; 16 especialistas en medicina reproductiva y 10 en cirugía endoscópica (web del grupo)' },
        { label: 'Costes y ayudas', value: 'La FIV está cubierta por el seguro nacional japonés desde abril de 2022 (solo titulares de seguro japonés); la clínica se declara centro designado para ayudas públicas y publica PDF de tarifas de seguro y pago privado' }
      ],
      accreditations: [
        {
          name: 'Registro de instalación de TRA de la JSOG (Sociedad Japonesa de Obstetricia y Ginecología)',
          status: 'Instalación de TRA registrada',
          body: 'La web oficial incluye FIV y Piezo-ICSI y declara que los ciclos se notifican al registro de TRA de la JSOG.',
          note: 'Número de registro no confirmado en fuentes públicas; fuente: web oficial y sistema de registro de TRA de la JSOG.',
          kind: 'ok'
        },
        {
          name: 'Aprobación de la JSOG para diagnóstico genético preimplantacional (PGT)',
          status: 'Ofrece PGT-A / PGT-SR',
          body: 'La web oficial incluye PGT-A y PGT-SR solo bajo indicaciones de la JSOG: mujer de 35 años o más, dos o más transferencias fallidas o dos o más pérdidas gestacionales; totalmente de pago privado.',
          note: 'PGT-M no figura en la web oficial y se marca como no confirmado; fuente: página de PGT de la clínica.',
          kind: 'ok'
        },
        {
          name: 'Centro designado del programa público de ayuda al tratamiento de infertilidad',
          status: 'Declarado en la web oficial',
          body: 'La clínica se declara centro designado del programa nacional de ayudas y menciona ayudas municipales; los pacientes extranjeros no son elegibles para el seguro ni las ayudas japonesas.',
          note: 'Fuente: página de ayudas de la clínica.',
          kind: 'ok'
        }
      ],
      eligibility: [
        { field: 'Requisito de matrimonio legal', value: 'Parejas legalmente casadas (guía de la sociedad y seguro de la clínica)', basis: 'Web de la clínica: el tratamiento con seguro exige confirmar estado civil; el registro de TRA de la JSOG cubre parejas legalmente casadas' },
        { field: 'Mujeres solteras, FIV rutinaria', value: 'No confirmado en fuentes públicas', basis: 'La web de la clínica no lo menciona' },
        { field: 'Parejas del mismo sexo', value: 'No confirmado en fuentes públicas', basis: 'La web de la clínica no lo menciona' },
        { field: 'Restricciones a extranjeros', value: 'Solo la sede de Shinjuku atiende pacientes extranjeros; requiere cita', basis: 'Página de pacientes internacionales' },
        { field: 'Límite de edad', value: 'Sin límite legal; el seguro termina a los 43, posible consulta privada', basis: 'Normas de edad y ciclos del seguro de la clínica' },
        { field: 'Gametos donados', value: 'No confirmado en fuentes públicas (no figura en servicios)', basis: 'Lista de servicios de la clínica' },
        { field: 'Gestación subrogada', value: 'Prohibida (solo estado legal)', basis: 'Postura de la JSOG sobre gestación subrogada' }
      ],
      facts: [
        { label: 'Nombre registrado oficial', value: 'Sugiyama Clinic Shinjuku (web: Medical Corporation Sugi-Ikkai)', source: 'Página de Shinjuku' },
        { label: 'Número de registro / licencia', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Regulador', value: 'JSOG (registro de TRA, aprobación de PGT); Ministerio de Salud, Trabajo y Bienestar (seguro)', source: 'Web de la clínica y normas públicas de la JSOG' },
        { label: 'Estado de registro + consulta oficial', value: 'Instalación de TRA y de PGT de la JSOG (ofrecidas); número de registro no publicado', source: 'Web de la clínica (enlace de consulta pendiente)' },
        { label: 'Año de fundación', value: 'Grupo con más de 80 años; centro reproductivo de Shinjuku en la sede actual desde 2018', source: 'Presentación del grupo y resumen de terceros' },
        { label: 'Dirección', value: 'Edificio Yamate Shinjuku, 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokio 160-0023', source: 'Página de Shinjuku' },
        { label: 'Web oficial', value: 'https://www.sugiyama.or.jp/shinjuku/', source: 'Informado por la institución' },
        { label: 'Acreditaciones', value: 'Instalación de TRA de la JSOG; instalación de PGT (PGT-A/PGT-SR) de la JSOG; centro designado de ayudas', source: 'Web oficial' },
        { label: 'Alcance y vigencia', value: 'PGT según indicaciones de la JSOG (pago privado); vigencia no publicada', source: 'Página de PGT' },
        { label: 'Idiomas', value: 'Japonés; interpretación en chino concertable en Shinjuku (materiales en chino / resumen de terceros); otros idiomas a cargo del paciente', source: 'Página internacional / resumen de terceros' }
      ],
      technologies: [
        { name: 'FIV', status: 'Información pública de la institución' },
        { name: 'ICSI (Piezo-ICSI en todos los casos)', status: 'Información pública de la institución' },
        { name: 'PGT-A / PGT-SR', status: 'Información pública (indicaciones JSOG)' },
        { name: 'PGT-M', status: 'No confirmado en fuentes públicas' },
        { name: 'Transferencia de embriones congelados', status: 'Información pública de la institución' },
        { name: 'Congelación de óvulos / semen', status: 'Información pública de la institución' },
        { name: 'Óvulos / semen de donante', status: 'No confirmado en fuentes públicas (no figura)' },
        { name: 'Gestación subrogada', status: 'Prohibida (solo estado legal, sin facilitación)' },
        { name: 'Otros (ERA, IMSI/PICSI, PRP, MD-TESE, histeroscopia, IUI)', status: 'Información pública de la institución' }
      ],
      lab: [
        { label: 'Acreditación del laboratorio', value: 'No confirmado en fuentes públicas (sin CAP / ISO publicado)', source: '—' },
        { label: 'Alcance de la acreditación', value: 'No publicado', source: '—' },
        { label: 'Credenciales de embriólogos', value: 'No confirmado en fuentes públicas (web con página de reuniones de laboratorio)', source: 'Web de la clínica' },
        { label: 'Cualificación e historial en PGT', value: 'PGT-A/PGT-SR dentro de la aprobación JSOG (web); volumen no publicado', source: 'Página de PGT' },
        { label: 'Director del laboratorio', value: 'No publicado', source: '—' }
      ],
      physicians: [
        { name: '16 especialistas en medicina reproductiva (grupo)', reg: 'Especialistas en medicina reproductiva certificados por la JSRM (declaración de la clínica)', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: 'Japonés (interpretación en chino concertable en Shinjuku)', academic: '—', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' },
        { name: '10 especialistas en cirugía endoscópica (grupo)', reg: 'Declaración de la clínica', regLink: 'https://www.sugiyama.or.jp/reproduction/', langs: 'Japonés', academic: '—', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: 'Tasa de embarazo clínico en transferencia de embriones congelados (Shinjuku, menores de 40)', value: '50,7%', definition: '2024: embarazos clínicos por transferencia (3.301 transferencias)', population: 'Menores de 40', year: '2024', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Publicado en la web; también hay datos de Marunouchi, no comparables con otras definiciones' },
        { metric: 'Tasa de embarazo clínico en transferencia de embriones congelados (Shinjuku, 40+)', value: '31,3%', definition: '2024: embarazos clínicos por transferencia (1.347 transferencias)', population: '40 o más', year: '2024', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Publicado en la web' },
        { metric: 'Tasa acumulada de embarazo con TRA asegurada (menores de 40)', value: 'Más del 80% (3 transferencias)', definition: 'Tasa acumulada por número de transferencias con seguro japonés, abr 2022 – mar 2025', population: 'Menores de 40', year: '2022–2025', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Acumulada, no por ciclo; la clínica declara cerca del 100% a 6 transferencias y 90% de nacidos vivos' },
        { metric: 'Tasa acumulada de embarazo con TRA asegurada (40–42)', value: '72% (3 transferencias)', definition: 'Misma definición', population: '40–42', year: '2022–2025', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: 'Acumulada; la clínica declara 55% de nacidos vivos' },
        { metric: 'Embarazo clínico con transferencia euploide PGT-A (40+)', value: '59,0%', definition: '2023: embarazos clínicos por transferencia de embriones euploides PGT-A (incl. mosaico) (98/166 ciclos)', population: '40 o más', year: '2023', sourceType: 'Informado por la institución', sourceLink: 'https://www.sugiyama.or.jp/ivf/page4', note: '35–39: 53,8% (42/78); menores de 35: 65,4% (51/78)' }
      ],
      international: [
        { label: 'Idiomas', value: 'Japonés; interpretación en chino concertable en Shinjuku; otros idiomas a cargo del paciente', source: 'Página internacional / resumen de terceros' },
        { label: 'Coordinador internacional', value: 'Solo Shinjuku atiende pacientes extranjeros (declaración de la clínica)', source: 'Página internacional' },
        { label: 'Documentos para visado', value: 'Sin ayuda con visados ni transporte (declaración de la clínica)', source: 'Página internacional' },
        { label: 'Consulta remota', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Medios de pago y moneda', value: 'No confirmado en fuentes públicas (seguro japonés solo para titulares elegibles)', source: '—' },
        { label: 'Certificado de matrimonio / traducción', value: 'El seguro exige confirmar estado civil; documentos privados de extranjeros a confirmar con la clínica', source: 'Web de la clínica' }
      ],
      costs: [
        { label: 'Alcance publicado', value: 'Página de tarifas con seguro (desde junio de 2024) y PDF de pago privado; tarifas de medicina avanzada aparte', source: 'Páginas de tarifas' },
        { label: 'Moneda', value: 'JPY', source: 'Web de la clínica' },
        { label: 'Incluye medicación / pruebas / laboratorio', value: 'Desglosado; el total varía según protocolo, número de ovocitos y medicación', source: 'Web de la clínica' },
        { label: 'Última actualización', value: 'Seguro junio 2024; pago privado desde abril 2022', source: 'Web de la clínica' }
      ],
      legal: [
        'La TRA japonesa se ofrece a parejas legalmente casadas según las guías de la JSOG y el registro de TRA; los pacientes extranjeros no tienen cobertura del seguro ni ayudas japonesas.',
        'La gestación subrogada no está permitida en Japón; la JSOG se opone. Esta página solo registra el estado legal.',
        'PGT-A/PGT-SR se limita a indicaciones de la JSOG y es totalmente privado; confirmar PGT-M con la clínica.',
        'Visado, traducción de historiales y seguimiento transfronterizo son responsabilidad del paciente; la clínica no ayuda con visados ni transporte.'
      ],
      sources: [
        { label: 'Web oficial de Sugiyama Clinic Shinjuku', type: 'Informado por la institución', url: 'https://www.sugiyama.or.jp/shinjuku/' },
        { label: 'Departamento de medicina reproductiva', type: 'Informado por la institución', url: 'https://www.sugiyama.or.jp/reproduction/' },
        { label: 'Página de FIV / PGT y resultados', type: 'Informado por la institución', url: 'https://www.sugiyama.or.jp/ivf/page4' },
        { label: 'Página de pacientes internacionales (solo Shinjuku)', type: 'Informado por la institución', url: 'https://www.sugiyama.or.jp/introduction/international/' },
        { label: 'Página de tarifas', type: 'Informado por la institución', url: 'https://www.sugiyama.or.jp/reproduction/cost' }
      ],
      revisions: [
        { date: '2026-12-16', change: 'Creado el perfil con fuentes públicas: información del hospital, dos acreditaciones de la JSOG, alcance de tratamientos, definiciones de resultados y tarifas (pendiente de revisor con nombre)', by: 'Revisor por asignar' }
      ],
      faq: [
        { q: '¿Qué acreditaciones japonesas de reproducción asistida tiene Sugiyama Clinic Shinjuku?', a: 'Su web oficial incluye FIV y Piezo-ICSI, y la clínica es instalación de TRA registrada ante la JSOG, notificando ciclos al registro de TRA. También ofrece PGT-A/PGT-SR dentro de las indicaciones aprobadas por la JSOG (mujer de 35 o más, dos o más transferencias fallidas o dos o más pérdidas; pago privado). Los números de registro no se confirman en fuentes públicas. Fuente: páginas de Shinjuku y PGT.' },
        { q: '¿Qué sede atiende a pacientes extranjeros y hay apoyo en chino?', a: 'La página internacional declara que solo Shinjuku atiende pacientes extranjeros. Se puede concertar interpretación en chino; otros idiomas corren a cargo del paciente; la clínica no gestiona visados ni transporte. Confirmar cita e interpretación al reservar. Fuente: página internacional.' },
        { q: '¿Cómo deben leerse las tasas de éxito publicadas?', a: 'La clínica publica: embarazo clínico por transferencia en 2024 en Shinjuku — 50,7% menores de 40 (3.301 transferencias) y 31,3% 40+ (1.347); acumulado con seguro a 3 transferencias (abr 2022–mar 2025) — más del 80% menores de 40 y 72% 40–42; PGT-A euploide 2023 en 40+ — 59,0%. Las cifras acumuladas no son nacidos vivos por ciclo y no deben clasificarse frente a otras definiciones. Fuente: página de resultados.' },
        { q: '¿Esta página recomienda la clínica?', a: 'No. Es un perfil de credenciales e información pública. No clasifica, puntúa ni recomienda instituciones y no es asesoramiento médico ni legal. Cada dato lleva fuente y fecha de verificación; los no confirmados se marcan como tales.' }
      ]
    }
  },
  {
    id: 'roppongi-ladies-clinic',
    countryKey: 'jp',
    sample: false,
    zh: {
      nameOriginal: '六本木レディースクリニック 六本木院',
      nameZh: '六本木女性诊所 六本木院',
      country: '日本', city: '东京',
      type: '不孕治疗・生殖辅助医疗专科诊所（SBC 医疗集团）',
      verifiedDate: '2026-12-16',
      reviewer: '待指定（发布前由具名审核人复核）',
      reviewerCredential: '待补充：审核人资质与简介页',
      tldr: '截至 2026 年 12 月，六本木女性诊所六本木院位于东京都港区六本木，官网公开开展体外受精（IVF）、显微授精（ICSI，全例 Piezo-ICSI）、Time-lapse 胚胎培养、冻融胚胎移植、人工授精与卵子冷冻，并说明会按日本产妇人科学会（JSOG）要求报告 ART 妊娠经过，属于 JSOG 生殖辅助医疗实施设施；官网 ART 页面未列 PGT 项目，故 PGT 资质标注为未在公开来源中确认。官网公开 2025 年胚移植妊娠率按年龄分层：33–35 岁 53.0%、36–38 岁 49.5%、39–41 岁 40.9%（每移植妊娠率）。',
      hospitalInfo: [
        { label: '地址', value: '〒106-0032 东京都港区六本木 7-18-18 住友不动产六本木通大厦 6F（日比谷线六本木站步行约 2 分钟）' },
        { label: '电话', value: '0120-853-999（免费热线）' },
        { label: '诊疗时间', value: '官网说明平日诊疗至 19:30，周六、周日及节假日开诊；具体时段以官网/电话确认为准' },
        { label: '休诊日', value: '官网未列固定休诊日；年末年始等另行公告（每月外来医生排班见官网）' },
        { label: '官网', value: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: '规模与团队', value: '2025 年 9 月时点：常勤医师 4 名、培养士 12 名、护士 22 名、助手 2 名、接待 18 名（官网）' },
        { label: '费用与助成', value: '官网公开 2022 年 4 月改定自费价格表（含税）及 2026 年 4 月起东京都不孕治疗费助成新制度说明' }
      ],
      accreditations: [
        {
          name: '日本产妇人科学会（JSOG）生殖辅助医疗实施设施登录',
          status: '已登记（ART 实施设施）',
          body: '官网说明：凡在本院实施体外受精（IVF、ICSI、冻融胚移植）并妊娠分娩的患者，院方有义务向日本产妇人科学会报告妊娠经过，用于学会 ART 匿名统计；官网 ART 页面亦列明开展 IVF/ICSI。',
          note: '登记编号未在公开来源中确认；来源：院方官网 ART 页面与报告说明。',
          kind: 'ok'
        },
        {
          name: '日本产妇人科学会（JSOG）着床前遗传学检查（PGT）实施设施承认',
          status: '未在公开来源中确认',
          body: '官网 ART 页面与诊疗项目页未列出 PGT-A / PGT-M / PGT-SR；如需 PGT 请向院方确认是否可开展或转诊至获承认设施。',
          note: '未在官网确认，不代表院方一定不开展；第三方目录列有 PGT-A 但无官方来源佐证。',
          kind: 'warn'
        },
        {
          name: '东京都不孕治疗费助成制度（2026 年 4 月起新制度）',
          status: '官网列有助成说明',
          body: '官网说明 2026 年 4 月起东京都新制度对保险诊疗自付部分与先进医疗费用合计最高补助 15 万日元/次，并给出保险适用年龄与次数上限（40 岁以下 6 次、40–43 岁未满 3 次）。',
          note: '适用对象为东京都居民；海外患者不适用。来源：院方官网 ART 费用与助成说明。',
          kind: 'neutral'
        }
      ],
      eligibility: [
        { field: '合法婚姻要求', value: '法律婚夫妇（学会指南与日本保险诊疗要求）', basis: '院方官网 ART 与保险诊疗说明；JSOG ART 登记面向法律婚夫妇' },
        { field: '单身女性常规 IVF', value: '未在公开来源中确认', basis: '院方官网未列单身女性 ART 说明' },
        { field: '同性伴侣', value: '未在公开来源中确认', basis: '院方官网未列相关说明' },
        { field: '外国人限制', value: '未在公开来源中确认（官网无海外患者专项说明）', basis: '院方官网未见海外患者页面' },
        { field: '年龄上限', value: '无法律年龄上限；43 岁起不适用保险，自费可咨询', basis: '院方官网 ART 页面保险年龄与次数说明' },
        { field: '捐赠配子', value: '不开展（官网明示）', basis: '院方官网 ART 页面：不实施第三方精子或卵子提供' },
        { field: '代孕相关', value: '禁止（仅写法律状态）', basis: 'JSOG 关于代理孕胎的见解' }
      ],
      facts: [
        { label: '官方注册名称', value: '六本木レディースクリニック 六本木院（SBC 医疗集团旗下）', source: '院方官网' },
        { label: '注册编号 / 许可证编号', value: '未在公开来源中确认', source: '—' },
        { label: '监管机构', value: '日本产妇人科学会（ART 登记）；厚生劳动省（保险诊疗）', source: '院方官网与 JSOG 公开制度' },
        { label: '注册状态 + 官方查询链接', value: 'JSOG ART 实施设施（官网报告义务说明）；查询页链接待补', source: '院方官网' },
        { label: '成立年份', value: '2012 年 12 月 13 日（六本木院）；池袋院 2025 年 1 月 23 日开设', source: '院方官网' },
        { label: '地址', value: '〒106-0032 东京都港区六本木 7-18-18 住友不动产六本木通大厦 6F', source: '院方官网' },
        { label: '官方网址', value: 'https://www.sbc-ladies.com/clinic/roppongi/', source: '机构自报' },
        { label: '认证', value: 'JSOG 生殖辅助医疗实施设施（官网 ART 报告说明）；东京都不孕治疗费助成制度（官网说明）；PGT 实施资质未在官网确认', source: '院方官网' },
        { label: '认证范围与有效期', value: 'ART 实施（IVF/ICSI/冻融胚移植）；PGT 未确认；有效期未公开', source: '院方官网 ART 页面' },
        { label: '多语言服务', value: '未在公开来源中确认（官网未列外语服务）', source: '—' }
      ],
      technologies: [
        { name: 'IVF（体外受精）', status: '机构公开信息' },
        { name: 'ICSI（显微授精，全例 Piezo-ICSI）', status: '机构公开信息' },
        { name: 'PGT-A / PGT-M / PGT-SR', status: '未在公开来源中确认（官网未列）' },
        { name: 'FET（冻融胚胎移植）', status: '机构公开信息' },
        { name: '冻卵 / 冻精', status: '机构公开信息' },
        { name: '捐赠卵子 / 捐赠精子', status: '不开展（官网明示）' },
        { name: '代孕相关', status: '禁止（仅写法律状态，不作引导）' },
        { name: '其他（Time-lapse 培养、静脉麻醉采卵、IUI、IMSI/PICSI 等）', status: '机构公开信息' }
      ],
      lab: [
        { label: '实验室认证', value: '未在公开来源中确认（官网未公布 CAP / ISO 认证）', source: '—' },
        { label: '认证覆盖范围', value: '未公开', source: '—' },
        { label: '胚胎学家资质公开情况', value: '培养士 12 名（2025 年 9 月时点，官网）；含培养历 10 年以上者（官网说明）', source: '院方官网' },
        { label: 'PGT 资质与开展历史', value: '未在公开来源中确认（官网未列 PGT 项目）', source: '—' },
        { label: '实验室负责人', value: '未公开', source: '—' }
      ],
      physicians: [
        { name: '小松 保则（六本木院院长）', reg: '日本产妇人科学会 专门医（院方称医师团队以学会专门医为中心）', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: '日语', academic: '曾任职：帝京大学医学部附属沟口医院、爱育医院、国立成育医疗研究中心不孕诊疗科', sourceType: '机构自报', sourceLink: 'https://www.sbc-ladies.com/infertility/ivf/', lastChecked: '2026-12-16' },
        { name: '常勤医师 4 名（2025 年 9 月时点）', reg: '院方说明以 JSOG 认定专门医为中心', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: '日语', academic: '—', sourceType: '机构自报', sourceLink: 'https://www.sbc-ladies.com/clinic/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: '胚移植妊娠率（33–35 岁，六本木院）', value: '53.0%', definition: '2025 年 1–12 月 每胚移植妊娠率', population: '33–35 岁', year: '2025', sourceType: '机构自报', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: '官网与 JSOG 2023 ART 数据手册同年龄层全国平均（47.4%）对照展示' },
        { metric: '胚移植妊娠率（36–38 岁，六本木院）', value: '49.5%', definition: '2025 年 1–12 月 每胚移植妊娠率', population: '36–38 岁', year: '2025', sourceType: '机构自报', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: '全国平均对照值 42.2%（JSOG 2023）' },
        { metric: '胚移植妊娠率（39–41 岁，六本木院）', value: '40.9%', definition: '2025 年 1–12 月 每胚移植妊娠率', population: '39–41 岁', year: '2025', sourceType: '机构自报', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: '全国平均对照值 33.4%（JSOG 2023）；口径为每移植妊娠率，非活产率' }
      ],
      international: [
        { label: '可沟通语言', value: '未在公开来源中确认（官网未列外语服务）', source: '—' },
        { label: '国际患者协调员', value: '未在公开来源中确认', source: '—' },
        { label: '签证支持文件', value: '未在公开来源中确认', source: '—' },
        { label: '远程咨询', value: '未在公开来源中确认', source: '—' },
        { label: '付款方式与货币', value: '未在公开来源中确认（日本保险仅限日本医保资格者）', source: '—' },
        { label: '婚姻证明 / 翻译公证要求', value: '未在公开来源中确认（保险诊疗要求确认婚姻关系）', source: '院方官网' }
      ],
      costs: [
        { label: '公开项目范围', value: '官网公开自费诊疗价格表（2022 年 4 月改定，含税）：采卵 77,000 日元、培养 110,000 日元、冻融胚移植 121,000 日元等', source: '院方官网价格表' },
        { label: '货币', value: 'JPY（日元）', source: '院方官网' },
        { label: '是否含药费 / 检查费 / 实验室费', value: '价格表含技术费与材料费；诊察费、检查费、药费另计（官网说明）', source: '院方官网' },
        { label: '更新日期', value: '2022-04（部分项目后续追加，以官网为准）', source: '院方官网' }
      ],
      legal: [
        '日本 ART 以法律婚夫妇为对象，按 JSOG 指南与 ART 登记制度执行；海外患者不适用日本保险与东京都助成。',
        '日本不允许代孕；JSOG 对代理孕胎持否定见解，本页仅作法律状态说明。',
        '院方明示不开展第三方精子或卵子提供；PGT 是否开展未在官网确认，需向院方确认。',
        '跨境就医的签证、病历翻译与回国衔接需自行安排。'
      ],
      sources: [
        { label: '六本木院官方页面', type: '机构自报', url: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: '诊所介绍（沿革、规模）', type: '机构自报', url: 'https://www.sbc-ladies.com/clinic/' },
        { label: '交通与地址', type: '机构自报', url: 'https://www.sbc-ladies.com/clinic/access.html' },
        { label: '生殖辅助医疗（ART）说明与费用', type: '机构自报', url: 'https://www.sbc-ladies.com/infertility/ivf/' },
        { label: '医师介绍', type: '机构自报', url: 'https://www.sbc-ladies.com/clinic/doctor.html' }
      ],
      revisions: [
        { date: '2026-12-16', change: '新建公开来源档案：录入医院信息、JSOG ART 实施设施与 PGT 资质标注、诊疗范围、2025 年年龄分层妊娠率与费用信息（待具名审核人复核）', by: '待指定审核人' }
      ],
      faq: [
        { q: '六本木女性诊所六本木院有哪些日本辅助生殖认证？', a: '官网 ART 页面说明院方有义务向日本产妇人科学会（JSOG）报告体外受精后妊娠与分娩经过，并按 JSOG ART 登记制度执行；该院官网列明开展 IVF、ICSI（Piezo-ICSI）、冻融胚移植等 ART 项目。关于第二项认证——JSOG 着床前遗传学检查（PGT）实施设施承认——官网未列 PGT-A/PGT-M/PGT-SR 项目，故标注为未在公开来源中确认，需向院方核实。来源：院方官网 ART 页面。' },
        { q: '官网公布的妊娠率数据怎么读？', a: '六本木院官网公开 2025 年 1–12 月按年龄分层的每胚移植妊娠率：33–35 岁 53.0%、36–38 岁 49.5%、39–41 岁 40.9%，并与 JSOG 2023 年 ART 数据手册同年龄层全国平均（47.4% / 42.2% / 33.4%）对照。该口径为每移植妊娠率，不是单周期活产率，不可与其他口径并列排名。来源：院方官网六本木院页面。' },
        { q: '是否接受海外患者、能否中文沟通？', a: '官网未设海外患者或中文服务页面，就诊语言与海外患者预约安排未在公开来源中确认。初诊预约可致电 0120-853-999 或通过官网预约说明确认。来源：院方官网。' },
        { q: '本页是否推荐这家医院？', a: '不推荐。本页为机构资质与公开信息档案，不排序、不评分、不推荐机构，也不构成医疗或法律建议。所有事实字段标注来源与最后核验日期，未确认字段已明确标注。' }
      ]
    },
    en: {
      nameOriginal: 'Roppongi Ladies Clinic (六本木レディースクリニック 六本木院)',
      nameZh: 'Roppongi Ladies Clinic (Roppongi)',
      country: 'Japan', city: 'Tokyo',
      type: 'Fertility and assisted-reproduction clinic (SBC Medical Group)',
      verifiedDate: '2026-12-16',
      reviewer: 'To be assigned (named reviewer sign-off required before publishing)',
      reviewerCredential: 'To add: reviewer credentials and profile link',
      tldr: 'As of December 2026, Roppongi Ladies Clinic (Roppongi) is an infertility and ART clinic in Minato-ku, Tokyo. Its official site lists IVF, ICSI (Piezo-ICSI for all cases), time-lapse embryo culture, frozen-thawed embryo transfer, IUI and egg freezing, and states that it reports ART pregnancy outcomes to the Japan Society of Obstetrics and Gynecology (JSOG) as required, making it a JSOG ART registered facility. The official ART pages do not list PGT, so PGT accreditation is marked as not confirmed in public sources. For 2025 the clinic publishes pregnancy per embryo transfer by age: 33–35 53.0%, 36–38 49.5%, 39–41 40.9%.',
      hospitalInfo: [
        { label: 'Address', value: 'Sumitomo Fudosan Roppongi-dori Bldg 6F, 7-18-18 Roppongi, Minato-ku, Tokyo 106-0032 (about 2 min on foot from Roppongi Station, Hibiya Line)' },
        { label: 'Phone', value: '0120-853-999 (toll-free)' },
        { label: 'Hours', value: 'Official site states weekday care until 19:30 and Saturday, Sunday and holiday care; confirm exact slots on the official site or by phone' },
        { label: 'Closed', value: 'No fixed weekly closure listed; year-end/New Year closures announced separately; monthly doctor schedule on official site' },
        { label: 'Website', value: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: 'Scale & team', value: 'As of September 2025: 4 full-time physicians, 12 embryologists, 22 nurses, 2 assistants, 18 front-desk staff (official site)' },
        { label: 'Costs & subsidies', value: 'Official self-pay price list revised April 2022 (tax included) and Tokyo Metropolitan infertility subsidy scheme from April 2026 explained' }
      ],
      accreditations: [
        {
          name: 'JSOG ART Facility Registration (Japan Society of Obstetrics and Gynecology)',
          status: 'Registered ART facility',
          body: 'The official site states that for patients who conceive and deliver after IVF/ICSI/frozen-thawed transfer, the clinic must report pregnancy progress to JSOG for anonymous ART statistics; the ART page also lists IVF/ICSI.',
          note: 'Registration number not confirmed in public sources; source: clinic ART page and reporting notice.',
          kind: 'ok'
        },
        {
          name: 'JSOG Preimplantation Genetic Testing (PGT) Facility Approval',
          status: 'Not confirmed in public sources',
          body: 'The official ART and service pages do not list PGT-A / PGT-M / PGT-SR; ask the clinic whether PGT is available or whether referral is needed.',
          note: 'Not found on the official site; does not prove the clinic never offers PGT. A third-party directory lists PGT-A without official source.',
          kind: 'warn'
        },
        {
          name: 'Tokyo Metropolitan infertility treatment subsidy (new scheme from April 2026)',
          status: 'Explained on official site',
          body: 'The official site explains the Tokyo scheme from April 2026 covering insurance copayment plus advanced medical care up to JPY 150,000 per cycle, and lists insurance age/cycle caps (6 cycles under 40; 3 cycles at 40–42).',
          note: 'For Tokyo residents only; overseas patients are not eligible. Source: clinic ART fee and subsidy page.',
          kind: 'neutral'
        }
      ],
      eligibility: [
        { field: 'Legal marital requirement', value: 'Legally married couples (society guideline and Japanese insurance rules)', basis: 'Clinic ART and insurance pages; JSOG ART registry covers legally married couples' },
        { field: 'Single women, routine IVF', value: 'Not confirmed in public sources', basis: 'No statement on single women on the clinic site' },
        { field: 'Same-sex couples', value: 'Not confirmed in public sources', basis: 'No statement on the clinic site' },
        { field: 'Restrictions on foreigners', value: 'Not confirmed in public sources (no international patient page)', basis: 'No international patient page found' },
        { field: 'Age limit', value: 'No legal age limit; insurance ends at 43, self-pay consultation possible', basis: 'Clinic ART page insurance age and cycle limits' },
        { field: 'Donor gametes', value: 'Not offered (clinic states)', basis: 'Clinic ART page: no third-party sperm or egg donation' },
        { field: 'Surrogacy', value: 'Prohibited (legal status only)', basis: 'JSOG statement on surrogate pregnancy' }
      ],
      facts: [
        { label: 'Official registered name', value: 'Roppongi Ladies Clinic, Roppongi (under SBC Medical Group)', source: 'Clinic official site' },
        { label: 'Registration / licence number', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Regulator', value: 'JSOG (ART registry); Ministry of Health, Labour and Welfare (insurance care)', source: 'Clinic site and JSOG public rules' },
        { label: 'Registration status + official lookup', value: 'JSOG ART facility (official reporting notice); lookup page link pending', source: 'Clinic official site' },
        { label: 'Year established', value: '13 December 2012 (Roppongi); Ikebukuro opened 23 January 2025', source: 'Clinic official site' },
        { label: 'Address', value: 'Sumitomo Fudosan Roppongi-dori Bldg 6F, 7-18-18 Roppongi, Minato-ku, Tokyo 106-0032', source: 'Clinic official site' },
        { label: 'Official website', value: 'https://www.sbc-ladies.com/clinic/roppongi/', source: 'Institution-reported' },
        { label: 'Accreditations', value: 'JSOG ART facility (official reporting notice); Tokyo infertility subsidy scheme (official explanation); PGT status not confirmed on official site', source: 'Clinic official site' },
        { label: 'Accreditation scope & validity', value: 'ART (IVF/ICSI/frozen-thawed transfer); PGT not confirmed; validity not published', source: 'Clinic ART page' },
        { label: 'Languages served', value: 'Not confirmed in public sources (no foreign-language service listed)', source: '—' }
      ],
      technologies: [
        { name: 'IVF', status: 'Institution public info' },
        { name: 'ICSI (Piezo-ICSI for all cases)', status: 'Institution public info' },
        { name: 'PGT-A / PGT-M / PGT-SR', status: 'Not confirmed in public sources (not listed)' },
        { name: 'FET (frozen embryo transfer)', status: 'Institution public info' },
        { name: 'Egg / sperm freezing', status: 'Institution public info' },
        { name: 'Donor eggs / sperm', status: 'Not offered (clinic states)' },
        { name: 'Surrogacy-related', status: 'Prohibited (legal status only, no facilitation)' },
        { name: 'Other (time-lapse culture, IV anaesthesia retrieval, IUI, IMSI/PICSI)', status: 'Institution public info' }
      ],
      lab: [
        { label: 'Laboratory accreditation', value: 'Not confirmed in public sources (no CAP / ISO published)', source: '—' },
        { label: 'Accreditation scope', value: 'Not published', source: '—' },
        { label: 'Embryologist credentials disclosure', value: '12 embryologists as of Sept 2025 (official site), including staff with 10+ years of culture experience', source: 'Clinic official site' },
        { label: 'PGT qualification & history', value: 'Not confirmed in public sources (PGT not listed on official site)', source: '—' },
        { label: 'Laboratory director', value: 'Not published', source: '—' }
      ],
      physicians: [
        { name: 'Yasunori Komatsu (Roppongi director)', reg: 'JSOG-certified OB/GYN specialist (clinic states its doctor team is centred on JSOG-certified specialists)', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: 'Japanese', academic: 'Former posts: Teikyo University Hospital Mizonokuchi, Aiiku Hospital, National Center for Child Health and Development (infertility clinic)', sourceType: 'Institution-reported', sourceLink: 'https://www.sbc-ladies.com/infertility/ivf/', lastChecked: '2026-12-16' },
        { name: '4 full-time physicians (as of Sept 2025)', reg: 'Clinic states team centred on JSOG-certified specialists', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: 'Japanese', academic: '—', sourceType: 'Institution-reported', sourceLink: 'https://www.sbc-ladies.com/clinic/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: 'Pregnancy rate per embryo transfer (age 33–35, Roppongi)', value: '53.0%', definition: 'Jan–Dec 2025 pregnancy per embryo transfer', population: '33–35', year: '2025', sourceType: 'Institution-reported', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'Clinic compares with JSOG 2023 ART Data Book national average for same age band (47.4%)' },
        { metric: 'Pregnancy rate per embryo transfer (age 36–38, Roppongi)', value: '49.5%', definition: 'Jan–Dec 2025 pregnancy per embryo transfer', population: '36–38', year: '2025', sourceType: 'Institution-reported', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'National reference 42.2% (JSOG 2023)' },
        { metric: 'Pregnancy rate per embryo transfer (age 39–41, Roppongi)', value: '40.9%', definition: 'Jan–Dec 2025 pregnancy per embryo transfer', population: '39–41', year: '2025', sourceType: 'Institution-reported', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'National reference 33.4% (JSOG 2023); per transfer, not live birth' }
      ],
      international: [
        { label: 'Languages', value: 'Not confirmed in public sources (no foreign-language service listed)', source: '—' },
        { label: 'International patient coordinator', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Visa support documents', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Remote consultation', value: 'Not confirmed in public sources', source: '—' },
        { label: 'Payment methods & currency', value: 'Not confirmed in public sources (Japanese insurance only for eligible holders)', source: '—' },
        { label: 'Marriage certificate / translation requirements', value: 'Not confirmed in public sources (insurance care requires marital status confirmation)', source: 'Clinic official site' }
      ],
      costs: [
        { label: 'Published scope', value: 'Official self-pay price list (revised April 2022, tax incl.): egg retrieval JPY 77,000, culture JPY 110,000, frozen-thawed transfer JPY 121,000, etc.', source: 'Clinic price table' },
        { label: 'Currency', value: 'JPY', source: 'Clinic official site' },
        { label: 'Includes medication / tests / lab fees', value: 'Price list covers procedure and consumables; consultation, tests and medication are additional (clinic notes)', source: 'Clinic official site' },
        { label: 'Last updated', value: 'April 2022 (later additions on official site)', source: 'Clinic official site' }
      ],
      legal: [
        'Japanese ART is offered to legally married couples under JSOG guidelines and the ART registry; overseas patients are not covered by Japanese insurance or Tokyo subsidies.',
        'Surrogacy is not permitted in Japan; JSOG opposes surrogate pregnancy. This page only records legal status.',
        'The clinic states it does not provide third-party sperm or egg donation; PGT availability is not confirmed on the official site and should be checked with the clinic.',
        'Visa, medical record translation and cross-border follow-up are the patient\'s responsibility.'
      ],
      sources: [
        { label: 'Roppongi clinic official page', type: 'Institution-reported', url: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: 'About the clinic (history, scale)', type: 'Institution-reported', url: 'https://www.sbc-ladies.com/clinic/' },
        { label: 'Access and address', type: 'Institution-reported', url: 'https://www.sbc-ladies.com/clinic/access.html' },
        { label: 'ART (assisted reproduction) explanation and fees', type: 'Institution-reported', url: 'https://www.sbc-ladies.com/infertility/ivf/' },
        { label: 'Doctor directory', type: 'Institution-reported', url: 'https://www.sbc-ladies.com/clinic/doctor.html' }
      ],
      revisions: [
        { date: '2026-12-16', change: 'Created public-source profile: hospital information, JSOG ART registration and PGT status, treatment scope, 2025 age-stratified pregnancy rates and fees (pending named reviewer sign-off)', by: 'Reviewer to be assigned' }
      ],
      faq: [
        { q: 'What Japanese assisted-reproduction accreditations does Roppongi Ladies Clinic hold?', a: 'The official ART page states that the clinic must report IVF pregnancy and delivery progress to JSOG for anonymous ART statistics, and lists IVF, ICSI (Piezo-ICSI) and frozen-thawed transfer, consistent with JSOG ART facility registration. For the second accreditation — JSOG PGT facility approval — the official site does not list PGT-A/PGT-M/PGT-SR, so it is marked as not confirmed in public sources; confirm with the clinic. Source: clinic ART page.' },
        { q: 'How should the published pregnancy rates be read?', a: 'The Roppongi page publishes 2025 (Jan–Dec) pregnancy per embryo transfer by age: 33–35 53.0%, 36–38 49.5%, 39–41 40.9%, shown against JSOG 2023 ART Data Book national averages (47.4% / 42.2% / 33.4%). These are per-transfer pregnancy rates, not per-cycle live birth rates, and must not be ranked against other definitions. Source: clinic Roppongi page.' },
        { q: 'Does the clinic accept overseas patients or offer Chinese support?', a: 'The official site has no international patient or Chinese-language service page; language support and overseas booking arrangements are not confirmed in public sources. First visits can be arranged by phone (0120-853-999) or via the official booking notice. Source: clinic official site.' },
        { q: 'Does this page recommend the clinic?', a: 'No. This is a credential and public-information profile. It does not rank, score or recommend providers and is not medical or legal advice. Every factual field carries a source and last-verified date; unconfirmed fields are labelled as such.' }
      ]
    },
    es: {
      nameOriginal: 'Roppongi Ladies Clinic (六本木レディースクリニック 六本木院)',
      nameZh: 'Clínica Roppongi Ladies (Roppongi)',
      country: 'Japón', city: 'Tokio',
      type: 'Clínica de infertilidad y reproducción asistida (SBC Medical Group)',
      verifiedDate: '2026-12-16',
      reviewer: 'Por asignar (se requiere revisión firmada con nombre antes de publicar)',
      reviewerCredential: 'Por añadir: credenciales y enlace al perfil del revisor',
      tldr: 'A diciembre de 2026, Roppongi Ladies Clinic (Roppongi) es una clínica de infertilidad y TRA en Minato-ku, Tokio. Su web oficial incluye FIV, ICSI (Piezo-ICSI en todos los casos), cultivo con time-lapse, transferencia de embriones congelados, IUI y congelación de óvulos, y declara notificar los resultados de embarazo a la Sociedad Japonesa de Obstetricia y Ginecología (JSOG), por lo que es instalación de TRA registrada. Las páginas oficiales de TRA no incluyen PGT, por lo que la acreditación PGT se marca como no confirmada en fuentes públicas. Para 2025 publica embarazo por transferencia embrionaria por edad: 33–35 53,0%, 36–38 49,5%, 39–41 40,9%.',
      hospitalInfo: [
        { label: 'Dirección', value: 'Edificio Sumitomo Fudosan Roppongi-dori 6F, 7-18-18 Roppongi, Minato-ku, Tokio 106-0032 (a unos 2 min a pie de la estación Roppongi, línea Hibiya)' },
        { label: 'Teléfono', value: '0120-853-999 (gratuito)' },
        { label: 'Horario', value: 'La web oficial indica atención entre semana hasta las 19:30 y también sábados, domingos y festivos; confirmar franjas exactas en la web o por teléfono' },
        { label: 'Cerrado', value: 'Sin cierre semanal fijo publicado; cierres de fin de año anunciados aparte; calendario mensual de médicos en la web' },
        { label: 'Web', value: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: 'Tamaño y equipo', value: 'A septiembre de 2025: 4 médicos a tiempo completo, 12 embriólogos, 22 enfermeras, 2 asistentes y 18 recepcionistas (web oficial)' },
        { label: 'Costes y ayudas', value: 'Tarifario privado oficial revisado en abril de 2022 (IVA incl.) y explicación del nuevo sistema de ayudas de Tokio desde abril de 2026' }
      ],
      accreditations: [
        {
          name: 'Registro de instalación de TRA de la JSOG (Sociedad Japonesa de Obstetricia y Ginecología)',
          status: 'Instalación de TRA registrada',
          body: 'La web oficial indica que, si una paciente concibe y da a luz tras FIV/ICSI/transferencia de congelados, la clínica debe notificar la evolución a la JSOG para estadísticas anónimas; la página de TRA también incluye FIV/ICSI.',
          note: 'Número de registro no confirmado en fuentes públicas; fuente: página de TRA y aviso de notificación.',
          kind: 'ok'
        },
        {
          name: 'Aprobación de la JSOG para diagnóstico genético preimplantacional (PGT)',
          status: 'No confirmado en fuentes públicas',
          body: 'Las páginas oficiales de TRA y servicios no incluyen PGT-A / PGT-M / PGT-SR; preguntar a la clínica si ofrece PGT o deriva a otro centro.',
          note: 'No aparece en la web oficial; no implica que la clínica no lo ofrezca. Un directorio de terceros lista PGT-A sin fuente oficial.',
          kind: 'warn'
        },
        {
          name: 'Ayuda metropolitana de Tokio al tratamiento de infertilidad (nuevo sistema desde abril de 2026)',
          status: 'Explicado en la web oficial',
          body: 'La web explica el sistema de Tokio desde abril de 2026: cubre copago del seguro más medicina avanzada hasta JPY 150.000 por ciclo, con límites de edad/ciclos (6 ciclos menores de 40; 3 ciclos de 40 a 42).',
          note: 'Solo residentes de Tokio; pacientes extranjeros no elegibles. Fuente: página de tarifas y ayudas de la clínica.',
          kind: 'neutral'
        }
      ],
      eligibility: [
        { field: 'Requisito de matrimonio legal', value: 'Parejas legalmente casadas (guía de la sociedad y seguro japonés)', basis: 'Páginas de TRA y seguro de la clínica; el registro de TRA de la JSOG cubre parejas legalmente casadas' },
        { field: 'Mujeres solteras, FIV rutinaria', value: 'No confirmado en fuentes públicas', basis: 'La web de la clínica no lo menciona' },
        { field: 'Parejas del mismo sexo', value: 'No confirmado en fuentes públicas', basis: 'La web de la clínica no lo menciona' },
        { field: 'Restricciones a extranjeros', value: 'No confirmado en fuentes públicas (sin página de pacientes internacionales)', basis: 'No se encontró página internacional' },
        { field: 'Límite de edad', value: 'Sin límite legal; el seguro termina a los 43, posible consulta privada', basis: 'Página de TRA de la clínica' },
        { field: 'Gametos donados', value: 'No se ofrece (declaración de la clínica)', basis: 'Página de TRA: no se realiza donación de semen ni óvulos de terceros' },
        { field: 'Gestación subrogada', value: 'Prohibida (solo estado legal)', basis: 'Postura de la JSOG sobre gestación subrogada' }
      ],
      facts: [
        { label: 'Nombre registrado oficial', value: 'Roppongi Ladies Clinic, Roppongi (SBC Medical Group)', source: 'Web oficial' },
        { label: 'Número de registro / licencia', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Regulador', value: 'JSOG (registro de TRA); Ministerio de Salud, Trabajo y Bienestar (seguro)', source: 'Web de la clínica y normas de la JSOG' },
        { label: 'Estado de registro + consulta oficial', value: 'Instalación de TRA de la JSOG (aviso oficial de notificación); enlace de consulta pendiente', source: 'Web oficial' },
        { label: 'Año de fundación', value: '13 de diciembre de 2012 (Roppongi); Ikebukuro abrió el 23 de enero de 2025', source: 'Web oficial' },
        { label: 'Dirección', value: 'Edificio Sumitomo Fudosan Roppongi-dori 6F, 7-18-18 Roppongi, Minato-ku, Tokio 106-0032', source: 'Web oficial' },
        { label: 'Web oficial', value: 'https://www.sbc-ladies.com/clinic/roppongi/', source: 'Informado por la institución' },
        { label: 'Acreditaciones', value: 'Instalación de TRA de la JSOG (aviso oficial); ayuda de Tokio (explicación oficial); PGT no confirmado en la web', source: 'Web oficial' },
        { label: 'Alcance y vigencia', value: 'TRA (FIV/ICSI/transferencia de congelados); PGT no confirmado; vigencia no publicada', source: 'Página de TRA' },
        { label: 'Idiomas', value: 'No confirmado en fuentes públicas (sin servicio en idiomas extranjeros en la web)', source: '—' }
      ],
      technologies: [
        { name: 'FIV', status: 'Información pública de la institución' },
        { name: 'ICSI (Piezo-ICSI en todos los casos)', status: 'Información pública de la institución' },
        { name: 'PGT-A / PGT-M / PGT-SR', status: 'No confirmado en fuentes públicas (no figura)' },
        { name: 'Transferencia de embriones congelados', status: 'Información pública de la institución' },
        { name: 'Congelación de óvulos / semen', status: 'Información pública de la institución' },
        { name: 'Óvulos / semen de donante', status: 'No se ofrece (declaración de la clínica)' },
        { name: 'Gestación subrogada', status: 'Prohibida (solo estado legal, sin facilitación)' },
        { name: 'Otros (cultivo time-lapse, punción con sedación IV, IUI, IMSI/PICSI)', status: 'Información pública de la institución' }
      ],
      lab: [
        { label: 'Acreditación del laboratorio', value: 'No confirmado en fuentes públicas (sin CAP / ISO publicado)', source: '—' },
        { label: 'Alcance de la acreditación', value: 'No publicado', source: '—' },
        { label: 'Credenciales de embriólogos', value: '12 embriólogos a sept. 2025 (web oficial), incluidos profesionales con más de 10 años de cultivo', source: 'Web oficial' },
        { label: 'Cualificación e historial en PGT', value: 'No confirmado en fuentes públicas (PGT no figura en la web)', source: '—' },
        { label: 'Director del laboratorio', value: 'No publicado', source: '—' }
      ],
      physicians: [
        { name: 'Yasunori Komatsu (director de Roppongi)', reg: 'Especialista en obstetricia y ginecología certificado por la JSOG (la clínica declara equipo centrado en especialistas JSOG)', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: 'Japonés', academic: 'Puestos previos: Hospital Teikyo University Mizonokuchi, Hospital Aiiku, Centro Nacional de Salud y Desarrollo Infantil (clínica de infertilidad)', sourceType: 'Informado por la institución', sourceLink: 'https://www.sbc-ladies.com/infertility/ivf/', lastChecked: '2026-12-16' },
        { name: '4 médicos a tiempo completo (sept. 2025)', reg: 'La clínica declara equipo centrado en especialistas JSOG', regLink: 'https://www.sbc-ladies.com/clinic/doctor.html', langs: 'Japonés', academic: '—', sourceType: 'Informado por la institución', sourceLink: 'https://www.sbc-ladies.com/clinic/', lastChecked: '2026-12-16' }
      ],
      success: [
        { metric: 'Embarazo por transferencia embrionaria (33–35 años, Roppongi)', value: '53,0%', definition: 'Ene–dic 2025: embarazo por transferencia embrionaria', population: '33–35', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'La clínica compara con la media nacional del ART Data Book de la JSOG 2023 para el mismo grupo (47,4%)' },
        { metric: 'Embarazo por transferencia embrionaria (36–38 años, Roppongi)', value: '49,5%', definition: 'Ene–dic 2025: embarazo por transferencia embrionaria', population: '36–38', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'Referencia nacional 42,2% (JSOG 2023)' },
        { metric: 'Embarazo por transferencia embrionaria (39–41 años, Roppongi)', value: '40,9%', definition: 'Ene–dic 2025: embarazo por transferencia embrionaria', population: '39–41', year: '2025', sourceType: 'Informado por la institución', sourceLink: 'https://www.sbc-ladies.com/clinic/roppongi/', note: 'Referencia nacional 33,4% (JSOG 2023); por transferencia, no nacidos vivos' }
      ],
      international: [
        { label: 'Idiomas', value: 'No confirmado en fuentes públicas (sin servicio en idiomas extranjeros en la web)', source: '—' },
        { label: 'Coordinador internacional', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Documentos para visado', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Consulta remota', value: 'No confirmado en fuentes públicas', source: '—' },
        { label: 'Medios de pago y moneda', value: 'No confirmado en fuentes públicas (seguro japonés solo para titulares elegibles)', source: '—' },
        { label: 'Certificado de matrimonio / traducción', value: 'No confirmado en fuentes públicas (el seguro exige confirmar estado civil)', source: 'Web oficial' }
      ],
      costs: [
        { label: 'Alcance publicado', value: 'Tarifario privado oficial (revisado abril 2022, IVA incl.): punción JPY 77.000, cultivo JPY 110.000, transferencia de congelado JPY 121.000, etc.', source: 'Tarifario de la clínica' },
        { label: 'Moneda', value: 'JPY', source: 'Web oficial' },
        { label: 'Incluye medicación / pruebas / laboratorio', value: 'El tarifario cubre procedimiento y consumibles; consulta, pruebas y medicación son aparte (nota de la clínica)', source: 'Web oficial' },
        { label: 'Última actualización', value: 'Abril 2022 (añadidos posteriores en la web)', source: 'Web oficial' }
      ],
      legal: [
        'La TRA japonesa se ofrece a parejas legalmente casadas según las guías de la JSOG y el registro de TRA; los pacientes extranjeros no tienen cobertura del seguro ni ayudas de Tokio.',
        'La gestación subrogada no está permitida en Japón; la JSOG se opone. Esta página solo registra el estado legal.',
        'La clínica declara no ofrecer donación de semen ni óvulos de terceros; la disponibilidad de PGT no se confirma en la web y debe consultarse.',
        'Visado, traducción de historiales y seguimiento transfronterizo son responsabilidad del paciente.'
      ],
      sources: [
        { label: 'Página oficial de Roppongi', type: 'Informado por la institución', url: 'https://www.sbc-ladies.com/clinic/roppongi/' },
        { label: 'Sobre la clínica (historia, tamaño)', type: 'Informado por la institución', url: 'https://www.sbc-ladies.com/clinic/' },
        { label: 'Acceso y dirección', type: 'Informado por la institución', url: 'https://www.sbc-ladies.com/clinic/access.html' },
        { label: 'TRA (reproducción asistida): explicación y tarifas', type: 'Informado por la institución', url: 'https://www.sbc-ladies.com/infertility/ivf/' },
        { label: 'Directorio de médicos', type: 'Informado por la institución', url: 'https://www.sbc-ladies.com/clinic/doctor.html' }
      ],
      revisions: [
        { date: '2026-12-16', change: 'Creado el perfil con fuentes públicas: información del hospital, registro de TRA de la JSOG y estado de PGT, alcance de tratamientos, tasas por edad 2025 y tarifas (pendiente de revisor con nombre)', by: 'Revisor por asignar' }
      ],
      faq: [
        { q: '¿Qué acreditaciones japonesas de reproducción asistida tiene Roppongi Ladies Clinic?', a: 'La página oficial de TRA declara que la clínica debe notificar a la JSOG la evolución de embarazos y partos tras FIV para estadísticas anónimas, e incluye FIV, ICSI (Piezo-ICSI) y transferencia de congelados, coherente con el registro de instalación de TRA de la JSOG. Sobre la segunda acreditación —aprobación de la JSOG para PGT— la web oficial no incluye PGT-A/PGT-M/PGT-SR, por lo que se marca como no confirmado en fuentes públicas; confirmar con la clínica. Fuente: página de TRA.' },
        { q: '¿Cómo deben leerse las tasas de embarazo publicadas?', a: 'La página de Roppongi publica 2025 (ene–dic) embarazo por transferencia embrionaria por edad: 33–35 53,0%, 36–38 49,5%, 39–41 40,9%, frente a las medias nacionales del ART Data Book de la JSOG 2023 (47,4% / 42,2% / 33,4%). Son tasas por transferencia, no nacidos vivos por ciclo, y no deben clasificarse frente a otras definiciones. Fuente: página de Roppongi.' },
        { q: '¿Atiende a pacientes extranjeros o hay apoyo en chino?', a: 'La web oficial no tiene página de pacientes internacionales ni de servicio en chino; el apoyo idiomático y la reserva de extranjeros no se confirman en fuentes públicas. La primera visita se gestiona por teléfono (0120-853-999) o según el aviso oficial de reservas. Fuente: web oficial.' },
        { q: '¿Esta página recomienda la clínica?', a: 'No. Es un perfil de credenciales e información pública. No clasifica, puntúa ni recomienda instituciones y no es asesoramiento médico ni legal. Cada dato lleva fuente y fecha de verificación; los no confirmados se marcan como tales.' }
      ]
    }
  },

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
