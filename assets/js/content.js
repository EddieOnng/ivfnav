/* ============================================================
   ivfnav — 全站文案（中文 / English）
   后续修改页面文字，只需要改这个文件里对应的字段。
   ============================================================ */

const CONTENT = {
  zh: {
    meta: {
      title: 'ivfnav | 海外辅助生殖诊所导航与免费咨询',
      description: 'ivfnav 为您提供海外辅助生殖诊所导航、治疗方案对比与免费一对一顾问咨询，覆盖美国、泰国、日本、马来西亚等热门目的地。'
    },
    topbar: {
      note: '免费初步咨询 · 专业顾问 24 小时内回复',
      cta: '立即咨询'
    },
    nav: {
      home: '首页',
      clinics: '诊所导航',
      services: '治疗方案',
      about: '关于我们',
      stories: '用户故事',
      faq: '常见问题',
      contact: '联系我们',
      cta: '免费获取方案',
      menu: '打开菜单'
    },
    common: {
      learnMore: '了解更多',
      viewClinics: '查看诊所',
      book: '预约咨询',
      allServices: '全部方案',
      readMore: '阅读更多',
      backHome: '返回首页',
      from: '起',
      verified: '已认证',
      popular: '热门'
    },
    hero: {
      eyebrow: '海外辅助生殖 · 一站式导航',
      titleTop: '开启好孕之旅，',
      titleBottom: '从找到对的诊所开始',
      subtitle: '我们筛选全球优质生殖中心，用清晰的方案对比和全程中文顾问服务，陪您做出更安心的选择。',
      primary: '免费获取专属方案',
      secondary: '浏览合作诊所',
      trust: ['全程中文服务', '信息严格保密', '24 小时快速响应'],
      cardTop: '值得信赖的顾问团队',
      cardTitle: '每一个好孕故事，\n都从一次认真沟通开始',
      cardText: '从初诊评估到海外行程，我们与您同行。',
      cardBadge: '1 对 1 专属顾问'
    },
    stats: [
      { value: '120+', label: '合作生殖中心' },
      { value: '10', label: '国家与地区' },
      { value: '24h', label: '顾问快速响应' },
      { value: '4.9', label: '客户满意度 / 5' }
    ],
    destinations: {
      eyebrow: '热门目的地',
      title: '连接全球优质生殖资源',
      subtitle: '不同国家在法律法规、技术优势与预算上各有特点，我们帮您找到更适合的起点。',
      items: [
        { country: '美国', en: 'United States', desc: '技术领先，实验室与基因筛查体系成熟。', count: '42 家合作诊所', tags: ['技术领先', 'PGT 筛查'] },
        { country: '泰国', en: 'Thailand', desc: '性价比较高，中文服务完善，流程成熟。', count: '28 家合作诊所', tags: ['高性价比', '中文服务'] },
        { country: '日本', en: 'Japan', desc: '精细医疗与严谨流程，适合重视体验的家庭。', count: '19 家合作诊所', tags: ['精细医疗', '近距离'] },
        { country: '马来西亚', en: 'Malaysia', desc: '合规框架清晰，费用相对友好。', count: '15 家合作诊所', tags: ['合规清晰', '预算友好'] },
        { country: '俄罗斯', en: 'Russia', desc: '实验室体系成熟，可提供遗传学检测等服务。', count: '示例数据', tags: ['机构信息', '资质核验'] },
        { country: '格鲁吉亚', en: 'Georgia', desc: '近年国际患者服务发展较快，注意核验法律框架。', count: '示例数据', tags: ['国际患者', '资质核验'] },
        { country: '吉尔吉斯斯坦', en: 'Kyrgyzstan', desc: '需重点核验卫生部牌照与第三方辅助生殖法律状态。', count: '示例数据', tags: ['牌照核验', '法规提示'] },
        { country: '哥伦比亚', en: 'Colombia', desc: '拉美地区重要目的地，注意核验机构注册与法规。', count: '示例数据', tags: ['资质核验', '法规提示'] },
        { country: '墨西哥', en: 'Mexico', desc: '距离北美较近，注意核验机构资质与适用法律。', count: '示例数据', tags: ['资质核验', '就近便利'] },
        { country: '中国台湾地区', en: 'Taiwan region of China', desc: '医疗资源丰富，注意核验当地法规与机构资质。', count: '示例数据', tags: ['资质核验', '法规提示'] }
      ]
    },
    services: {
      eyebrow: '治疗方案',
      title: '从评估到迎来宝宝，全程陪伴',
      subtitle: '我们不做单一方案的推销，而是根据您的检查结果、预算与时间安排，整理出可比较的选项。',
      items: [
        { icon: 'sparkles', title: '试管婴儿IVF', desc: '从促排、取卵到胚胎移植，梳理每一步流程与注意事项，并可帮您预约医生远程沟通。', points: ['方案对比', '流程说明', '费用预估'] },
        { icon: 'snow', title: '冻卵与冻胚', desc: '为生育力保存提供时间与地点选择，解读适用的法律与流程。', points: ['生育力评估', '机构对比', '保存方案'] },
        { icon: 'dna', title: '基因筛查 PGT', desc: '了解胚胎植入前遗传学检测的适用范围、流程与报告解读。', points: ['适用人群', '检测流程', '报告解读'] },
        { icon: 'heart', title: '第三方辅助生殖', desc: '在合规框架下提供信息导航与流程说明，尊重不同家庭的构建方式。', points: ['法规说明', '机构信息', '流程陪伴'] }
      ]
    },
    why: {
      eyebrow: '为什么选择 ivfnav',
      title: '不只是导航，更是您的同行者',
      items: [
        { icon: 'shield', title: '严格筛选', desc: '合作机构均经过资质、实验室与患者反馈多维度核验。' },
        { icon: 'message', title: '全程中文', desc: '从第一次咨询到海外就诊，专属顾问协助沟通与翻译。' },
        { icon: 'clock', title: '快速响应', desc: '工作日通常 2–4 小时内回复，紧急需求可直达即时通讯。' },
        { icon: 'lock', title: '隐私保护', desc: '您的信息仅用于咨询对接，绝不向第三方出售或泄露。' }
      ],
      visualTop: '我们的承诺',
      visualTitle: '把复杂留给我们，\n把安心留给您',
      visualText: 'Clear answers. Compassionate guidance.'
    },
    process: {
      eyebrow: '咨询流程',
      title: '四步开启您的好孕计划',
      steps: [
        { n: '01', title: '提交需求', desc: '留下联系方式与基本情况，1 分钟即可完成。' },
        { n: '02', title: '顾问沟通', desc: '专属顾问了解您的病史、预算与时间，厘清关键问题。' },
        { n: '03', title: '匹配方案', desc: '整理可比较的诊所与方案，说明差异、费用与风险。' },
        { n: '04', title: '全程陪同', desc: '预约、出行、就诊与随访环节持续提供支持。' }
      ]
    },
    testimonials: {
      eyebrow: '真实声音',
      title: '他们的故事，也是我们的动力',
      more: '查看全部故事',
      items: [
        { quote: '顾问把几个国家的方案放在一起讲得很清楚，我们终于知道该从哪里开始。', name: 'L 女士', detail: '美国 IVF 咨询 · 2025' },
        { quote: '所有流程都有人跟进，语言完全不是问题，心里踏实了很多。', name: 'W 先生', detail: '泰国治疗陪伴 · 2025' },
        { quote: '信息保密做得很到位，沟通非常耐心，推荐给了朋友。', name: 'Z 女士', detail: '冻卵方案咨询 · 2026' }
      ]
    },
    stories: {
      eyebrow: '真实声音',
      title: '他们的故事，也是我们的动力',
      subtitle: '每一段旅程都不相同，但把信息讲清楚、把流程拆明白、全程有人陪伴，是我们希望送给每个家庭的共同体验。',
      note: '以下故事为展示用示例，正式上线前请替换为经授权的真实用户反馈。',
      introTitle: '为什么我们如此重视每一段故事',
      intro: [
        '在辅助生殖的路上，家庭面对的往往不只是医学问题，还有信息不对称、语言障碍，以及一次次等待中的不确定。',
        '我们把这些真实需求放在设计服务的第一位：把方案讲清楚，把问题问明白，让每一步都有据可依、有人回应。'
      ],
      items: [
        { name: 'L 女士', detail: '美国 IVF 咨询 · 2025', tag: '方案对比', title: '从"不知道从哪开始"，到心里有了方向', quote: '顾问把几个国家的方案放在一起讲得很清楚，我们终于知道该从哪里开始。', body: '最初我们面对的是一堆看不懂的术语和彼此矛盾的说法。顾问没有急着推荐，而是先了解我们的检查结果、预算和时间，再把几个国家的差异逐条摆出来。那次沟通之后，我们第一次觉得这件事是可以一步步规划的。' },
        { name: 'W 先生', detail: '泰国治疗陪伴 · 2025', tag: '全程陪同', title: '语言不再是障碍，流程有人跟进', quote: '所有流程都有人跟进，语言完全不是问题，心里踏实了很多。', body: '从预约、出发到就诊，每个环节都有人提醒我们下一步该做什么。遇到临时变动时，顾问也第一时间帮忙沟通协调。对我们来说，最宝贵的其实不是某一条信息，而是"随时能找到人"的确定感。' },
        { name: 'Z 女士', detail: '冻卵方案咨询 · 2026', tag: '隐私保护', title: '被认真倾听，也被妥善保护', quote: '信息保密做得很到位，沟通非常耐心，推荐给了朋友。', body: '我问的问题很细，也反复改过几次决定，顾问始终耐心回应，从未催促。整个过程中个人信息只用于必要的沟通，没有向任何第三方透露。这种被尊重的感觉，让我愿意把 ivfnav 推荐给有同样困扰的朋友。' }
      ],
      ctaTitle: '下一段故事，可以从一次沟通开始',
      ctaText: '无论您处在哪个阶段，第一次咨询都是免费的。',
      ctaPrimary: '免费预约咨询'
    },
    faqPreview: {
      eyebrow: '常见问题',
      title: '您关心的问题，我们先回答',
      more: '查看全部问题',
      items: [
        { q: '初步咨询是免费的吗？', a: '是的，初步咨询完全免费。顾问会根据您的情况提供基础建议，只有在您决定进一步服务时才会涉及相关费用。' },
        { q: '提交信息后多久会收到回复？', a: '工作日提交的咨询通常在 2–4 小时内回复；非工作日则会在下一个工作日上午回复。紧急需求可直接通过即时通讯联系我们。' },
        { q: '你们覆盖哪些国家？', a: '目前覆盖美国、泰国、日本、马来西亚、俄罗斯、格鲁吉亚、吉尔吉斯斯坦、哥伦比亚、墨西哥、中国台湾地区，并持续拓展更多合规优质的生殖中心。具体可前往诊所导航查看。' },
        { q: '我的个人信息安全吗？', a: '我们严格遵守隐私政策，您的信息仅用于咨询对接，不会出售或泄露给第三方。' }
      ]
    },
    cta: {
      title: '准备好开始了吗？',
      subtitle: '留下需求，让专业顾问帮您理清下一步。第一次沟通完全免费。',
      primary: '免费预约咨询',
      secondary: '通过 WhatsApp 联系'
    },
    footer: {
      tagline: '清晰、可信、有温度的辅助生殖信息导航。',
      columns: [
        { title: '探索', links: [{ t: '诊所导航', h: '/clinics' }, { t: '治疗方案', h: '/services' }, { t: '关于我们', h: '/about' }, { t: '用户故事', h: '/stories' }] },
        { title: '支持', links: [{ t: '常见问题', h: '/faq' }, { t: '联系我们', h: '/contact' }, { t: '隐私政策', h: '/privacy' }] }
      ],
      contactTitle: '联系顾问',
      contactLines: ['邮箱：hello@ivfnav.com', 'WhatsApp / 微信 / LINE / Telegram', '工作日 9:00–20:00（GMT+8）'],
      copyright: '© 2026 ivfnav. 保留所有权利。',
      disclaimer: '本站内容仅供参考，不构成医疗建议。具体诊疗方案请咨询专业医生。'
    },
    clinics: {
      eyebrow: '机构资质档案',
      title: '可核验的辅助生殖机构信息档案',
      subtitle: '本页为信息汇编，不排序、不评分、不推荐机构。可按国家与治疗项目检索，查看机构的资质、准入规则与数据口径。',
      searchPlaceholder: '搜索机构名称或城市',
      filterCountry: '国家 / 地区',
      filterService: '治疗项目',
      allCountries: '全部国家',
      allServices: '全部项目',
      resultPrefix: '共找到',
      resultSuffix: '家机构',
      empty: '没有符合条件的机构，试试放宽筛选条件。',
      card: { view: '查看资质档案', compare: '加入对比', contact: '咨询该机构' },
      note: '示例档案仅用于展示字段结构，不代表真实机构；所有事实性字段均标注来源与核验日期。'
    },
    servicesPage: {
      eyebrow: '治疗方案',
      title: '把复杂的选项，讲成听得懂的话',
      subtitle: '每一项方案都从适用情况、流程、时间与费用维度展开，帮助您与医生沟通时更有准备，还可帮您预约医生远程沟通。',
      detailButton: '咨询该方案',
      includes: '您可以获得',
      faqTitle: '关于治疗方案的常见疑问',
      items: [
        { icon: 'sparkles', title: '试管婴儿IVF', desc: '梳理从检查、促排卵、取卵、受精到胚胎移植的完整路径，并解释不同方案的取舍，可帮您预约医生远程沟通。', points: ['个体化方案对比', '时间线与用药说明', '费用区间与影响因素', '风险与成功率说明'] },
        { icon: 'snow', title: '冻卵与冻胚', desc: '帮助评估生育力保存的时机与适用地区，理解保存期限、法律限制与后续使用流程。', points: ['生育力评估要点', '不同地区法规对比', '保存流程与费用', '未来使用说明'] },
        { icon: 'dna', title: '基因筛查 PGT-A / PGT-M / PGT-SR', desc: '解释胚胎植入前遗传学检测的适应证、取样流程与报告含义，辅助您与遗传顾问沟通。PGT-A 筛查染色体数目异常，PGT-M 针对单基因遗传病，PGT-SR 针对染色体结构异常。', points: ['适用情况说明', 'PGT-A 染色体数目', 'PGT-M 单基因病', 'PGT-SR 结构异常', '检测流程与周期', '报告解读要点'] },
        { icon: 'heart', title: '第三方辅助生殖', desc: '在合法合规的前提下，提供地区法规概览与流程信息，尊重不同家庭的构建路径。', points: ['地区法规概览', '合规机构信息', '流程与时间预期', '心理与法律支持'] }
      ],
      faq: [
        { q: '如何判断哪种方案适合我？', a: '需要结合年龄、检查结果、既往病史和生育目标综合判断。顾问会先梳理您的基本情况，再整理可供比较的选项，最终以医生的临床建议为准。' },
        { q: '费用大概是什么区间？', a: '不同国家、诊所和方案差异较大。我们会给出大致区间与影响因素，帮助您在预算内做决策，具体报价以机构确认为准。' },
        { q: '整个过程需要多长时间？', a: '从初次咨询到完成一个治疗周期，通常需要数周至数月，取决于检查、方案类型和个人身体情况。顾问会在匹配方案时说明大致时间线。' }
      ]
    },
    about: {
      eyebrow: '关于我们',
      title: '让每一个选择，都有据可依',
      storyTitle: '我们为什么做 ivfnav',
      story: [
        '辅助生殖的信息往往分散、专业门槛高，且夹杂着大量难以核实的宣传。很多家庭在最需要清晰答案的时候，反而更难判断该相信谁。',
        'ivfnav 希望成为一座桥梁：把经过核验的机构信息、可比较的方案说明和真实的服务体验整理在一起，再用中文顾问服务陪伴您走完整个过程。',
        '我们不做夸大承诺，也不替您做医疗决定。我们做的，是把信息讲清楚，把问题问明白，让您和医生一起做出更合适的选择。'
      ],
      missionTitle: '我们的原则',
      values: [
        { icon: 'check', title: '信息可核验', desc: '机构资质、实验室条件与患者反馈均经过多维度核验。' },
        { icon: 'scale', title: '选择不偏颇', desc: '呈现不同国家与方案的差异，而不是推销单一选项。' },
        { icon: 'heart', title: '沟通有温度', desc: '尊重每个家庭的节奏与隐私，耐心回答每一个问题。' }
      ],
      teamTitle: '顾问团队（示例）',
      teamSubtitle: '以下为展示用的人物占位信息，资质身份与服务时间后续可替换为真实团队成员资料。',
      team: [
        { name: '陈顾问', role: '资深生殖顾问', credential: 'XX 医学院毕业 · XX 生殖科医生从业 8 年', desc: '8 年海外辅助生殖咨询经验，擅长美国与泰国方案规划。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' },
        { name: '林顾问', role: '中文服务专员', credential: 'XX 医学院毕业 · XX 生殖科医生从业 6 年', desc: '全程陪同沟通与预约，熟悉日本、马来西亚就诊流程。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' },
        { name: '李顾问', role: '方案评估顾问', credential: 'XX 医学院毕业 · XX 生殖科医生从业 7 年', desc: '专注检查结果解读与治疗路径对比，耐心细致。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' }
      ],
      consultService: {
        title: '顾问服务时间与联系方式',
        workday: '工作日 9:00–20:00（GMT+8）',
        holiday: '节假日 10:00–18:00（GMT+8）',
        response: '工作日提交的咨询通常在 2–4 小时内回复；非工作日提交的咨询会在下一个工作日上午回复。',
        urgent: '紧急需求可直接通过 WhatsApp 或微信联系我们。',
        channels: '邮箱 hello@ivfnav.com · WhatsApp / 微信 / LINE / Telegram',
        note: '以上顾问身份、资质与服务时间为展示示例，正式上线前请替换为真实、可核验的信息。'
      },
      numberTitle: '用数字说话',
      numbers: [
        { value: '120+', label: '合作机构' },
        { value: '10', label: '覆盖国家' },
        { value: '3,000+', label: '累计咨询家庭' },
        { value: '4.9', label: '平均评分' }
      ]
    },
    contact: {
      eyebrow: '联系我们',
      title: '开启您的好孕之旅',
      subtitle: '填写信息，资深顾问将在 24 小时内通过您选择的方式与您联系，提供免费的初步方案评估。',
      benefits: [
        { icon: 'gift', title: '免费 1 对 1 咨询', desc: '初步沟通完全免费，无任何隐形费用。' },
        { icon: 'clock', title: '24 小时快速响应', desc: '提交后顾问主动联系，无需漫长等待。' },
        { icon: 'globe', title: '全球优质资源', desc: '覆盖美国、泰国、日本、马来西亚等地优质生殖中心。' },
        { icon: 'message', title: '全程中文服务', desc: '从咨询到就诊，专属顾问全程协助沟通。' }
      ],
      directTitle: '直接联系我们',
      directSubtitle: '选择您方便的方式，顾问会尽快回复。',
      channels: [
        { icon: 'mail', name: '邮箱', value: 'hello@ivfnav.com', href: 'mailto:hello@ivfnav.com', action: '发送邮件' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: '开始聊天' },
        { icon: 'message', name: '微信', value: 'ivfnav_official', href: '#', action: '复制微信号', copy: 'ivfnav_official' },
        { icon: 'send', name: 'Telegram', value: '@ivfnav', href: 'https://t.me/ivfnav', action: '打开聊天' },
        { icon: 'message', name: 'LINE', value: '@ivfnav', href: 'https://line.me/ti/p/~ivfnav', action: '添加好友' }
      ],
      formTitle: '预约免费咨询',
      formSubtitle: '带 * 为必填项。信息仅顾问可见，严格保密。',
      form: {
        name: '姓名', namePh: '请输入您的称呼',
        email: '邮箱', emailPh: 'name@example.com',
        phone: '手机号 / 即时通讯账号', phonePh: '手机号或 WeChat / WhatsApp 账号',
        channel: '希望的联系渠道',
        channelOptions: ['WhatsApp', '微信', 'LINE', 'Telegram', '邮箱', '电话'],
        interest: '咨询内容（可多选）',
        interests: ['试管婴儿IVF', '冻卵 / 冻胚', '基因筛查', '第三方辅助生殖', '预约医生远程沟通', '其他'],
        message: '补充说明（选填）', messagePh: '简单描述您的情况或想了解的问题…',
        agree: '我同意隐私政策，并授权顾问通过上述方式与我联系。',
        submit: '立即获取免费咨询',
        submitting: '提交中…'
      },
      successTitle: '提交成功',
      successText: '顾问会在 24 小时内通过您选择的方式与您联系。',
      successAgain: '再提交一份',
      errorText: '请填写姓名和至少一种联系方式。'
    },
    faqPage: {
      eyebrow: '常见问题',
      title: 'Questions, Answered',
      subtitle: '没有找到想要的答案？我们的顾问很乐意为您解答。',
      cta: '联系顾问',
      groups: [
        { title: '咨询与流程', items: [
          { q: '初步咨询是免费的吗？', a: '是的，初步咨询完全免费。顾问会根据您的情况提供专业建议，帮助您了解适合的方案和地区。只有在您决定进一步服务时，才会涉及相关费用。' },
          { q: '提交信息后多久会有人回复？', a: '工作日提交的咨询通常在 2–4 小时内回复；非工作日提交的咨询会在下一个工作日上午回复。紧急需求可直接通过 WhatsApp 联系我们。' },
          { q: '第一次咨询需要准备什么？', a: '建议准备既往检查报告、治疗经历和您最关心的问题。如果暂时没有资料也可以先沟通，顾问会告诉您下一步需要补充哪些信息。' },
          { q: '咨询后会立刻推荐诊所吗？', a: '不会。顾问会先充分了解您的情况，再整理可比较的选项，并说明各方案的差异、费用与时间预期，最终以医生的临床建议为准。' }
        ]},
        { title: '方案与费用', items: [
          { q: '你们能提供哪些国家的诊所信息？', a: '目前覆盖美国、泰国、日本、马来西亚、俄罗斯、格鲁吉亚、吉尔吉斯斯坦、哥伦比亚、墨西哥、中国台湾地区，并持续拓展更多合规优质的生殖中心。具体可前往诊所导航查看。' },
          { q: '治疗费用大概是多少？', a: '不同国家、诊所和方案差异较大。顾问会提供大致区间与影响因素，具体报价以机构确认为准。' },
          { q: '成功率数据怎么看？', a: '成功率受年龄、病因、方案等多种因素影响，不同机构的统计口径也可能不同。我们会帮您理解数据背后的含义，而不是只看一个数字。' },
          { q: '是否提供分期或金融方案？', a: '部分地区与机构提供分期或第三方金融方案，顾问会说明可用选项与申请条件。' }
        ]},
        { title: '隐私与安全', items: [
          { q: '我的个人信息安全吗？', a: '我们严格遵守隐私政策，您的个人信息仅用于咨询服务，不会出售或泄露给任何第三方。' },
          { q: '可以匿名咨询吗？', a: '可以先通过即时通讯进行基础沟通；如果需要安排顾问回电或正式方案评估，则需要提供必要的联系方式。' }
        ]}
      ]
    },
    privacy: {
      eyebrow: '法律信息',
      title: '隐私政策',
      updated: '更新日期：2026 年 12 月 11 日',
      intro: '本隐私政策说明 ivfnav（以下简称“我们”）如何收集、使用和保护您的个人信息。使用本站即表示您理解并同意本政策。',
      sections: [
        { title: '1. 我们收集的信息', body: '当您提交咨询表单或通过即时通讯联系我们时，我们可能收集您的姓名、邮箱、电话、即时通讯账号、您选择的咨询内容以及您主动提供的补充说明。我们也可能收集基本的访问统计信息，用于了解网站使用情况。' },
        { title: '2. 信息的使用目的', body: '您的信息仅用于：回复您的咨询、提供方案与诊所信息、安排顾问沟通，以及改进我们的服务。我们不会将您的个人信息用于与咨询无关的目的。' },
        { title: '3. 信息的共享', body: '我们不会出售、出租或泄露您的个人信息。为完成您请求的服务，我们可能在您授权后，将必要信息共享给相关诊所或顾问，并要求其承担同等的保密义务。' },
        { title: '4. 数据保护', body: '我们采取合理的技术与管理措施保护您的信息，防止未经授权的访问、披露或丢失。但由于互联网环境的固有风险，我们无法保证绝对安全。' },
        { title: '5. 您的权利', body: '您有权随时请求访问、更正或删除您的个人信息，或撤回同意。请通过 hello@ivfnav.com 与我们联系，我们将在合理期限内处理。' },
        { title: '6. 第三方链接', body: '本站可能链接至第三方网站或服务。我们不对第三方网站的隐私实践负责，建议您查阅其隐私政策。' },
        { title: '7. 免责声明', body: '本站内容仅供信息参考，不构成医疗诊断或治疗建议。具体诊疗决策请咨询具备资质的专业医生。' },
        { title: '8. 政策更新', body: '我们可能适时更新本政策，更新后的版本将公布在本页面并标注更新日期。' }
      ],
      contactTitle: '联系我们',
      contactText: '如对隐私政策有任何疑问，请发送邮件至 hello@ivfnav.com。'
    },
    formExtra: {
      copied: '已复制到剪贴板',
      selectAtLeastOne: '请至少选择一项咨询内容。',
      demoNote: '演示表单：提交后会显示成功提示，不会实际发送数据。接入邮箱或表单服务即可正式使用。'
    },
    notFound: { title: '页面未找到', text: '您访问的页面不存在或已被移动。', button: '返回首页' }
  },

  en: {
    meta: {
      title: 'ivfnav | IVF Clinic Directory & Free Consultation',
      description: 'ivfnav connects you with verified fertility clinics worldwide, clear treatment comparisons, and free one-on-one Chinese-language consultations.'
    },
    topbar: {
      note: 'Free initial consultation · Consultant replies within 24 hours',
      cta: 'Get started'
    },
    nav: {
      home: 'Home',
      clinics: 'Clinic Directory',
      services: 'Treatments',
      about: 'About Us',
      stories: 'Stories',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Get a Free Plan',
      menu: 'Open menu'
    },
    common: {
      learnMore: 'Learn more',
      viewClinics: 'View clinics',
      book: 'Book a consultation',
      allServices: 'All treatments',
      readMore: 'Read more',
      backHome: 'Back to home',
      from: 'from',
      verified: 'Verified',
      popular: 'Popular'
    },
    hero: {
      eyebrow: 'IVF abroad · All in one place',
      titleTop: 'Your journey to parenthood,',
      titleBottom: 'starting with the right clinic',
      subtitle: 'We connect you with carefully vetted fertility centers, clear treatment comparisons, and dedicated Chinese-speaking support at every step.',
      primary: 'Get your free plan',
      secondary: 'Explore clinics',
      trust: ['Chinese-language support', 'Strict privacy', '24-hour response'],
      cardTop: 'A team you can trust',
      cardTitle: 'Every happy story begins\nwith a real conversation',
      cardText: 'From your first assessment to your arrival abroad, we walk with you.',
      cardBadge: '1-on-1 dedicated consultant'
    },
    stats: [
      { value: '120+', label: 'Partner clinics' },
      { value: '10', label: 'Countries & regions' },
      { value: '24h', label: 'Consultant response' },
      { value: '4.9', label: 'Client rating / 5' }
    ],
    destinations: {
      eyebrow: 'Popular destinations',
      title: 'Connected to the world’s best fertility care',
      subtitle: 'Every country differs in regulation, expertise and cost. We help you find the right place to begin.',
      items: [
        { country: 'United States', en: '美国', desc: 'Leading technology with mature lab and genetic screening systems.', count: '42 partner clinics', tags: ['Advanced tech', 'PGT screening'] },
        { country: 'Thailand', en: '泰国', desc: 'Strong value, established processes and Chinese-speaking support.', count: '28 partner clinics', tags: ['Great value', 'Chinese support'] },
        { country: 'Japan', en: '日本', desc: 'Precision care and rigorous processes for a comfortable experience.', count: '19 partner clinics', tags: ['Precision care', 'Close to home'] },
        { country: 'Malaysia', en: '马来西亚', desc: 'Clear regulatory framework and more accessible costs.', count: '15 partner clinics', tags: ['Clear rules', 'Budget friendly'] },
        { country: 'Russia', en: '俄罗斯', desc: 'Mature laboratory systems with genetic testing services available.', count: 'Sample data', tags: ['Clinic info', 'Credentials check'] },
        { country: 'Georgia', en: '格鲁吉亚', desc: 'Growing international patient services; verify the legal framework.', count: 'Sample data', tags: ['International patients', 'Credentials check'] },
        { country: 'Kyrgyzstan', en: '吉尔吉斯斯坦', desc: 'Verify MoH licence and third-party reproduction legal status.', count: 'Sample data', tags: ['Licence check', 'Legal notes'] },
        { country: 'Colombia', en: '哥伦比亚', desc: 'A key Latin American destination; verify registration and rules.', count: 'Sample data', tags: ['Credentials check', 'Legal notes'] },
        { country: 'Mexico', en: '墨西哥', desc: 'Close to North America; verify clinic credentials and applicable law.', count: 'Sample data', tags: ['Credentials check', 'Convenient'] },
        { country: 'Taiwan region of China', en: '中国台湾地区', desc: 'Strong healthcare resources; verify local regulations and clinic credentials.', count: 'Sample data', tags: ['Credentials check', 'Legal notes'] }
      ]
    },
    services: {
      eyebrow: 'What we do',
      title: 'With you from assessment to arrival',
      subtitle: 'We don’t push a single treatment. We organize comparable options around your results, budget and timeline.',
      items: [
        { icon: 'sparkles', title: 'IVF', desc: 'From stimulation to transfer, we map out every step and what to expect.', points: ['Plan comparison', 'Process guidance', 'Cost estimates'] },
        { icon: 'snow', title: 'Egg & Embryo Freezing', desc: 'Options for fertility preservation, with clear legal and procedural context.', points: ['Fertility assessment', 'Clinic comparison', 'Storage planning'] },
        { icon: 'dna', title: 'Genetic Testing (PGT)', desc: 'Understand who PGT is for, how it works and how to read the results.', points: ['Eligibility', 'Testing workflow', 'Report guidance'] },
        { icon: 'heart', title: 'Third-Party Reproduction', desc: 'Information and navigation within compliant legal frameworks.', points: ['Legal overview', 'Clinic information', 'Process support'] }
      ]
    },
    why: {
      eyebrow: 'Why ivfnav',
      title: 'More than a directory — we walk with you',
      items: [
        { icon: 'shield', title: 'Carefully vetted', desc: 'Every partner clinic is checked on credentials, lab standards and patient feedback.' },
        { icon: 'message', title: 'Chinese-language care', desc: 'A dedicated consultant helps with communication from consult to appointment.' },
        { icon: 'clock', title: 'Fast response', desc: 'Usually 2–4 hours on working days; instant messaging for urgent needs.' },
        { icon: 'lock', title: 'Privacy first', desc: 'Your information is used only for consultation and never sold or shared.' }
      ],
      visualTop: 'Our promise',
      visualTitle: 'Leave the complexity to us.\nLeave the peace of mind to you.',
      visualText: 'Clear answers. Compassionate guidance.'
    },
    process: {
      eyebrow: 'How it works',
      title: 'Four steps to start your plan',
      steps: [
        { n: '01', title: 'Share your needs', desc: 'Leave your contact details and a short overview — takes about one minute.' },
        { n: '02', title: 'Talk to a consultant', desc: 'We review your history, budget and timeline, and clarify the key questions.' },
        { n: '03', title: 'Compare your options', desc: 'We organize clinics and plans with clear differences, costs and risks.' },
        { n: '04', title: 'Stay supported', desc: 'Help with bookings, travel, treatment and follow-ups along the way.' }
      ]
    },
    testimonials: {
      eyebrow: 'Real voices',
      title: 'Their stories drive us forward',
      more: 'Read all stories',
      items: [
        { quote: 'The consultant laid out options across countries so clearly. We finally knew where to start.', name: 'Ms. L', detail: 'US IVF consultation · 2025' },
        { quote: 'Someone followed up on every step. Language was never an issue and we felt much more at ease.', name: 'Mr. W', detail: 'Thailand treatment support · 2025' },
        { quote: 'Our privacy was respected and every question was answered patiently. We recommended them to friends.', name: 'Ms. Z', detail: 'Egg freezing consultation · 2026' }
      ]
    },
    stories: {
      eyebrow: 'Real voices',
      title: 'Their stories drive us forward',
      subtitle: 'Every journey is different, but clear information, broken-down processes and someone by your side are the experience we want for every family.',
      note: 'The stories below are samples for demonstration. Replace them with authorized real feedback before launch.',
      introTitle: 'Why every story matters to us',
      intro: [
        'On the path to parenthood, families face more than medical questions — information gaps, language barriers and the uncertainty of waiting.',
        'We put those real needs first when designing our service: explain the options clearly, ask the right questions, and make every step traceable and answered.'
      ],
      items: [
        { name: 'Ms. L', detail: 'US IVF consultation · 2025', tag: 'Comparing options', title: 'From “where do we even start” to a clear direction', quote: 'The consultant laid out options across countries so clearly. We finally knew where to start.', body: 'At first we were faced with jargon we didn’t understand and contradictory advice. Instead of pushing a recommendation, the consultant first learned about our results, budget and timeline, then laid out the differences between countries one by one. For the first time, we felt this was something we could plan step by step.' },
        { name: 'Mr. W', detail: 'Thailand treatment support · 2025', tag: 'Full support', title: 'Language was never a barrier, and every step was followed up', quote: 'Someone followed up on every step. Language was never an issue and we felt much more at ease.', body: 'From booking and travel to appointments, someone reminded us of every next step. When plans changed at short notice, the consultant helped communicate and coordinate right away. What mattered most wasn’t any single piece of information — it was knowing there was always someone we could reach.' },
        { name: 'Ms. Z', detail: 'Egg freezing consultation · 2026', tag: 'Privacy', title: 'Heard patiently, and protected properly', quote: 'Our privacy was respected and every question was answered patiently. We recommended them to friends.', body: 'I asked very detailed questions and changed my mind several times. The consultant always responded patiently and never rushed me. My information was used only for necessary communication and never shared with third parties. That sense of respect is why I recommend ivfnav to friends facing the same questions.' }
      ],
      ctaTitle: 'Your story can start with one conversation',
      ctaText: 'Wherever you are in the process, the first consultation is free.',
      ctaPrimary: 'Book a free consultation'
    },
    faqPreview: {
      eyebrow: 'FAQ',
      title: 'Questions you may be asking',
      more: 'See all questions',
      items: [
        { q: 'Is the initial consultation free?', a: 'Yes, completely free. Your consultant offers general guidance based on your situation. Fees only apply if you choose to move forward with a service.' },
        { q: 'How soon will I hear back?', a: 'Usually within 2–4 hours on working days, or the next working morning for weekend inquiries. For urgent needs, reach us on instant messaging.' },
        { q: 'Which countries do you cover?', a: 'The United States, Thailand, Japan, Malaysia, Russia, Georgia, Kyrgyzstan, Colombia, Mexico and the Taiwan region of China. We continue to add more compliant, quality fertility centers. See the clinic directory for details.' },
        { q: 'Is my personal information safe?', a: 'Yes. We follow a strict privacy policy and never sell or disclose your information to third parties.' }
      ]
    },
    cta: {
      title: 'Ready to begin?',
      subtitle: 'Share your needs and let a consultant clarify your next step. The first conversation is free.',
      primary: 'Book a free consultation',
      secondary: 'Contact us on WhatsApp'
    },
    footer: {
      tagline: 'Clear, trusted and human guidance for fertility care abroad.',
      columns: [
        { title: 'Explore', links: [{ t: 'Clinic Directory', h: '/clinics' }, { t: 'Treatments', h: '/services' }, { t: 'About Us', h: '/about' }, { t: 'Stories', h: '/stories' }] },
        { title: 'Support', links: [{ t: 'FAQ', h: '/faq' }, { t: 'Contact', h: '/contact' }, { t: 'Privacy Policy', h: '/privacy' }] }
      ],
      contactTitle: 'Talk to a consultant',
      contactLines: ['Email: hello@ivfnav.com', 'WhatsApp / WeChat / LINE / Telegram', 'Mon–Fri 9:00–20:00 (GMT+8)'],
      copyright: '© 2026 ivfnav. All rights reserved.',
      disclaimer: 'Content on this site is for information only and is not medical advice. Please consult a qualified physician.'
    },
    clinics: {
      eyebrow: 'Institution Credential Profiles',
      title: 'Verifiable profiles of assisted-reproduction institutions',
      subtitle: 'An information compilation — not ranked, scored, or recommended. Search by country and treatment to review credentials, eligibility rules and data definitions.',
      searchPlaceholder: 'Search institution or city',
      filterCountry: 'Country / region',
      filterService: 'Treatment',
      allCountries: 'All countries',
      allServices: 'All treatments',
      resultPrefix: 'Found',
      resultSuffix: 'institutions',
      empty: 'No institutions match your filters. Try broadening your search.',
      card: { view: 'View credential profile', compare: 'Save to compare', contact: 'Ask about this institution' },
      note: 'Sample profiles illustrate the field structure only and do not represent real institutions; every factual field carries a source and verification date.'
    },
    servicesPage: {
      eyebrow: 'Treatments',
      title: 'Making complex options easy to understand',
      subtitle: 'Each treatment is explained through eligibility, process, timeline and cost, so you can talk to your doctor with confidence — we can also arrange a remote consultation with a doctor for you.',
      detailButton: 'Ask about this treatment',
      includes: 'What you get',
      faqTitle: 'Common questions about treatment options',
      items: [
        { icon: 'sparkles', title: 'IVF', desc: 'A complete view of testing, stimulation, retrieval, fertilization and transfer, with trade-offs explained.', points: ['Personalized plan comparison', 'Timeline & medication guidance', 'Cost ranges & factors', 'Risks & success rates'] },
        { icon: 'snow', title: 'Egg & Embryo Freezing', desc: 'Understand when to preserve fertility, where it is allowed, and how storage and later use work.', points: ['Fertility assessment basics', 'Regulations by destination', 'Storage process & costs', 'Future use guidance'] },
        { icon: 'dna', title: 'Genetic Testing: PGT-A / PGT-M / PGT-SR', desc: 'Who PGT is for, how biopsies work, and what the report means for your decisions. PGT-A screens for chromosome number abnormalities, PGT-M for single-gene disorders, and PGT-SR for chromosome structural rearrangements.', points: ['Eligibility explained', 'PGT-A: chromosome number', 'PGT-M: single-gene disorders', 'PGT-SR: structural rearrangements', 'Testing workflow', 'Reading your report'] },
        { icon: 'heart', title: 'Third-Party Reproduction', desc: 'Legal overview and process information within compliant frameworks, respecting every path to parenthood.', points: ['Legal overview by region', 'Compliant clinic information', 'Timeline expectations', 'Emotional & legal support'] }
      ],
      faq: [
        { q: 'How do I know which treatment fits me?', a: 'It depends on age, test results, medical history and your goals. A consultant first reviews your situation and organizes comparable options; final decisions should follow your doctor’s clinical advice.' },
        { q: 'What does treatment usually cost?', a: 'Costs vary widely by country, clinic and plan. We provide a rough range and the factors that affect it; the final quote comes from the clinic.' },
        { q: 'How long does the process take?', a: 'From the first consultation to one completed cycle usually takes weeks to months, depending on testing, treatment type and your body’s response. Your consultant will outline a timeline.' }
      ]
    },
    about: {
      eyebrow: 'About Us',
      title: 'Making every choice an informed one',
      storyTitle: 'Why we built ivfnav',
      story: [
        'Fertility information is scattered, highly technical and often mixed with claims that are hard to verify. Families frequently struggle to find clear answers exactly when they need them most.',
        'ivfnav was built to bridge that gap: verified clinic information, comparable treatment explanations and real service experience in one place — with Chinese-speaking consultants by your side throughout.',
        'We don’t make exaggerated promises or make medical decisions for you. We make information clear and questions sharp, so you and your doctor can decide together.'
      ],
      missionTitle: 'What we stand for',
      values: [
        { icon: 'check', title: 'Verifiable information', desc: 'Credentials, lab standards and patient feedback are checked from multiple angles.' },
        { icon: 'scale', title: 'Unbiased choice', desc: 'We show differences between countries and plans instead of pushing one option.' },
        { icon: 'heart', title: 'Human communication', desc: 'We respect your pace and privacy, and answer every question patiently.' }
      ],
      teamTitle: 'Our consultants (sample)',
      teamSubtitle: 'Placeholder profiles for demonstration. Credentials and service hours can be replaced with real team details.',
      team: [
        { name: 'Ms. Chen', role: 'Senior Fertility Consultant', credential: 'XX Medical School graduate · XX years as a reproductive medicine physician', desc: '8 years of experience, specializing in US and Thailand treatment planning.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' },
        { name: 'Ms. Lin', role: 'Chinese-language Coordinator', credential: 'XX Medical School graduate · XX years as a reproductive medicine physician', desc: 'Supports communication and bookings, familiar with Japan and Malaysia.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' },
        { name: 'Mr. Li', role: 'Treatment Assessment Consultant', credential: 'XX Medical School graduate · XX years as a reproductive medicine physician', desc: 'Focuses on result interpretation and treatment path comparison.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' }
      ],
      consultService: {
        title: 'Consultant service hours & contact',
        workday: 'Mon–Fri 9:00–20:00 (GMT+8)',
        holiday: 'Holidays 10:00–18:00 (GMT+8)',
        response: 'Inquiries sent on working days are usually replied to within 2–4 hours; weekend inquiries are answered the next working morning.',
        urgent: 'For urgent needs, contact us directly via WhatsApp or WeChat.',
        channels: 'Email hello@ivfnav.com · WhatsApp / WeChat / LINE / Telegram',
        note: 'The consultant identities, credentials and service hours above are samples. Replace them with real, verifiable information before launch.'
      },
      numberTitle: 'By the numbers',
      numbers: [
        { value: '120+', label: 'Partner clinics' },
        { value: '10', label: 'Countries' },
        { value: '3,000+', label: 'Families supported' },
        { value: '4.9', label: 'Average rating' }
      ]
    },
    contact: {
      eyebrow: 'Contact Us',
      title: 'Begin your journey to parenthood',
      subtitle: 'Share a few details and a senior consultant will reach out within 24 hours via your preferred channel with a free initial assessment.',
      benefits: [
        { icon: 'gift', title: 'Free 1-on-1 consultation', desc: 'The first conversation is free, with no hidden fees.' },
        { icon: 'clock', title: '24-hour response', desc: 'A consultant reaches out proactively — no long waits.' },
        { icon: 'globe', title: 'Global network', desc: 'Quality fertility centers across the US, Thailand, Japan, Malaysia and more.' },
        { icon: 'message', title: 'Chinese-language support', desc: 'A dedicated consultant assists from consultation through treatment.' }
      ],
      directTitle: 'Contact us directly',
      directSubtitle: 'Choose whatever works best for you — we’ll reply as soon as we can.',
      channels: [
        { icon: 'mail', name: 'Email', value: 'hello@ivfnav.com', href: 'mailto:hello@ivfnav.com', action: 'Send email' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: 'Start chat' },
        { icon: 'message', name: 'WeChat', value: 'ivfnav_official', href: '#', action: 'Copy ID', copy: 'ivfnav_official' },
        { icon: 'send', name: 'Telegram', value: '@ivfnav', href: 'https://t.me/ivfnav', action: 'Open chat' },
        { icon: 'message', name: 'LINE', value: '@ivfnav', href: 'https://line.me/ti/p/~ivfnav', action: 'Add friend' }
      ],
      formTitle: 'Book a free consultation',
      formSubtitle: 'Fields marked * are required. Your details are only visible to your consultant.',
      form: {
        name: 'Name *', namePh: 'How should we call you?',
        email: 'Email', emailPh: 'name@example.com',
        phone: 'Phone / messaging account *', phonePh: 'Phone number or WeChat / WhatsApp ID',
        channel: 'Preferred contact channel',
        channelOptions: ['WhatsApp', 'WeChat', 'LINE', 'Telegram', 'Email', 'Phone call'],
        interest: 'What are you interested in? (multiple)',
        interests: ['IVF', 'Egg / embryo freezing', 'Genetic testing', 'Third-party reproduction', 'Book a remote doctor consultation', 'Other'],
        message: 'Anything else? (optional)', messagePh: 'Briefly describe your situation or questions…',
        agree: 'I agree to the privacy policy and authorize a consultant to contact me via the channel above.',
        submit: 'Get my free consultation',
        submitting: 'Submitting…'
      },
      successTitle: 'Request received',
      successText: 'A consultant will contact you via your preferred channel within 24 hours.',
      successAgain: 'Submit another request',
      errorText: 'Please enter your name and at least one contact method.'
    },
    faqPage: {
      eyebrow: 'FAQ',
      title: 'Questions, Answered',
      subtitle: 'Can’t find what you’re looking for? Our consultants are happy to help.',
      cta: 'Ask a consultant',
      groups: [
        { title: 'Consultation & process', items: [
          { q: 'Is the initial consultation free?', a: 'Yes, completely free. Your consultant offers general guidance based on your situation and helps you understand suitable plans and countries. Fees only apply if you choose to move forward.' },
          { q: 'How soon will someone reply?', a: 'Usually within 2–4 hours on working days; next working morning for weekend inquiries. For urgent needs, contact us directly on WhatsApp.' },
          { q: 'What should I prepare for the first call?', a: 'Previous test results, treatment history and your key questions are helpful. If you don’t have documents yet, that’s fine — your consultant will tell you what to gather next.' },
          { q: 'Will I be recommended a clinic right away?', a: 'No. We first learn about your situation, then put together comparable options with clear differences, costs and timelines. Final decisions follow your doctor’s advice.' }
        ]},
        { title: 'Treatments & costs', items: [
          { q: 'Which countries do you cover?', a: 'The United States, Thailand, Japan, Malaysia, Russia, Georgia, Kyrgyzstan, Colombia, Mexico and the Taiwan region of China. We continue to add more compliant, quality fertility centers. See the clinic directory for details.' },
          { q: 'What does treatment cost?', a: 'It varies widely by country, clinic and plan. Consultants provide rough ranges and influencing factors; the final quote is confirmed by the clinic.' },
          { q: 'How should I read success rates?', a: 'Outcomes depend on age, diagnosis and protocol, and clinics may count them differently. We help you understand what the numbers mean beyond the headline figure.' },
          { q: 'Are payment plans available?', a: 'Some regions and clinics offer installments or third-party financing. Your consultant can explain available options and eligibility.' }
        ]},
        { title: 'Privacy & safety', items: [
          { q: 'Is my personal information safe?', a: 'Yes. We follow a strict privacy policy and use your details only for consultation. We never sell or disclose them to third parties.' },
          { q: 'Can I ask anonymously?', a: 'You can start with a general chat on instant messaging. A callback or formal assessment will require basic contact details.' }
        ]}
      ]
    },
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      updated: 'Last updated: December 11, 2026',
      intro: 'This policy explains how ivfnav (“we”) collect, use and protect your personal information. By using this site you understand and agree to this policy.',
      sections: [
        { title: '1. Information we collect', body: 'When you submit a consultation form or contact us via messaging, we may collect your name, email, phone number, messaging account, selected topics and any details you choose to share. We may also collect basic usage statistics to improve the site.' },
        { title: '2. How we use it', body: 'Your information is used only to respond to inquiries, provide clinic and treatment information, arrange consultant calls and improve our services. We do not use it for unrelated purposes.' },
        { title: '3. Sharing', body: 'We do not sell, rent or disclose your information. To deliver a service you request, we may share necessary details with the relevant clinic or consultant with your authorization, under equivalent confidentiality obligations.' },
        { title: '4. Data protection', body: 'We apply reasonable technical and organizational measures to protect your information against unauthorized access, disclosure or loss. However, no online environment can guarantee absolute security.' },
        { title: '5. Your rights', body: 'You may request access, correction or deletion of your personal information, or withdraw consent at any time. Write to hello@ivfnav.com and we will respond within a reasonable period.' },
        { title: '6. Third-party links', body: 'This site may link to third-party websites or services. We are not responsible for their privacy practices and encourage you to review their policies.' },
        { title: '7. Disclaimer', body: 'Content on this site is for informational purposes only and is not medical diagnosis or treatment advice. Always consult a qualified physician.' },
        { title: '8. Updates', body: 'We may update this policy from time to time. The revised version will be posted here with an updated date.' }
      ],
      contactTitle: 'Contact us',
      contactText: 'Questions about this policy? Email hello@ivfnav.com.'
    },
    formExtra: {
      copied: 'Copied to clipboard',
      selectAtLeastOne: 'Please select at least one topic.',
      demoNote: 'Demo form: submission shows a success message but does not send data. Connect an email service or form provider to go live.'
    },
    notFound: { title: 'Page not found', text: 'The page you were looking for doesn’t exist or has moved.', button: 'Back to home' }
  },

  es: {
    meta: {
      title: 'ivfnav | Directorio de clínicas de FIV y consulta gratuita',
      description: 'ivfnav te conecta con clínicas de fertilidad verificadas en todo el mundo, comparaciones claras de tratamientos y consultas gratuitas uno a uno en español.'
    },
    topbar: {
      note: 'Primera consulta gratuita · Un asesor responde en 24 horas',
      cta: 'Empezar'
    },
    nav: {
      home: 'Inicio',
      clinics: 'Directorio de clínicas',
      services: 'Tratamientos',
      about: 'Sobre nosotros',
      stories: 'Historias',
      faq: 'Preguntas frecuentes',
      contact: 'Contacto',
      cta: 'Obtén un plan gratis',
      menu: 'Abrir menú'
    },
    common: {
      learnMore: 'Saber más',
      viewClinics: 'Ver clínicas',
      book: 'Reservar una consulta',
      allServices: 'Todos los tratamientos',
      readMore: 'Leer más',
      backHome: 'Volver al inicio',
      from: 'desde',
      verified: 'Verificado',
      popular: 'Popular'
    },
    hero: {
      eyebrow: 'FIV en el extranjero · Todo en un solo lugar',
      titleTop: 'Tu camino hacia la maternidad,',
      titleBottom: 'empieza por elegir la clínica adecuada',
      subtitle: 'Te ponemos en contacto con centros de fertilidad cuidadosamente seleccionados, comparaciones claras de tratamientos y asesoramiento dedicado en español en cada paso.',
      primary: 'Recibe tu plan gratis',
      secondary: 'Explorar clínicas',
      trust: ['Atención en español', 'Privacidad estricta', 'Respuesta en 24 horas'],
      cardTop: 'Un equipo en el que puedes confiar',
      cardTitle: 'Cada historia feliz comienza\ncon una conversación sincera',
      cardText: 'Desde tu primera evaluación hasta tu llegada al extranjero, caminamos contigo.',
      cardBadge: 'Asesor dedicado 1 a 1'
    },
    stats: [
      { value: '120+', label: 'Clínicas asociadas' },
      { value: '10', label: 'Países y regiones' },
      { value: '24h', label: 'Respuesta del asesor' },
      { value: '4.9', label: 'Valoración / 5' }
    ],
    destinations: {
      eyebrow: 'Destinos populares',
      title: 'Conectado con la mejor atención reproductiva del mundo',
      subtitle: 'Cada país difiere en normativa, experiencia y coste. Te ayudamos a encontrar el mejor lugar para empezar.',
      items: [
        { country: 'Estados Unidos', en: '美国', desc: 'Tecnología líder con laboratorios y cribado genético consolidados.', count: '42 clínicas asociadas', tags: ['Tecnología avanzada', 'Cribado PGT'] },
        { country: 'Tailandia', en: '泰国', desc: 'Buena relación calidad-precio, procesos consolidados y atención en español.', count: '28 clínicas asociadas', tags: ['Buena relación', 'Atención en español'] },
        { country: 'Japón', en: '日本', desc: 'Atención precisa y procesos rigurosos para una experiencia cómoda.', count: '19 clínicas asociadas', tags: ['Atención precisa', 'Cercanía'] },
        { country: 'Malasia', en: '马来西亚', desc: 'Marco normativo claro y costes más accesibles.', count: '15 clínicas asociadas', tags: ['Normas claras', 'Presupuesto'] },
        { country: 'Rusia', en: '俄罗斯', desc: 'Sistemas de laboratorio consolidados con servicios de pruebas genéticas.', count: 'Datos de ejemplo', tags: ['Info. de clínicas', 'Verificación'] },
        { country: 'Georgia', en: '格鲁吉亚', desc: 'Servicios para pacientes internacionales en crecimiento; verifica el marco legal.', count: 'Datos de ejemplo', tags: ['Pacientes internacionales', 'Verificación'] },
        { country: 'Kirguistán', en: '吉尔吉斯斯坦', desc: 'Verifica la licencia del Ministerio de Salud y el estatus legal de la reproducción de terceros.', count: 'Datos de ejemplo', tags: ['Verificación de licencia', 'Notas legales'] },
        { country: 'Colombia', en: '哥伦比亚', desc: 'Destino clave en Latinoamérica; verifica el registro de la clínica y la normativa.', count: 'Datos de ejemplo', tags: ['Verificación', 'Notas legales'] },
        { country: 'México', en: '墨西哥', desc: 'Cerca de Norteamérica; verifica las credenciales y la legislación aplicable.', count: 'Datos de ejemplo', tags: ['Verificación', 'Practicidad'] },
        { country: 'Región de Taiwán de China', en: '中国台湾地区', desc: 'Recursos sanitarios sólidos; verifica la normativa local y las credenciales de la clínica.', count: 'Datos de ejemplo', tags: ['Verificación', 'Notas legales'] }
      ]
    },
    services: {
      eyebrow: 'Qué hacemos',
      title: 'Contigo desde la evaluación hasta la llegada',
      subtitle: 'No impulsamos un solo tratamiento. Organizamos opciones comparables según tus resultados, presupuesto y timing.',
      items: [
        { icon: 'sparkles', title: 'FIV (fertilización in vitro)', desc: 'Desde la estimulación hasta la transferencia, detallamos cada paso y qué esperar.', points: ['Comparación de planes', 'Guía del proceso', 'Estimación de costes'] },
        { icon: 'snow', title: 'Crioconservación de óvulos y embriones', desc: 'Opciones para preservar la fertilidad, con contexto legal y de procedimiento claro.', points: ['Evaluación de fertilidad', 'Comparación de clínicas', 'Plan de conservación'] },
        { icon: 'dna', title: 'Pruebas genéticas (PGT)', desc: 'Entiende para quién es el PGT, cómo funciona y cómo interpretar los resultados.', points: ['Elegibilidad', 'Proceso de prueba', 'Interpretación del informe'] },
        { icon: 'heart', title: 'Reproducción de terceros', desc: 'Información y orientación dentro de marcos legales cumplidos.', points: ['Resumen legal', 'Info. de clínicas', 'Apoyo en el proceso'] }
      ]
    },
    why: {
      eyebrow: 'Por qué ivfnav',
      title: 'Más que un directorio: caminamos contigo',
      items: [
        { icon: 'shield', title: 'Selección rigurosa', desc: 'Cada clínica asociada se verifica por credenciales, estándares de laboratorio y opiniones de pacientes.' },
        { icon: 'message', title: 'Atención en español', desc: 'Un asesor dedicado te ayuda con la comunicación desde la consulta hasta la cita.' },
        { icon: 'clock', title: 'Respuesta rápida', desc: 'Normalmente 2–4 h en días laborables; mensajería instantánea para urgencias.' },
        { icon: 'lock', title: 'Privacidad primero', desc: 'Tu información solo se usa para la consulta y nunca se vende ni se comparte.' }
      ],
      visualTop: 'Nuestra promesa',
      visualTitle: 'Déjanos lo complicado.\nDéjate la tranquilidad a ti.',
      visualText: 'Respuestas claras. Orientación cercana.'
    },
    process: {
      eyebrow: 'Cómo funciona',
      title: 'Cuatro pasos para iniciar tu plan',
      steps: [
        { n: '01', title: 'Cuéntanos qué necesitas', desc: 'Deja tus datos y un breve resumen: solo toma unos minutos.' },
        { n: '02', title: 'Habla con un asesor', desc: 'Revisamos tu historia, presupuesto y timing, y aclaramos las preguntas clave.' },
        { n: '03', title: 'Compara tus opciones', desc: 'Organizamos clínicas y planes con diferencias, costes y riesgos claros.' },
        { n: '04', title: 'Sigue acompañado', desc: 'Ayuda con reservas, viaje, tratamiento y seguimiento durante todo el proceso.' }
      ]
    },
    testimonials: {
      eyebrow: 'Voces reales',
      title: 'Sus historias nos impulsan',
      more: 'Leer todas las historias',
      items: [
        { quote: 'El asesor presentó las opciones de varios países con mucha claridad. Por fin supimos por dónde empezar.', name: 'Sra. L', detail: 'Consulta de FIV en EE. UU. · 2025' },
        { quote: 'Alguien hizo seguimiento de cada paso. El idioma nunca fue un problema y nos sentimos mucho más tranquilos.', name: 'Sr. W', detail: 'Acompañamiento en Tailandia · 2025' },
        { quote: 'Respetaron nuestra privacidad y respondieron cada pregunta con paciencia. Lo recomendamos a amigos.', name: 'Sra. Z', detail: 'Consulta de crioconservación · 2026' }
      ]
    },
    stories: {
      eyebrow: 'Voces reales',
      title: 'Sus historias nos impulsan',
      subtitle: 'Cada camino es distinto, pero la información clara, los procesos explicados paso a paso y alguien que te acompañe son la experiencia que queremos ofrecer a cada familia.',
      note: 'Las historias siguientes son ejemplos de demostración. Sustitúyelas por testimonios reales autorizados antes del lanzamiento.',
      introTitle: 'Por qué nos importa cada historia',
      intro: [
        'En el camino hacia la maternidad, las familias se enfrentan no solo a cuestiones médicas, sino también a la falta de información, las barreras lingüísticas y la incertidumbre de la espera.',
        'Ponemos esas necesidades reales en el centro de nuestro servicio: explicar las opciones con claridad, hacer las preguntas adecuadas y que cada paso sea comprensible y tenga respuesta.'
      ],
      items: [
        { name: 'Sra. L', detail: 'Consulta de FIV en EE. UU. · 2025', tag: 'Comparar opciones', title: 'De “no sabemos por dónde empezar” a tener una dirección clara', quote: 'El asesor presentó las opciones de varios países con mucha claridad. Por fin supimos por dónde empezar.', body: 'Al principio nos enfrentamos a términos que no entendíamos y a consejos contradictorios. En lugar de recomendarnos algo de inmediato, el asesor primero conoció nuestros resultados, presupuesto y plazos, y luego explicó las diferencias entre países punto por punto. Después de esa conversación, por primera vez sentimos que podíamos planificarlo paso a paso.' },
        { name: 'Sr. W', detail: 'Acompañamiento en Tailandia · 2025', tag: 'Acompañamiento total', title: 'El idioma dejó de ser un problema y cada paso tuvo seguimiento', quote: 'Alguien hizo seguimiento de cada paso. El idioma nunca fue un problema y nos sentimos mucho más tranquilos.', body: 'Desde la reserva y el viaje hasta las citas, alguien nos recordaba cada paso siguiente. Cuando surgieron cambios de última hora, el asesor nos ayudó a comunicarnos y coordinar de inmediato. Lo más valioso no fue un dato concreto, sino la certeza de tener siempre a alguien a quien acudir.' },
        { name: 'Sra. Z', detail: 'Consulta de crioconservación · 2026', tag: 'Privacidad', title: 'Escuchada con paciencia y protegida como corresponde', quote: 'Respetaron nuestra privacidad y respondieron cada pregunta con paciencia. Lo recomendamos a amigos.', body: 'Hice preguntas muy detalladas y cambié de opinión varias veces. El asesor siempre respondió con paciencia y nunca me apresuró. Mi información se usó solo para la comunicación necesaria y nunca se compartió con terceros. Ese respeto es la razón por la que recomiendo ivfnav a amigos con las mismas dudas.' }
      ],
      ctaTitle: 'Tu historia puede empezar con una conversación',
      ctaText: 'Estés en la fase que estés, la primera consulta es gratuita.',
      ctaPrimary: 'Reservar una consulta gratis'
    },
    faqPreview: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Preguntas que quizá te hagas',
      more: 'Ver todas las preguntas',
      items: [
        { q: '¿La primera consulta es gratuita?', a: 'Sí, completamente gratuita. Tu asesor ofrece orientación general según tu situación. Solo hay costes si decides continuar con un servicio.' },
        { q: '¿Cuánto tardaré en recibir respuesta?', a: 'Normalmente entre 2 y 4 h en días laborables, o la mañana del siguiente día hábil si escribes el fin de semana. Para urgencias, usa la mensajería instantánea.' },
        { q: '¿Qué países cubrís?', a: 'Estados Unidos, Tailandia, Japón, Malasia, Rusia, Georgia, Kirguistán, Colombia, México y la región de Taiwán de China. Seguimos añadiendo centros de fertilidad cumplidores y de calidad. Consulta el directorio de clínicas.' },
        { q: '¿Están seguros mis datos personales?', a: 'Sí. Seguimos una política de privacidad estricta y nunca vendemos ni divulgamos tu información a terceros.' }
      ]
    },
    cta: {
      title: '¿Listo para empezar?',
      subtitle: 'Comparte tus necesidades y deja que un asesor aclare tu siguiente paso. La primera conversación es gratuita.',
      primary: 'Reservar una consulta gratis',
      secondary: 'Escríbenos por WhatsApp'
    },
    footer: {
      tagline: 'Orientación clara, fiable y humana para la fertilidad en el extranjero.',
      columns: [
        { title: 'Explorar', links: [{ t: 'Directorio de clínicas', h: '/clinics' }, { t: 'Tratamientos', h: '/services' }, { t: 'Sobre nosotros', h: '/about' }, { t: 'Historias', h: '/stories' }] },
        { title: 'Ayuda', links: [{ t: 'Preguntas frecuentes', h: '/faq' }, { t: 'Contacto', h: '/contact' }, { t: 'Política de privacidad', h: '/privacy' }] }
      ],
      contactTitle: 'Habla con un asesor',
      contactLines: ['Correo: hello@ivfnav.com', 'WhatsApp / WeChat / LINE / Telegram', 'Lun–Vie 9:00–20:00 (GMT+8)'],
      copyright: '© 2026 ivfnav. Todos los derechos reservados.',
      disclaimer: 'El contenido de este sitio es informativo y no constituye asesoramiento médico. Consulta a un médico cualificado.'
    },
    clinics: {
      eyebrow: 'Perfiles de credenciales',
      title: 'Perfiles verificables de instituciones de reproducción asistida',
      subtitle: 'Una recopilación de información: sin clasificación, puntuación ni recomendación. Busca por país y tratamiento para revisar credenciales, normas de acceso y definiciones de datos.',
      searchPlaceholder: 'Buscar institución o ciudad',
      filterCountry: 'País / región',
      filterService: 'Tratamiento',
      allCountries: 'Todos los países',
      allServices: 'Todos los tratamientos',
      resultPrefix: 'Se encontraron',
      resultSuffix: 'instituciones',
      empty: 'Ninguna institución coincide con los filtros. Prueba a ampliar la búsqueda.',
      card: { view: 'Ver perfil de credenciales', compare: 'Guardar para comparar', contact: 'Consultar sobre esta institución' },
      note: 'Los perfiles de ejemplo solo ilustran la estructura de campos y no representan instituciones reales; cada dato factual lleva una fuente y una fecha de verificación.'
    },
    servicesPage: {
      eyebrow: 'Tratamientos',
      title: 'Opciones complejas, explicadas con claridad',
      subtitle: 'Cada tratamiento se explica según elegibilidad, proceso, duración y coste, para que hables con tu médico con confianza. También podemos concertar una consulta remota con un médico para ti.',
      detailButton: 'Consultar sobre este tratamiento',
      includes: 'Qué obtienes',
      faqTitle: 'Dudas frecuentes sobre los tratamientos',
      items: [
        { icon: 'sparkles', title: 'FIV (fertilización in vitro)', desc: 'Una visión completa de pruebas, estimulación, extracción, fecundación y transferencia, con sus ventajas y desventajas.', points: ['Comparación de planes personalizados', 'Calendario y medicación', 'Rangos de coste y factores', 'Riesgos y tasas de éxito'] },
        { icon: 'snow', title: 'Crioconservación de óvulos y embriones', desc: 'Cuándo preservar la fertilidad, dónde está permitido y cómo funcionan la conservación y el uso posterior.', points: ['Conceptos de evaluación', 'Normativa por destino', 'Proceso y costes', 'Uso futuro'] },
        { icon: 'dna', title: 'Pruebas genéticas: PGT-A / PGT-M / PGT-SR', desc: 'Para quién es el PGT, cómo se toman las muestras y qué significa el informe para tus decisiones. PGT-A detecta anomalías en el número de cromosomas, PGT-M enfermedades monogénicas y PGT-SR reordenamientos estructurales.', points: ['Elegibilidad', 'PGT-A: número cromosómico', 'PGT-M: enfermedades monogénicas', 'PGT-SR: reordenamientos', 'Proceso de prueba', 'Interpretación del informe'] },
        { icon: 'heart', title: 'Reproducción de terceros', desc: 'Resumen legal e información del proceso dentro de marcos cumplidos, respetando cada camino hacia la maternidad.', points: ['Resumen legal por región', 'Información de clínicas cumplidoras', 'Plazos previstos', 'Apoyo emocional y legal'] }
      ],
      faq: [
        { q: '¿Cómo sé qué tratamiento me conviene?', a: 'Depende de la edad, los resultados, los antecedentes y tus objetivos. Un asesor revisa tu situación y organiza opciones comparables; la decisión final debe seguir el consejo clínico de tu médico.' },
        { q: '¿Cuánto suele costar el tratamiento?', a: 'Los costes varían mucho según país, clínica y plan. Ofrecemos un rango orientativo y los factores que lo afectan; el presupuesto final lo da la clínica.' },
        { q: '¿Cuánto dura el proceso?', a: 'Desde la primera consulta hasta completar un ciclo suelen pasar semanas o meses, según las pruebas, el tipo de tratamiento y tu respuesta. Tu asesor te dará un calendario aproximado.' }
      ]
    },
    about: {
      eyebrow: 'Sobre nosotros',
      title: 'Que cada decisión esté bien informada',
      storyTitle: 'Por qué creamos ivfnav',
      story: [
        'La información sobre fertilidad está dispersa, es muy técnica y a menudo se mezcla con afirmaciones difíciles de verificar. Las familias suelen tener más dificultades para encontrar respuestas claras justo cuando más las necesitan.',
        'ivfnav nació para cerrar esa brecha: información verificada de clínicas, explicaciones comparables de tratamientos y experiencias reales de servicio en un mismo lugar, con asesores en español a tu lado durante todo el proceso.',
        'No hacemos promesas exageradas ni tomamos decisiones médicas por ti. Hacemos que la información sea clara y las preguntas precisas, para que tú y tu médico decidáis juntos.'
      ],
      missionTitle: 'Nuestros principios',
      values: [
        { icon: 'check', title: 'Información verificable', desc: 'Credenciales, estándares de laboratorio y opiniones se comprueban desde varios ángulos.' },
        { icon: 'scale', title: 'Elección imparcial', desc: 'Mostramos diferencias entre países y planes en lugar de impulsar una sola opción.' },
        { icon: 'heart', title: 'Comunicación cercana', desc: 'Respetamos tu ritmo y tu privacidad, y respondemos cada pregunta con paciencia.' }
      ],
      teamTitle: 'Nuestros asesores (ejemplo)',
      teamSubtitle: 'Perfiles de ejemplo para demostración. Las credenciales y el horario se pueden sustituir por datos reales.',
      team: [
        { name: 'Sra. Chen', role: 'Asesora senior de fertilidad', credential: 'Graduada por la XX Facultad de Medicina · XX años como médica de reproducción', desc: '8 años de experiencia en planificación de tratamientos en EE. UU. y Tailandia.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' },
        { name: 'Sra. Lin', role: 'Coordinadora de atención en español', credential: 'Graduada por la XX Facultad de Medicina · XX años como médica de reproducción', desc: 'Apoya la comunicación y las reservas; conoce los procesos en Japón y Malasia.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' },
        { name: 'Sr. Li', role: 'Asesor de evaluación de tratamientos', credential: 'Graduado por la XX Facultad de Medicina · XX años como médico de reproducción', desc: 'Se centra en interpretar resultados y comparar vías de tratamiento.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' }
      ],
      consultService: {
        title: 'Horario y contacto de los asesores',
        workday: 'Lun–Vie 9:00–20:00 (GMT+8)',
        holiday: 'Festivos 10:00–18:00 (GMT+8)',
        response: 'Las consultas enviadas en días laborables suelen responderse en 2–4 h; las del fin de semana se responden la mañana del siguiente día hábil.',
        urgent: 'Para necesidades urgentes, contáctanos directamente por WhatsApp o WeChat.',
        channels: 'Correo hello@ivfnav.com · WhatsApp / WeChat / LINE / Telegram',
        note: 'La identidad, credenciales y horario de los asesores son ejemplos. Sustitúyelos por información real y verificable antes del lanzamiento.'
      },
      numberTitle: 'En cifras',
      numbers: [
        { value: '120+', label: 'Clínicas asociadas' },
        { value: '10', label: 'Países' },
        { value: '3.000+', label: 'Familias atendidas' },
        { value: '4.9', label: 'Valoración media' }
      ]
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Comienza tu camino hacia la maternidad',
      subtitle: 'Comparte algunos datos y un asesor senior te contactará en 24 horas por el canal que prefieras con una primera evaluación gratuita.',
      benefits: [
        { icon: 'gift', title: 'Consulta gratuita 1 a 1', desc: 'La primera conversación es gratuita, sin costes ocultos.' },
        { icon: 'clock', title: 'Respuesta en 24 horas', desc: 'Un asesor te contacta de forma proactiva: sin esperas largas.' },
        { icon: 'globe', title: 'Red global', desc: 'Centros de fertilidad de calidad en EE. UU., Tailandia, Japón, Malasia y más.' },
        { icon: 'message', title: 'Atención en español', desc: 'Un asesor dedicado te acompaña desde la consulta hasta el tratamiento.' }
      ],
      directTitle: 'Contáctanos directamente',
      directSubtitle: 'Elige lo que te resulte más cómodo: te responderemos lo antes posible.',
      channels: [
        { icon: 'mail', name: 'Correo', value: 'hello@ivfnav.com', href: 'mailto:hello@ivfnav.com', action: 'Enviar correo' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: 'Iniciar chat' },
        { icon: 'message', name: 'WeChat', value: 'ivfnav_official', href: '#', action: 'Copiar ID', copy: 'ivfnav_official' },
        { icon: 'send', name: 'Telegram', value: '@ivfnav', href: 'https://t.me/ivfnav', action: 'Abrir chat' },
        { icon: 'message', name: 'LINE', value: '@ivfnav', href: 'https://line.me/ti/p/~ivfnav', action: 'Añadir amigo' }
      ],
      formTitle: 'Reservar una consulta gratuita',
      formSubtitle: 'Los campos con * son obligatorios. Tus datos solo los ve tu asesor.',
      form: {
        name: 'Nombre *', namePh: '¿Cómo te llamamos?',
        email: 'Correo', emailPh: 'nombre@ejemplo.com',
        phone: 'Teléfono / cuenta de mensajería *', phonePh: 'Número o ID de WeChat / WhatsApp',
        channel: 'Canal de contacto preferido',
        channelOptions: ['WhatsApp', 'WeChat', 'LINE', 'Telegram', 'Correo', 'Llamada'],
        interest: '¿Qué te interesa? (varios)',
        interests: ['FIV', 'Crioconservación de óvulos / embriones', 'Pruebas genéticas', 'Reproducción de terceros', 'Reservar consulta remota con un médico', 'Otro'],
        message: '¿Algo más? (opcional)', messagePh: 'Describe brevemente tu situación o tus preguntas…',
        agree: 'Acepto la política de privacidad y autorizo a un asesor a contactarme por el canal indicado.',
        submit: 'Obtener mi consulta gratuita',
        submitting: 'Enviando…'
      },
      successTitle: 'Solicitud recibida',
      successText: 'Un asesor te contactará por tu canal preferido en un plazo de 24 horas.',
      successAgain: 'Enviar otra solicitud',
      errorText: 'Introduce tu nombre y al menos un método de contacto.'
    },
    faqPage: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Preguntas respondidas',
      subtitle: '¿No encuentras lo que buscas? Nuestros asesores estarán encantados de ayudarte.',
      cta: 'Preguntar a un asesor',
      groups: [
        { title: 'Consulta y proceso', items: [
          { q: '¿La primera consulta es gratuita?', a: 'Sí, completamente gratuita. Tu asesor ofrece orientación general según tu situación y te ayuda a entender los planes y países adecuados. Solo hay costes si decides continuar.' },
          { q: '¿Cuánto tarda en responder alguien?', a: 'Normalmente entre 2 y 4 h en días laborables; la mañana del siguiente día hábil si es fin de semana. Para urgencias, contáctanos directamente por WhatsApp.' },
          { q: '¿Qué debo preparar para la primera llamada?', a: 'Ayuda tener informes anteriores, antecedentes de tratamiento y tus preguntas principales. Si aún no tienes documentos, no pasa nada: tu asesor te dirá qué reunir.' },
          { q: '¿Me recomendarán una clínica de inmediato?', a: 'No. Primero conocemos tu situación y luego preparamos opciones comparables con diferencias, costes y plazos claros. La decisión final sigue el consejo de tu médico.' }
        ]},
        { title: 'Tratamientos y costes', items: [
          { q: '¿Qué países cubrís?', a: 'Estados Unidos, Tailandia, Japón, Malasia, Rusia, Georgia, Kirguistán, Colombia, México y la región de Taiwán de China. Seguimos añadiendo centros de fertilidad cumplidores y de calidad. Consulta el directorio de clínicas.' },
          { q: '¿Cuánto cuesta el tratamiento?', a: 'Varía mucho según país, clínica y plan. Los asesores dan rangos orientativos y factores; el presupuesto final lo confirma la clínica.' },
          { q: '¿Cómo interpretar las tasas de éxito?', a: 'Los resultados dependen de la edad, el diagnóstico y el protocolo, y las clínicas pueden contarlos de forma distinta. Te ayudamos a entender qué significan las cifras más allá del titular.' },
          { q: '¿Hay planes de pago?', a: 'Algunas regiones y clínicas ofrecen cuotas o financiación de terceros. Tu asesor puede explicarte las opciones y los requisitos.' }
        ]},
        { title: 'Privacidad y seguridad', items: [
          { q: '¿Están seguros mis datos personales?', a: 'Sí. Seguimos una política de privacidad estricta y usamos tus datos solo para la consulta. Nunca los vendemos ni los divulgamos a terceros.' },
          { q: '¿Puedo consultar de forma anónima?', a: 'Puedes empezar con una conversación general por mensajería. Una devolución de llamada o una evaluación formal requieren datos de contacto básicos.' }
        ]}
      ]
    },
    privacy: {
      eyebrow: 'Legal',
      title: 'Política de privacidad',
      updated: 'Última actualización: 11 de diciembre de 2026',
      intro: 'Esta política explica cómo ivfnav («nosotros») recopila, usa y protege tu información personal. Al usar este sitio entiendes y aceptas esta política.',
      sections: [
        { title: '1. Información que recopilamos', body: 'Cuando envías un formulario de consulta o nos contactas por mensajería, podemos recopilar tu nombre, correo, teléfono, cuenta de mensajería, temas elegidos y cualquier detalle que decidas compartir. También podemos recopilar estadísticas básicas de uso para mejorar el sitio.' },
        { title: '2. Cómo la usamos', body: 'Tu información se usa solo para responder consultas, ofrecer información de clínicas y tratamientos, organizar llamadas con asesores y mejorar nuestros servicios. No la usamos para fines ajenos a la consulta.' },
        { title: '3. Compartir información', body: 'No vendemos, alquilamos ni divulgamos tu información. Para prestar el servicio que solicitas, podemos compartir los datos necesarios con la clínica o el asesor correspondiente con tu autorización, bajo obligaciones de confidencialidad equivalentes.' },
        { title: '4. Protección de datos', body: 'Aplicamos medidas técnicas y organizativas razonables para proteger tu información frente a accesos, divulgaciones o pérdidas no autorizados. Sin embargo, ningún entorno online puede garantizar seguridad absoluta.' },
        { title: '5. Tus derechos', body: 'Puedes solicitar el acceso, la corrección o la eliminación de tu información personal, o retirar tu consentimiento en cualquier momento. Escribe a hello@ivfnav.com y responderemos en un plazo razonable.' },
        { title: '6. Enlaces de terceros', body: 'Este sitio puede enlazar a sitios o servicios de terceros. No nos hacemos responsables de sus prácticas de privacidad y te recomendamos revisar sus políticas.' },
        { title: '7. Aviso legal', body: 'El contenido de este sitio es solo informativo y no constituye diagnóstico ni consejo médico. Consulta siempre a un médico cualificado.' },
        { title: '8. Actualizaciones', body: 'Podemos actualizar esta política de vez en cuando. La versión revisada se publicará aquí con una fecha actualizada.' }
      ],
      contactTitle: 'Contáctanos',
      contactText: '¿Dudas sobre esta política? Escribe a hello@ivfnav.com.'
    },
    formExtra: {
      copied: 'Copiado al portapapeles',
      selectAtLeastOne: 'Selecciona al menos un tema.',
      demoNote: 'Formulario de demostración: al enviar se muestra un mensaje de éxito pero no se envían datos. Conecta un servicio de correo o formularios para activarlo.'
    },
    notFound: { title: 'Página no encontrada', text: 'La página que buscabas no existe o se ha movido.', button: 'Volver al inicio' }
  }
};

/* 诊所示例数据（中英文各一份） */
const CLINICS = {
  zh: [
    { name: '加州生育医学中心（示例）', city: '洛杉矶', country: '美国', flag: 'us', rating: '4.9', reviews: '128', success: '62%', services: ['试管婴儿IVF', '基因筛查PGT', '冻胚移植'], tags: ['技术领先', '中文服务'], desc: '拥有独立胚胎实验室，提供从检查到移植的一站式服务。' },
    { name: '曼谷生殖研究所（示例）', city: '曼谷', country: '泰国', flag: 'th', rating: '4.8', reviews: '204', success: '58%', services: ['试管婴儿IVF', '冻卵', '人工授精IUI'], tags: ['高性价比', '中文服务'], desc: '成熟的中英文双语流程，顾问可全程陪同就诊。' },
    { name: '东京生殖医疗中心（示例）', city: '东京', country: '日本', flag: 'jp', rating: '4.9', reviews: '96', success: '60%', services: ['试管婴儿IVF', '基因筛查PGT'], tags: ['精细医疗', '隐私保护'], desc: '重视细节与隐私，适合希望获得细致照护的家庭。' },
    { name: '吉隆坡生育中心（示例）', city: '吉隆坡', country: '马来西亚', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['试管婴儿IVF', '人工授精IUI', '冻胚移植'], tags: ['预算友好', '合规清晰'], desc: '流程透明，费用友好，适合预算规划明确的家庭。' },
    { name: '纽约生殖健康中心（示例）', city: '纽约', country: '美国', flag: 'us', rating: '4.8', reviews: '175', success: '61%', services: ['试管婴儿IVF', '冻卵', '基因筛查PGT'], tags: ['基因筛查', '经验丰富'], desc: '提供全面的生育力评估与个体化促排方案。' },
    { name: '清迈国际生殖中心（示例）', city: '清迈', country: '泰国', flag: 'th', rating: '4.7', reviews: '88', success: '56%', services: ['试管婴儿IVF', '冻胚移植'], tags: ['环境舒适', '中文服务'], desc: '环境安静舒适，适合希望放松心情的来访者。' },
    { name: '大阪生育诊疗机构（示例）', city: '大阪', country: '日本', flag: 'jp', rating: '4.8', reviews: '73', success: '59%', services: ['试管婴儿IVF', '人工授精IUI'], tags: ['近距离', '流程严谨'], desc: '流程严谨透明，提供清晰的治疗时间线说明。' },
    { name: '槟城生殖医学中心（示例）', city: '槟城', country: '马来西亚', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['试管婴儿IVF', '冻卵'], tags: ['费用透明', '合规清晰'], desc: '费用结构清晰，顾问协助理解各项流程与文件。' }
  ],
  en: [
    { name: 'California Fertility Medical Center (Sample)', city: 'Los Angeles', country: 'United States', flag: 'us', rating: '4.9', reviews: '128', success: '62%', services: ['IVF', 'PGT', 'FET'], tags: ['Advanced tech', 'Chinese support'], desc: 'An independent embryology lab with full service from testing to transfer.' },
    { name: 'Bangkok Fertility Institute (Sample)', city: 'Bangkok', country: 'Thailand', flag: 'th', rating: '4.8', reviews: '204', success: '58%', services: ['IVF', 'Egg freezing', 'IUI'], tags: ['Great value', 'Chinese support'], desc: 'Established bilingual workflows with consultants accompanying appointments.' },
    { name: 'Tokyo Reproductive Center (Sample)', city: 'Tokyo', country: 'Japan', flag: 'jp', rating: '4.9', reviews: '96', success: '60%', services: ['IVF', 'PGT'], tags: ['Precision care', 'Privacy'], desc: 'Detail-oriented and private care for families who value close attention.' },
    { name: 'Kuala Lumpur Fertility Center (Sample)', city: 'Kuala Lumpur', country: 'Malaysia', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['IVF', 'IUI', 'FET'], tags: ['Budget friendly', 'Clear rules'], desc: 'Transparent processes and accessible costs for careful budget planning.' },
    { name: 'New York Reproductive Health (Sample)', city: 'New York', country: 'United States', flag: 'us', rating: '4.8', reviews: '175', success: '61%', services: ['IVF', 'Egg freezing', 'PGT'], tags: ['Genetic screening', 'Experienced'], desc: 'Comprehensive fertility assessments and personalized stimulation protocols.' },
    { name: 'Chiang Mai International Fertility (Sample)', city: 'Chiang Mai', country: 'Thailand', flag: 'th', rating: '4.7', reviews: '88', success: '56%', services: ['IVF', 'FET'], tags: ['Calm setting', 'Chinese support'], desc: 'A quiet, comfortable environment for a more relaxed experience.' },
    { name: 'Osaka Fertility Clinic (Sample)', city: 'Osaka', country: 'Japan', flag: 'jp', rating: '4.8', reviews: '73', success: '59%', services: ['IVF', 'IUI'], tags: ['Close to home', 'Rigorous'], desc: 'Rigorous, transparent processes with a clear treatment timeline.' },
    { name: 'Penang Reproductive Medicine (Sample)', city: 'Penang', country: 'Malaysia', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['IVF', 'Egg freezing'], tags: ['Transparent cost', 'Clear rules'], desc: 'Clear cost structures, with consultants explaining each step and document.' }
  ],
  es: [
    { name: 'Centro Médico de Fertilidad de California (Ejemplo)', city: 'Los Ángeles', country: 'Estados Unidos', flag: 'us', rating: '4.9', reviews: '128', success: '62%', services: ['FIV', 'PGT', 'Transferencia'], tags: ['Tecnología avanzada', 'Atención en español'], desc: 'Laboratorio de embriología independiente con servicio completo desde pruebas hasta transferencia.' },
    { name: 'Instituto de Fertilidad de Bangkok (Ejemplo)', city: 'Bangkok', country: 'Tailandia', flag: 'th', rating: '4.8', reviews: '204', success: '58%', services: ['FIV', 'Crioconservación', 'IUI'], tags: ['Buena relación', 'Atención en español'], desc: 'Flujos bilingües consolidados con asesores que acompañan las citas.' },
    { name: 'Centro Reproductivo de Tokio (Ejemplo)', city: 'Tokio', country: 'Japón', flag: 'jp', rating: '4.9', reviews: '96', success: '60%', services: ['FIV', 'PGT'], tags: ['Atención precisa', 'Privacidad'], desc: 'Atención detallista y privada para familias que valoran la atención cercana.' },
    { name: 'Centro de Fertilidad de Kuala Lumpur (Ejemplo)', city: 'Kuala Lumpur', country: 'Malasia', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['FIV', 'IUI', 'Transferencia'], tags: ['Presupuesto', 'Normas claras'], desc: 'Procesos transparentes y costes accesibles para una planificación cuidadosa.' },
    { name: 'Salud Reproductiva de Nueva York (Ejemplo)', city: 'Nueva York', country: 'Estados Unidos', flag: 'us', rating: '4.8', reviews: '175', success: '61%', services: ['FIV', 'Crioconservación', 'PGT'], tags: ['Cribado genético', 'Experiencia'], desc: 'Evaluaciones reproductivas completas y protocolos de estimulación personalizados.' },
    { name: 'Fertilidad Internacional de Chiang Mai (Ejemplo)', city: 'Chiang Mai', country: 'Tailandia', flag: 'th', rating: '4.7', reviews: '88', success: '56%', services: ['FIV', 'Transferencia'], tags: ['Entorno tranquilo', 'Atención en español'], desc: 'Un entorno tranquilo y cómodo para una experiencia más relajada.' },
    { name: 'Clínica de Fertilidad de Osaka (Ejemplo)', city: 'Osaka', country: 'Japón', flag: 'jp', rating: '4.8', reviews: '73', success: '59%', services: ['FIV', 'IUI'], tags: ['Cercanía', 'Rigor'], desc: 'Procesos rigurosos y transparentes con un calendario de tratamiento claro.' },
    { name: 'Medicina Reproductiva de Penang (Ejemplo)', city: 'Penang', country: 'Malasia', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['FIV', 'Crioconservación'], tags: ['Coste transparente', 'Normas claras'], desc: 'Estructuras de coste claras, con asesores que explican cada paso y documento.' }
  ]
};
