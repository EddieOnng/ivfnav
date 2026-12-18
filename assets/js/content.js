/* ============================================================
   IVFNAV — 全站文案（中文 / English）
   后续修改页面文字，只需要改这个文件里对应的字段。
   ============================================================ */

const CONTENT = {
  zh: {
    meta: {
      title: 'IVFNAV | 海外辅助生殖诊所导航与免费咨询',
      description: 'IVFNAV 为您提供海外辅助生殖诊所导航、治疗方案对比与免费一对一顾问咨询，覆盖美国、泰国、日本、马来西亚等热门目的地。'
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
      knowledge: '科普知识',
      policy: '政策速览',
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
      subtitle: '我们筛选全球优质生殖中心，用清晰的方案对比和全程陪伴服务，陪您做出更安心的选择。',
      primary: '免费获取专属方案',
      secondary: '浏览合作诊所',
      trust: ['信息清晰易懂', '信息严格保密', '24 小时快速响应'],
      cardTop: '值得信赖的顾问团队',
      cardTitle: '每一个好孕故事，\n都从一次认真沟通开始',
      cardText: '从初诊评估到海外行程，我们与您同行。',
      cardBadge: '1 对 1 专属顾问'
    },
    stats: [
      { value: '120+', label: '合作生殖中心' },
      { value: '21', label: '国家与地区' },
      { value: '24h', label: '顾问快速响应' },
      { value: '4.9', label: '客户满意度 / 5' }
    ],
    destinations: {
      eyebrow: '热门目的地',
      title: '连接全球优质生殖资源',
      subtitle: '不同国家在法律法规、技术优势与预算上各有特点，我们帮您找到更适合的起点。',
      items: [
        { country: '中国大陆', en: 'Mainland China', desc: '合规机构可依法开展辅助生殖，明确禁止任何形式代孕。', tags: ['合规机构', '禁止代孕'], v: 'cn' },
        { country: '美国', en: 'United States', desc: '技术领先，实验室与基因筛查体系成熟。', tags: ['技术领先', 'PGT 筛查'], v: 'us' },
        { country: '日本', en: 'Japan', desc: '精细医疗与严谨流程，适合重视体验的家庭。', tags: ['精细医疗', '近距离'], v: 'jp' },
        { country: '俄罗斯', en: 'Russia', desc: '实验室体系成熟，可提供遗传学检测等服务。', tags: ['机构信息', '资质核验'], v: 'ru' },
        { country: '格鲁吉亚', en: 'Georgia', desc: '近年国际患者服务发展较快，注意核验法律框架。', tags: ['国际患者', '资质核验'], v: 'ge' },
        { country: '泰国', en: 'Thailand', desc: '性价比较高，流程成熟，信息透明。', tags: ['高性价比', '流程成熟'], v: 'th' },
        { country: '马来西亚', en: 'Malaysia', desc: '合规框架清晰，费用相对友好。', tags: ['合规清晰', '预算友好'], v: 'my' },
        { country: '吉尔吉斯斯坦', en: 'Kyrgyzstan', desc: '需重点核验卫生部牌照与第三方辅助生殖法律状态。', tags: ['牌照核验', '法规提示'], v: 'kg' },
        { country: '哥伦比亚', en: 'Colombia', desc: '拉美地区重要目的地，注意核验机构注册与法规。', tags: ['资质核验', '法规提示'], v: 'co' },
        { country: '墨西哥', en: 'Mexico', desc: '距离北美较近，注意核验机构资质与适用法律。', tags: ['资质核验', '就近便利'], v: 'mx' },
        { country: '中国香港', en: 'Hong Kong, China', desc: '毗邻内地，辅助生殖与代孕受《人类生殖科技条例》规管。', tags: ['法规清晰', '毗邻内地'], v: 'hk' },
        { country: '中国台湾', en: 'Taiwan, China', desc: '医疗资源丰富，注意核验当地法规与机构资质。', tags: ['资质核验', '法规提示'], v: 'tw' },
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
      eyebrow: '为什么选择 IVFNAV',
      title: '不只是导航，更是您的同行者',
      items: [
        { icon: 'shield', title: '严格筛选', desc: '合作机构均经过资质、实验室与患者反馈多维度核验。' },
        { icon: 'message', title: '全程陪伴跟进', desc: '从第一次咨询到海外就诊，专属顾问全程跟进沟通与预约。' },
        { icon: 'clock', title: '快速响应', desc: '工作日通常 2–4 小时内回复，紧急需求可直达即时通讯。' },
        { icon: 'lock', title: '隐私保护', desc: '您的信息仅用于咨询对接，绝不向第三方出售或泄露。' }
      ],
      visualTop: '我们的承诺',
      visualTitle: '把复杂留给我们，\n把安心留给您',
      visualText: '答案清晰，陪伴有温度。'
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
      items: [
        { quote: '顾问把几个国家的方案放在一起讲得很清楚，我们终于知道该从哪里开始。', name: 'L 女士', detail: '美国 IVF 咨询 · 2025' },
        { quote: '所有流程都有人跟进，心里踏实了很多。', name: 'W 先生', detail: '泰国治疗陪伴 · 2025' },
        { quote: '信息保密做得很到位，沟通非常耐心，推荐给了朋友。', name: 'Z 女士', detail: '冻卵方案咨询 · 2026' }
      ]
    },
    knowledge: {
      eyebrow: '科普知识',
      title: '辅助生殖科普知识库',
      subtitle: '用通俗、克制的方式讲清试管婴儿、基因筛查、生育力保存与海外就医准备，帮助您在咨询前先建立基本认知。',
      disclaimer: '以下内容仅作健康科普与信息参考，不能替代医生的面诊、诊断与个体化建议；具体方案请以具备资质的医疗机构及执业医师的评估为准。',
      allLabel: '全部',
      expandLabel: '展开阅读全文',
      collapseLabel: '收起',
      tipLabel: '划重点',
      ctaTitle: '看完还有疑问？',
      ctaText: '每个人的身体情况不同，科普只能帮您建立框架。把检查结果交给顾问，可协助梳理下一步该问医生什么。',
      ctaPrimary: '免费咨询顾问',
      ctaSecondary: '查看治疗方案',
      categories: [
        { key: 'basics', name: '基础认知' },
        { key: 'process', name: '治疗流程' },
        { key: 'genetics', name: '基因筛查' },
        { key: 'preserve', name: '生育力保存' },
        { key: 'decision', name: '就诊与决策' }
      ],
      items: [
        {
          id: 'what-is-infertility', cat: 'basics',
          title: '什么是不孕症？什么时候该寻求专业帮助',
          summary: '备孕多久没怀上需要检查？年龄和既往病史如何影响就医时机。',
          sections: [
            { h: '医学上如何定义不孕症', p: '通常指夫妻有规律、未采取避孕措施的同房 12 个月以上仍未怀孕。女性 35 岁及以上时，建议尝试 6 个月未孕就尽早就医评估；40 岁以上，或有明确月经异常、盆腔手术史、肿瘤治疗史者，可在备孕前或备孕早期直接咨询生殖专科。' },
            { h: '常见原因分布在双方', list: ['女性因素：排卵障碍（如多囊卵巢综合征）、输卵管堵塞或粘连、子宫内膜异位症、子宫及宫颈因素等。', '男性因素：少精、弱精、畸形精子症、精索静脉曲张、射精或输精功能障碍等。', '双方共同或原因不明：遗传因素、免疫因素，以及部分暂时无法明确解释的情况。'] },
            { h: '第一次就诊通常会做什么', p: '医生会先了解月经史、婚育史、既往手术与用药史，再安排基础检查：女性常见性激素、AMH、盆腔超声与输卵管通畅度评估；男性以精液分析为基础。检查的目的是找到问题所在，而不是直接决定做试管婴儿。' }
          ],
          tip: '不孕原因需要夫妻双方共同评估，只查一方容易漏掉关键信息。'
        },
        {
          id: 'what-is-ivf', cat: 'basics',
          title: '试管婴儿（IVF）是什么？一代、二代、三代有什么区别',
          summary: '体外受精的基本原理，以及 IVF、ICSI、PGT 各自解决什么问题。',
          sections: [
            { h: '基本原理', p: '试管婴儿的医学名称是体外受精-胚胎移植（IVF-ET）：把卵子和精子取出，在实验室完成受精并培养成胚胎，再移植回子宫。它绕过了输卵管拾卵和精卵自然结合这两个环节，但胚胎最终仍要在子宫内着床和发育。' },
            { h: '所谓“几代”不是升级关系', list: ['第一代（常规 IVF）：卵子与精子在培养皿中自然结合，常用于输卵管因素、排卵障碍、子宫内膜异位症等。', '第二代（ICSI，卵胞浆内单精子注射）：把单条精子直接注入卵子，主要针对严重少弱畸精子症或既往受精失败。', '第三代（PGT，胚胎植入前遗传学检测）：移植前对胚胎做遗传学检测，适用于染色体异常、单基因病携带或特定反复失败人群，需要有明确医学指征。'] },
            { h: '怎么选', p: '采用哪种技术取决于病因、年龄、既往治疗史与遗传风险，由生殖专科医生评估决定。并非代数越高越好，也不是人人都需要做 ICSI 或 PGT。' }
          ],
          tip: '把“几代”理解为针对不同问题的不同工具，而不是手机型号式的代际升级。'
        },
        {
          id: 'iui-vs-ivf', cat: 'basics',
          title: '人工授精（IUI）与试管婴儿怎么选',
          summary: '两种常见助孕方式的区别、适用场景与流程差异。',
          sections: [
            { h: '人工授精是什么', p: '宫腔内人工授精（IUI）是把处理后的精子直接注入宫腔，受精仍发生在体内输卵管内。它更接近自然受孕，创伤与费用较低，适合至少一侧输卵管通畅、排卵基本正常、男方精液参数轻度异常等情况。' },
            { h: '试管婴儿何时更有优势', p: '当双侧输卵管阻塞或严重粘连、存在严重男性因素、卵巢储备明显下降、IUI 多次失败，或需要做胚胎遗传学检测时，IVF 通常是更直接的选择。医生也可能建议先做 2–3 个周期 IUI 再重新评估。' },
            { h: '两者差异一览', list: ['受精地点：IUI 在体内完成，IVF 在实验室完成。', '用药与监测：IUI 用药通常较轻；IVF 需要促排卵与更密集的超声、激素监测。', '适用范围：IUI 适合条件较好的轻度因素，IVF 覆盖面更广。'] }
          ],
          tip: '先看输卵管、精液和卵巢功能三项评估结果，再和医生讨论选择哪种方式。'
        },
        {
          id: 'ivf-cycle-steps', cat: 'process',
          title: '一个试管婴儿周期要经历哪些步骤',
          summary: '从术前评估到验孕，按时间顺序拆解完整流程与大致周期长度。',
          sections: [
            { h: '标准流程的七个环节', list: ['① 术前评估与检查：双方完成体检、传染病筛查、激素与精液等检查。', '② 制定方案：医生根据年龄、卵巢储备与既往史选择促排方案。', '③ 促排卵与监测：用药约 8–12 天，期间通过超声和血激素调整剂量。', '④ 取卵与取精：卵泡成熟后注射触发针，约 34–36 小时后取卵。', '⑤ 受精与胚胎培养：实验室完成受精，培养至第 3 天或第 5–6 天囊胚。', '⑥ 胚胎移植：可选择鲜胚或冻胚移植，移植过程通常只需几分钟。', '⑦ 黄体支持与验孕：移植后按医嘱用药，约 10–14 天抽血查 hCG。'] },
            { h: '总共需要多久', p: '从开始促排到移植约需 4–6 周（含取卵后休息与内膜准备）。若选择冻胚移植或需要做 PGT 检测，整体跨度会更长。跨国就医通常会把部分前期检查安排在国内完成，再规划行程。' }
          ],
          tip: '各中心方案差异较大，以上为一般时间线，具体以主治医生的安排为准。'
        },
        {
          id: 'stimulation-and-egg-retrieval', cat: 'process',
          title: '促排卵与取卵：过程、感受与注意事项',
          summary: '促排用药、卵泡监测、触发针与取卵手术到底会经历什么。',
          sections: [
            { h: '促排卵在做什么', p: '自然周期通常只有一个优势卵泡成熟。促排卵通过外源性激素让多个卵泡同步发育，以获取更多可用卵子。用药以皮下或肌肉注射为主，持续约 8–12 天，期间需定期返院做超声和抽血，医生据此调整剂量与触发时机。' },
            { h: '取卵手术', p: '触发针注射后约 34–36 小时取卵。多数中心采用静脉麻醉下的经阴道超声引导穿刺，通常 10–20 分钟完成，术后观察数小时即可离院。取卵后几天出现轻微腹胀、少量出血较为常见，按医嘱休息即可。' },
            { h: '需要及时联系医生的信号', list: ['腹胀进行性加重、明显腹痛或恶心呕吐；', '尿量明显减少、体重短期内快速增加；', '发热，或阴道出血量超过平时月经量。'], p: '这些可能提示卵巢过度刺激综合征（OHSS）或其他并发症，应及时就医。' }
          ],
          tip: '促排期间保持正常饮水与饮食，避免剧烈运动和同房，按医嘱准时用药、按时复诊。'
        },
        {
          id: 'embryo-culture-and-transfer', cat: 'process',
          title: '胚胎培养、分级与囊胚移植',
          summary: '第 3 天胚胎与囊胚的区别，胚胎等级怎么看，移植一个还是两个。',
          sections: [
            { h: '第 3 天胚胎与囊胚', p: '受精后第 3 天胚胎通常有 6–8 个细胞；继续培养到第 5–6 天形成囊胚，结构分为内细胞团和滋养层。囊胚更接近自然着床阶段，也便于做 PGT 活检；但并非所有胚胎都能养成囊胚，培养过程本身也是一种筛选。' },
            { h: '胚胎等级怎么看', p: '实验室通常按细胞数、碎片比例、内细胞团和滋养层形态给胚胎分级。等级只是形态学观察，和胚胎染色体是否正常不能直接画等号——形态好的胚胎也可能存在染色体异常，需要 PGT 才能评估。' },
            { h: '鲜胚还是冻胚，移植几个', p: '鲜胚移植在取卵后数天内进行；冻胚移植先把胚胎冷冻保存，待内膜和激素状态合适时再解冻移植，时间更灵活，也便于安排 PGT。为降低双胎、早产等风险，多数指南建议优先选择单囊胚移植；是否移植两个，应由医生结合年龄、胚胎质量和既往史综合判断。' }
          ],
          tip: '等级只是评估维度之一，不必因为一个字母或数字过度焦虑，可以请医生整体解释你的胚胎情况。'
        },
        {
          id: 'pgt-a-pgt-m-pgt-sr', cat: 'genetics',
          title: 'PGT-A、PGT-M、PGT-SR 有什么区别',
          summary: '三种胚胎植入前遗传学检测各自查什么、适合谁、能说明什么。',
          sections: [
            { h: '三种检测分别针对不同问题', list: ['PGT-A（非整倍体筛查）：检查胚胎染色体数目是否正常，如多一条或少一条，主要用于高龄、反复种植失败或反复流产等情况。', 'PGT-M（单基因病检测）：针对已知的家族性单基因遗传病，如地中海贫血、脊髓性肌萎缩症（SMA）等，检测胚胎是否携带致病突变。', 'PGT-SR（结构重排检测）：针对夫妻一方或双方携带染色体平衡易位、倒位等结构异常，评估胚胎染色体结构是否平衡。'] },
            { h: '检测怎么做', p: '通常在胚胎发育到囊胚阶段时，从滋养层取少量细胞送检，胚胎继续冷冻保存。检测结果用于帮助优先选择适合移植的胚胎。' },
            { h: '检测的边界', p: 'PGT 不是“优生筛选”，也不能保证健康：它无法排除所有遗传病、结构畸形或多基因疾病；可能出现嵌合体结果，需要遗传咨询解读；有时因可活检细胞太少而无法出具结果。是否做、做哪一种，应由生殖科与遗传咨询医生根据病史决定。' }
          ],
          tip: '若家族中有明确的遗传病史，建议在备孕或进入周期前先咨询遗传专科。'
        },
        {
          id: 'egg-freezing', cat: 'preserve',
          title: '冻卵：适合谁、流程与保存要点',
          summary: '卵子冷冻的适用人群、大致流程、解冻与后续使用要点。',
          sections: [
            { h: '谁适合考虑冻卵', p: '常见于计划推迟生育年龄、因肿瘤或自身免疫病治疗可能损伤卵巢功能、有早发性卵巢功能不全家族史，或检查提示卵巢储备下降的人群。冻卵越年轻，通常能取到并冷冻更多卵子，但这并不能保证将来一定能够妊娠。' },
            { h: '流程与时间', p: '流程与试管婴儿的前半段类似：检查评估 → 促排卵 → 取卵 → 玻璃化冷冻保存，一个周期约需 2–4 周。部分情况下可连续取卵 2–3 个周期以积累数量。保存期限、续费与处置方式按所在地区法规及机构协议执行。' },
            { h: '解冻与后续使用', p: '未来使用时，卵子解冻后需通过 ICSI 受精并培养成胚胎再移植。卵子玻璃化冷冻技术已较成熟，但解冻存活率和随后形成可用胚胎的比例与年龄、冷冻时的卵子质量有关，应客观看待。' }
          ],
          tip: '冻卵保存的是机会，不是锁定结果；建议先做 AMH 与卵泡评估，再决定是否值得尝试。'
        },
        {
          id: 'reading-success-rates', cat: 'decision',
          title: '成功率数据怎么读：活产率、年龄分层与周期口径',
          summary: '为什么同一个“成功率”差距那么大？看懂数据必须问清的几件事。',
          sections: [
            { h: '先分清是哪种成功率', list: ['临床妊娠率：确认有孕囊或胎心。', '活产率：最终有活婴出生，是更有意义的指标。', '每周期、每移植还是累积活产：分母不同，数字不能直接比较。', '鲜胚还是冻胚、自卵还是供卵：人群差异很大。'] },
            { h: '必须看年龄分层', p: '女性年龄是影响成功率最关键的因素之一，35 岁以下与 40 岁以上常常相差数倍。只给出一个总体成功率、却回避年龄结构的宣传，参考价值有限。' },
            { h: '三个实用的判断原则', list: ['先问清楚定义、分母、统计年份与数据来源；', '只和同年龄段、同类人群的数据比较；', '警惕“包成功”“一次就成”等承诺式说法，医学上没有 100%。'] }
          ],
          tip: '我们的机构档案页会按来源标注每个成功率数字的口径与统计人群，方便您逐条核对。'
        },
        {
          id: 'preparing-care-abroad', cat: 'decision',
          title: '海外就医前要准备什么：检查、行程与费用',
          summary: '赴海外做试管前的资料、时间、费用与合规准备清单。',
          sections: [
            { h: '资料与检查', list: ['近一年的基础检查报告：性激素、AMH、精液分析、盆腔超声、既往手术与周期记录；', '如有检查需在国内重新完成，提前向目标机构确认项目与有效期；', '护照与签证材料。'] },
            { h: '行程与时间', p: '常规促排取卵方案通常需要在目的地停留约 10–18 天；冻胚移植方案可先远程规划，再安排 7–10 天左右的内膜准备与移植行程。具体取决于方案类型、监测安排与是否做 PGT。出发前建议确认复诊时间、麻醉要求与紧急联络方式。' },
            { h: '费用构成', list: ['医疗费用：检查、促排药、取卵、培养、PGT、移植等，常按项目分项计费；', '行程费用：机票、住宿、当地交通与陪同；', '可能的追加项目：额外周期、复苏移植、胚胎冷冻保存年费。'], p: '费用因方案和机构差异较大，建议索取书面明细与退款条款后再做决定。' },
            { h: '合规核验', p: '确认机构在当地的注册与受监管资质、医生执业信息，以及涉及第三方参与时当地的法律规定。涉及跨境生育政策的事项，宜同时咨询目的地律师与国内合规专业人士。' }
          ],
          tip: '第一次出国就医前，把检查报告、预算和行程三条线各列一份清单，会踏实很多。'
        },
        {
          id: 'georgia-surrogacy-ban-2026', cat: 'decision',
          title: '格鲁吉亚代孕禁令：立法进程与一手报道整理',
          summary: '从议会主席团提交到三读通过，按时间线梳理格鲁吉亚 2026 年 12 月全面禁止代孕的立法进程，并标注一手报道来源。',
          sections: [
            { h: '立法进程时间线', list: ['2026 年 12 月 7 日：议会主席团提交一揽子立法方案，拟修改《健康保护法》《刑法典》等六项法律，禁止代孕。', '一读以 79 票通过；方案由基尔茨哈利亚等 18 名议员发起。', '12 月 10 日：三读以 84 票赞成、0 票反对通过，禁令适用于格鲁吉亚公民与外国人，待总统卡韦拉什维利签署后生效。'] },
            { h: '核心内容与刑事罚则', p: '修正案重写《健康保护法》第 143 条，禁止将胚胎移植至代孕母亲子宫；刑法新增第 143⁴ 条“代孕”。同意他人代孕、实施相关医疗程序、招募代孕女性或为代孕目的联络等行为，处 3 至 6 年有期徒刑；团伙作案、针对未成年人或弱势群体、多次实施、滥用职权或针对两人以上等加重情节，处 6 至 8 年有期徒刑，并可剥夺担任职务或从事活动的权利最长三年。法人实体可处罚款、吊销执照或清算。代孕母亲本人不承担刑事责任。' },
            { h: '存量家庭过渡期', p: '法律生效前已签订并经公证的代孕协议，其胚胎移植可延续至 2027 年 6 月 1 日；在此期间通过代孕受孕或出生的儿童，可在 2028 年 4 月 1 日前按原规则登记为意向父母子女并办理出境。生效前形成的其他代孕法律关系继续适用原有法律。' },
            { h: '立法动因与争议', p: '草案解释性说明强调，需以预防性法律机制降低侵犯妇女儿童权利、人口贩运与伦理风险。文中披露：格鲁吉亚现有 26 家机构提供代孕服务，服务对象主要为外国公民；2012 年以来通过代孕出生儿童累计 13,099 名，2012 年至 2026 年 10 月登记代孕母亲 13,618 名（其中 8,984 名为格鲁吉亚公民）；代孕儿童出境数由 2019 年的 404 名增至 2026 年 10 月的 2,754 名，增长近七倍。批评者则认为应建立符合欧洲标准的监管而非全面禁止。' }
          ],
          tip: '本文为立法进程与媒体报道的整理，政策处于动态调整中，具体适用以格方主管部门最新官方公布及个案法律意见为准。',
          sourcesTitle: '一手报道来源',
          sources: [
            '1tv.ge：议会主席团提交禁代孕立法方案：https://1tv.ge/news/parlamentis-biuros-surogaciis-akrdzalvastan-dakavshirebuli-sakanonmdeblo-paketi-waredgina/',
            'Timer.ge：一读通过禁代孕方案：https://www.timer.ge/parlamentma-surogaciis-srulad-akrdzalvis-sakanonmdeblo-paketi-pirveli-mosmenith-daamtkica/',
            'JAMnews：格鲁吉亚代孕现状与外国人限制：https://jam-news.net/ge/surogacia-saqartveloshi/',
            'Interpressnews：三读通过禁代孕方案：https://www.interpressnews.ge/ka/article/887316-surogaciis-akrzalvis-shesaxeb-sakanonmdeblo-paketi-parlamentma-mesame-mosmenit-daamtkica/',
            'Civil.ge：议会通过禁代孕法案：https://civil.ge/ka/archives/763839'
          ]
        }
      ]
    },
    policy: {
      eyebrow: '全球政策速览',
      title: '各国辅助生殖与代孕法律政策速览',
      subtitle: '按各国现行法律与近期政策变化整理，帮助您在跨境咨询前先了解当地的法律边界。',
      note: '各国政策处于动态调整中，具体内容以当地官方最新公布为准；本页仅供信息参考，不构成法律或医疗建议。各国监管机构会定期更新持牌机构名录与许可范围，预约前请自行核验机构是否具备所需技术的现行注册资质；多数辅助生殖诊所实行完全预约制，初诊、促排监测、取卵与移植的接待时段可能与常规门诊不同。',
      countLabel: '个国家 / 地区',
      groups: [
        {
          name: '仍可合法开展', tone: 'open',
          desc: '目前对境外人士相对开放，但仍受各州 / 地方法规与身份条件约束。',
          countries: [
            { name: '美国', summary: '多州合法且对人群无限制，但费用持续上涨；部分州已对中国等「受关注国家」公民的代孕合同作出限制，出生公民权相关规定亦在调整并面临诉讼。' },
            { name: '墨西哥', summary: '部分州合法，对人群无限制，联邦层面对外国人无歧视；个别州支持产前裁决，多数州为产后裁决。' },
            { name: '加纳', summary: '非洲唯一有清晰商业代孕法的国家，对外国人与人群均无限制，但当地医疗条件有限。' },
            { name: '亚美尼亚', summary: '经 2024、2025 两次修法放宽，对人群无限制；本地代母仅限本国人，外国客户须使用跨国代母，生活与地接成本较高，办证流程尚不规范。' }
          ]
        },
        {
          name: '收紧或关停中', tone: 'warn', clinicHint: true,
          desc: '已出台禁令、草案或收紧措施，后续过渡期与实施细则仍不确定。',
          countries: [
            { name: '俄罗斯', summary: '2022 年 12 月第 538-FZ 号法律生效：禁止外国公民与无国籍人士在俄使用代孕，代母须为俄籍且满 35 岁，所生子女出生即获俄籍；2023 年第 882 号决议进一步规范基因母亲 / 父亲认定程序。外国人仅在俄公民与其登记结婚的特定情形下可适用例外。' },
            { name: '格鲁吉亚', summary: '2026 年 12 月 10 日议会以 84 票赞成、0 票反对三读通过全面禁止代孕法案（商业与利他代孕、本国人与外国人同等适用），待总统签署后生效；组织代孕可处 3 至 8 年监禁，代母本人不担刑责，常规 IVF 保留。已公证协议可在 2027 年 6 月 1 日前实施胚胎移植，相关儿童可在 2028 年 4 月 1 日前按原规则登记。' },
            { name: '哥伦比亚', summary: '2026 年 11 月通过全面禁止一审，仍需经过后续三轮辩论与合宪审查。' },
            { name: '吉尔吉斯斯坦', summary: '2026 年 8 月议会已提交禁止外国人前来代孕的法案，处于关停前夜。' },
            { name: '哈萨克斯坦', summary: '2026 年 7 月签署相关法案，已正式关停，目前仅限本国已婚公民。' },
            { name: '乌克兰', summary: '2026 年 8 月递交限制外国人使用代孕服务的草案并立案，尚未通过但在推进中。' },
            { name: '泰国', summary: '2015 年已禁止外国公民前来代孕；近期修法草案拟向本国同性伴侣及特定条件的外国人有限开放，外国人须满足代母与委托方之一同国籍等条件。' },
            { name: '塞浦路斯（南部）', summary: '明确要求委托方至少一方为塞浦路斯公民。' },
            { name: '塞浦路斯（北部）', summary: '属无监管的灰色市场，出生文件通常写代母姓名；该地区未获普遍外交承认，其签发文件往往不被各国使馆认可，办理护照或旅行证极其困难。' },
            { name: '希腊', summary: '2025 年 5 月生效的法律已实质关闭跨国通道，委托母亲与代母均须在希腊拥有合法永久居留，短期入境治疗不再符合资格。' }
          ]
        },
        {
          name: '存在法律与滞留风险', tone: 'risk', clinicHint: true,
          desc: '缺乏明确法律保护或司法态度转变，可能出现无法取得亲权文件、长期滞留等风险。',
          countries: [
            { name: '阿根廷', summary: '2024 年最高法院否定代孕合同效力，2026 年 5 月出现首例针对中介的刑事起诉；部分外国父母因无法取得载有自己姓名的出生证明而滞留当地。' },
            { name: '阿尔巴尼亚', summary: '无成文代孕法，出生时代母为法定母亲；外国人须经漫长且不确定的本地收养或亲权诉讼转移父母身份，存在严重滞留与无国籍风险。' },
            { name: '肯尼亚', summary: '情况与阿尔巴尼亚类似：无成文代孕法，代母为法定母亲，外国人须经收养或亲权诉讼，存在滞留与无国籍风险。' }
          ]
        },
        {
          name: '有限开放 / 有条件', tone: 'info',
          desc: '仅允许本国居民、利他性安排或海外代孕后的亲权认定，外国人通常不适用。',
          countries: [
            { name: '南非', summary: '允许代孕，但须经高等法院产前批准，并要求至少一方意向父母在签署协议时长期定居南非，外国游客不适用。' },
            { name: '加拿大', summary: '允许利他性代孕且不限制国籍与人群，但等待代母往往需排队数年。' },
            { name: '丹麦', summary: '仅允许本国居民的利他代孕，或本国公民海外代孕后的亲权认定。' },
            { name: '新西兰', summary: '仅允许本国居民的利他代孕，或本国公民海外代孕后的亲权认定。' },
            { name: '爱尔兰', summary: '仅允许本国居民的利他代孕，或本国公民海外代孕后的亲权认定。' },
            { name: '中国台湾', summary: '仅允许当地居民的利他代孕，或当地居民海外代孕后的亲权认定。' },
            { name: '中国香港', summary: '《人类生殖科技条例》禁止商业性代孕；仅已婚夫妇可作非商业利他安排，子女法律父母身份须在出生后 6 个月内向香港法庭申请父母令，并须满足居港或密切联系等条件。' }
          ]
        },
        {
          name: '明确禁止', tone: 'risk',
          desc: '法律法规明确禁止任何形式的代孕，境内辅助生殖技术仅限在具备资质的医疗机构内开展。',
          countries: [
            { name: '中国大陆', summary: '《人类辅助生殖技术管理办法》明确规定医疗机构和医务人员不得实施任何形式的代孕技术；试管婴儿等辅助生殖技术本身可在具备相应资质的医疗机构依法开展。' },
            { name: '日本', summary: '法律与学会规范禁止营利性代孕，第三方供卵、供精仅在获批机构经严格伦理审查后审慎开展；2022 年 4 月起部分不孕治疗（含 IVF、ICSI）纳入公共医保，对女性年龄与胚胎移植累计次数设有上限，并须在登记医疗机构实施。' }
          ]
        }
      ],
      policyFocus: [{
        badge: '俄罗斯法规专题',
        title: '俄罗斯代孕法规综述（2022–2023 年）',
        lead: '以下依据俄罗斯联邦公开法律文本与官方解读整理，聚焦 2022 年底起对境外人士使用代孕的限制性改革，供跨境咨询前了解法律边界。内容以俄方最新官方公布为准，不构成法律意见。',
        sections: [
          { h: '一、核心禁令：第 538-FZ 号联邦法律', p: '2022 年 12 月 19 日，俄罗斯总统签署第 538-FZ 号联邦法律《关于修改俄罗斯联邦若干立法法案》，自公布之日起生效，同年 12 月 22 日刊载于《俄罗斯报》。该法由国家杜马于 12 月 8 日通过、联邦委员会 12 月 14 日批准，集中修订了《家庭法典》《民事身份行为法》《公民身份法》及《公民健康保护基本原则》四部法律。最受关注的改动是：禁止外国公民和无国籍人士在俄罗斯境内使用代孕；仅具有俄罗斯国籍的女性可担任代孕母亲；在俄境内经由代孕所生子女，自出生起即自动取得俄罗斯国籍。法律同时明确，以代孕形式使用辅助生殖技术的权利不适用于未婚男女。' },
          { h: '二、例外情形与父母身份认定', p: '根据官方解读，若俄罗斯公民与外国公民或无国籍人士登记结婚，则上述代孕禁令不适用。但父母登记规则同步收紧：已书面同意将胚胎植入另一女性体内者，只有在代孕母亲同意的情况下方可被登记为子女父母，即便在出生登记册登记父母时也须取得该女性同意。若配偶一方死亡、夫妻一方或双方（或单身女性）的俄罗斯国籍依 2002 年第 62-FZ 号《公民身份法》规定的理由被终止，或取得俄籍的决定被撤销，仍须代母同意。若在出生登记时婚姻关系已解除或被宣告无效（配偶死亡除外），则须经代母同意并经法院判决方可登记为父母，且法院不得认定该婚姻系为订立代孕协议而非组建家庭——否则法院应承认因该婚姻权利受侵害的合法配偶为子女父母。上述解释由莫斯科州检察院相关高级检察官 G.B. Kasharina 编写。' },
          { h: '三、配套细则：第 882 号政府决议', p: '2023 年 5 月 31 日，俄罗斯联邦政府通过第 882 号决议，批准《确定潜在父母为基因母亲和基因父亲、以及单身女性为基因母亲的规则》，自 2023 年 9 月 1 日起生效。规则要求确认用于受精的生殖细胞或胚胎与潜在父母的遗传关系，并对代孕母亲所生子女进行出生后的分子遗传检测。由具备资质的医疗机构出具证明，载明当事人身份、配子采集或胚胎移植的日期地点、医务人员及机构信息；检测须以代母及各方知情同意为前提。婴儿生物样本应在出生机构采集后直接送检，禁止交由代母、委托父母或单身女性。检测结果出具医学报告一式三份：一份交潜在父母或单身女性，一份留存检测机构，一份送交出生医疗机构。' },
          { h: '四、过渡安排与实务提示', p: '538-FZ 设有过渡条款：在本法生效之日代孕母亲已依原协议怀孕的，新法关于婚姻与俄罗斯国籍的强制性条件不适用；出生即获俄籍的规定同样适用于生效时已怀孕或已依协议生育的情形。实务上请特别注意：自 2022 年底起，外国公民已基本无法在俄罗斯合法使用代孕；代母须为俄罗斯籍且年满 35 岁，潜在父母或单身女性亦须为俄罗斯公民，仅有俄公民与外籍人士登记结婚的特定情形可适用例外。第 882 号决议进一步以基因检测与医疗文件强化了亲子关系认定程序。' }
        ],
        sourcesTitle: '资料来源',
        sources: [
          '莫斯科州检察院法律解读（G.B. Kasharina）：https://epp.genproc.gov.ru/ru/proc_50/activity/legal-education/explain/e474156/',
          '第 538-FZ 号联邦法律全文，《俄罗斯报》：https://rg.ru/documents/2022/12/22/document-federalnyj-zakon-538.html',
          '俄罗斯联邦政府第 882 号决议，garant.ru：https://www.garant.ru/products/ipo/prime/doc/406872600/'
        ],
        note: '以上为对公开法律法规的整理与解读，各国政策处于动态调整中，具体适用以俄方主管部门最新官方公布及个案法律意见为准。'
      },
        {
          badge: '格鲁吉亚法规专题',
          title: '格鲁吉亚代孕法规综述（2026 年 12 月全面禁令）',
          lead: '以下依据格鲁吉亚议会立法信息及当地影响力媒体整理，综述这个自 1997 年起以合法商业代孕闻名的目的地在 2026 年 11 至 12 月间迅速转向全面禁止的过程，供跨境咨询前了解法律边界。内容以格方最新官方公布为准，不构成法律意见。',
          sections: [
            { h: '一、立法进程：从「宽松中心」到「全面封禁」', p: '自 1997 年起，格鲁吉亚《卫生保健法》第 143 条允许符合条件的异性已婚夫妇通过妊娠型商业代孕生育。2022 年俄乌冲突后，大量国际代孕机构迁至第比利斯，市场急剧扩张；2023 年时任总理曾提出禁止外国人使用代孕的草案但未获通过。2026 年 11 月 22 日，执政党议会多数党领袖基尔茨哈利亚在与格鲁吉亚东正教牧首府磋商后宣布推动全面禁止；12 月 7 日一揽子草案提交议会主席团，一读以 79 票赞成通过，12 月 10 日议会以 84 票赞成、0 票反对三读通过，待总统卡韦拉什维利签署后生效。' },
            { h: '二、核心内容与刑事罚则', p: '此次修订涉及《卫生保健法》《刑法典》以及出入境、外国人和民事登记等法规。新法同时禁止商业代孕与利他代孕，且平等适用于本国公民与外国人。刑法典明确：组织、协助代孕、招募代孕母亲及实施代孕相关医疗程序均构成犯罪，可处 3 至 6 年监禁，存在加重情节的处 6 至 8 年；涉事诊所与中介面临罚款、停业乃至清算，但代孕母亲本人不承担刑事责任。作为不孕治疗手段的常规体外受精（IVF）仍被允许，但将受到更严格监管。' },
            { h: '三、存量家庭的过渡期安排', p: '为减少对新规生效前已进入流程家庭的影响，新法设定过渡期：在法律生效前已正式签署并经公证的代孕协议，获准医疗机构可在 2027 年 6 月 1 日前继续实施胚胎移植；在 2027 年 6 月 1 日前通过代孕受孕或出生的儿童，在 2028 年 4 月 1 日前仍可按原有规则办理出生登记，将意向父母列为法定父母并带离格鲁吉亚。' },
            { h: '四、政策动因与争议', p: '政府与卫生部门指出，代孕产业失控带来人口贩卖、妇女剥削与儿童权益风险。官方数据显示，格鲁吉亚代孕出生婴儿从 2021 年约 300 名升至 2023 年逾 1100 名，2026 年预计超过 3000 名（2012 年至 2026 年 10 月累计记录 13618 名代孕母亲），约 98% 的服务使用者为外国人。东正教教会对禁令表示欢迎，但当地医疗界与部分民间团体批评立法未经充分公众咨询与专家论证，主张应建立符合欧洲标准的行业监管而非一刀切。' }
          ],
          sourcesTitle: '资料来源',
          sources: [
            '格鲁吉亚议会官网立法背景新闻：https://www.parliament.ge/en/media/news/zaza-lominadze-israelis-sagangebo-da-sruluflebian-elchs-shekhvda',
            'JAMnews：格鲁吉亚计划禁止代孕及各界反弹：https://jam-news.net/my-last-hope-has-died-georgia-plans-to-ban-surrogacy-prompting-backlash/',
            'JAMnews：格鲁吉亚代孕历史调查：https://jam-news.net/surrogacy-in-georgia/',
            '海峡时报 / 路透社：格鲁吉亚议会投票通过禁令：https://www.straitstimes.com/world/europe/georgian-lawmakers-vote-to-ban-surrogacy',
            'VivaFert：三读票数、罚则与过渡期汇总（引述 Georgia Today 及 OCCRP）：https://vivafert.com/georgia-surrogacy-ban/'
          ],
          
          readMore: { text: '阅读立法进程与一手报道详情 →', href: '/knowledge/georgia-surrogacy-ban-2026' },
          note: '以上为对公开立法信息与媒体报道的整理，格鲁吉亚政策处于动态调整中，具体适用以格方主管部门最新官方公布及个案法律意见为准。'
        }
      ],
      ivfTable: {
        title: '辅助生殖（IVF）准入与配子捐赠速查',
        subtitle: '仅整理常规体外受精的准入条件与配子捐赠规则；代孕是否合法请以本页上方的分组（更新至 2026 年）为准。',
        headers: ['国家 / 地区', '常规 IVF 婚姻限制', '供精 / 供卵', '监管机构'],
        rows: [
            ['日本', '法律婚夫妇及符合条件的事实婚伴侣', '审慎受限：仅限获批机构并经伦理审查，严禁商业买卖', '厚生劳动省 / 日本产科妇人科学会（JSOG）'],
            ['中国大陆', '仅限合法已婚夫妇', '供精仅限国家批准的精子库；赠卵仅限辅助生殖多余卵子，严禁商业买卖', '国家卫生健康委员会（NHC）'],
            ['中国香港', '仅限合法已婚夫妇（未婚可冻卵，使用时须已婚）', '合法，严禁商业买卖与非医学性别选择', '香港人类生殖科技管理局（CHRT）'],
            ['中国台湾', '现行仅限合法已婚异性夫妻（放宽未婚女性与同性伴侣的修法仍在审议）', '合法，严格无偿、匿名、非指定', '中国台湾卫生主管部门（国民健康署 HPA）'],
            ['美国', '无婚姻限制（已婚、单身、LGBTQ+ 均可）', '合法，允许商业补偿，受 FDA 筛查监管', 'FDA / CDC / ASRM / SART'],
            ['加拿大', '无婚姻限制', '合法，仅限利他与实报实销，严禁商业报酬', '加拿大卫生部（Health Canada）'],
            ['泰国', '仅限合法已婚夫妇', '合法，受数量及亲属 / 匿名规定限制', '泰国卫生部（DHSS）'],
            ['哈萨克斯坦', '已婚夫妇及单身女性均可', '合法（匿名或非匿名均可）', '哈萨克斯坦卫生部'],
            ['吉尔吉斯斯坦', '已婚夫妇及单身人士均可', '合法', '吉尔吉斯斯坦卫生部'],
            ['格鲁吉亚', '常规 IVF 仍允许（受更严格监管）；2026 年 12 月三读通过全面禁止商业与利他代孕法案（待总统签署生效），本国人与外国人同等适用', '合法（仅限常规试管；代孕禁止）', '格鲁吉亚卫生、劳动和社会事务部'],
            ['俄罗斯', '仅限俄罗斯公民：已婚夫妇或单身女性（代母须俄籍且满 35 岁）；外国公民与无国籍人士不得在俄使用代孕', '合法但限本国公民', '俄罗斯联邦卫生部（第 323-FZ 号法，经第 538-FZ 号修订）'],
            ['亚美尼亚', '已婚夫妇及单身人士均可', '合法', '亚美尼亚卫生部'],
            ['乌克兰', '已婚夫妇及单身女性均可', '合法', '乌克兰卫生部（MOH）'],
            ['希腊', '已婚 / 同居伴侣及单身女性均可（女性年龄上限 54 岁）', '合法（以匿名为主）', '希腊国家辅助生殖管理局'],
            ['塞浦路斯（南部 / 北部）', '南部：已婚、伴侣或单身（上限 50 岁）；北部较宽松', '合法（匿名）', '塞浦路斯卫生部（南北两套制度不同）'],
            ['阿尔巴尼亚', '已婚 / 同居伴侣及单身女性均可', '合法（匿名）', '阿尔巴尼亚卫生和社会保障部'],
            ['墨西哥', '无婚姻限制', '合法，允许合理补偿', '墨西哥联邦卫生风险防护委员会（COFEPRIS）'],
            ['哥伦比亚', '无婚姻限制', '合法', '哥伦比亚卫生和社会保障部 / REDLARA'],
            ['阿根廷', '无婚姻限制', '合法（成年子女在特定条件下可依法申请知晓捐赠者身份）', '阿根廷卫生部 / INCUCAI'],
            ['加纳', '已婚 / 伴侣及单身人士均可', '合法', '加纳卫生部 / HeFRA']
        ],
        note: '本表整理自公开资料，仅供参考。各国规定会调整，预约前请以当地主管部门与机构官方公示为准；机构是否具备某项技术的现行注册资质，也需在预约前自行核验。'
      }
    },
    faqPreview: {
      eyebrow: '常见问题',
      title: '您关心的问题，我们先回答',
      more: '查看全部问题',
      items: [
        { q: '初步咨询是免费的吗？', a: '是的，初步咨询完全免费。顾问会根据您的情况提供基础建议，只有在您决定进一步服务时才会涉及相关费用。' },
        { q: '提交信息后多久会收到回复？', a: '工作日提交的咨询通常在 2–4 小时内回复；非工作日则会在下一个工作日上午回复。紧急需求可直接通过即时通讯联系我们。' },
        { q: '你们覆盖哪些国家？', a: '目前诊所导航已收录日本、美国、泰国、加拿大、中国大陆、中国香港、中国台湾、格鲁吉亚、哈萨克斯坦、吉尔吉斯斯坦、乌克兰、希腊、塞浦路斯、阿尔巴尼亚、墨西哥、哥伦比亚、阿根廷、加纳等 21 个国家 / 地区的机构信息，并持续拓展。具体可前往诊所导航查看。' },
        { q: '我的个人信息安全吗？', a: '我们严格遵守隐私政策，您的信息仅用于咨询对接，不会出售或泄露给第三方。' }
      ]
    },
    cta: {
      title: '准备好开始了吗？',
      subtitle: '留下需求，让专业顾问帮您理清下一步。第一次沟通完全免费。',
      primary: '免费预约咨询',
      secondary: '复制微信号：kevin19529'
    },
    footer: {
      tagline: '清晰、可信、有温度的辅助生殖信息导航。',
      columns: [
        { title: '探索', links: [{ t: '诊所导航', h: '/clinics' }, { t: '治疗方案', h: '/services' }, { t: '科普知识', h: '/knowledge' }, { t: '政策速览', h: '/policy' }] },
        { title: '支持', links: [{ t: '常见问题', h: '/faq' }, { t: '隐私政策', h: '/privacy' }, { t: '关于我们', h: '/about' }, { t: '联系我们', h: '/contact' }] }
      ],
      contactTitle: '联系顾问',
      contactLines: ['邮箱：contact@ivfnav.com', '微信 / WhatsApp', '工作日 9:00–20:00（GMT+8）'],
      copyright: '© 2026 IVFNAV. 保留所有权利。',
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
      countryGroupListed: '已收录机构档案',
      countryGroupPending: '暂无收录机构',
      pendingEmpty: '该国家 / 地区的机构档案正在整理中，暂未收录。您可先查看当地政策速览，或提交咨询需求，由顾问协助核实。',
      pendingPolicy: '查看政策速览',
      pendingContact: '提交咨询需求',
      card: { view: '诊所详情', compare: '加入对比', contact: '咨询该机构' },
      note: '标注「（示例）」的档案仅用于展示字段结构，不代表真实机构；标注「公开来源档案」的机构信息整理自其官方网站并注明核验日期。其余目录条目整理自公开资料，尚未逐条核验，地址、营业时间与诊疗范围可能变动；预约前请以机构官网与当地监管机构公示为准。'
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
      storyTitle: '我们为什么做 IVFNAV',
      story: [
        '很多人是在一次次验孕失败后，才第一次听到“试管婴儿”。久备不孕、检查异常、年龄不等人，或医生一句“可以考虑辅助生殖”……那一刻的茫然、自责与不甘，我们感同身受。',
        '随之而来的是不知所措：促排、取卵、囊胚、PGT 术语难懂，网上说法互相矛盾，费用从几万到几十万各说各话，越查越焦虑，更不知该相信谁。',
        'IVFNAV 由同样走过这条路的人发起。踩过的坑、查过的资料，我们整理成可核验的信息与听得懂的解释；费用和流程讲在前面，不夸大、不回避，陪你走稳这段路。'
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
        { name: '赵顾问', role: '资深生殖顾问', credential: '毕业于华中科技大学同济医学院，生殖中心临床工作10年。', desc: '8 年海外辅助生殖咨询经验，擅长美国与泰国方案规划。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' },
        { name: '王顾问', role: '患者服务顾问', credential: '毕业于北京大学医学部，从事生殖医学临床工作15年。', desc: '全程陪同沟通与预约，熟悉日本、马来西亚就诊流程。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' },
        { name: '李顾问', role: '方案评估顾问', credential: '毕业于北京大学医学部，从事生殖医学临床工作15年。', desc: '专注检查结果解读与治疗路径对比，耐心细致。', hours: '工作日 9:00–20:00', holiday: '节假日 10:00–18:00' }
      ],
      consultService: {
        title: '顾问服务时间与联系方式',
        workday: '工作日 9:00–20:00（GMT+8）',
        holiday: '节假日 10:00–18:00（GMT+8）',
        response: '工作日提交的咨询通常在 2–4 小时内回复；非工作日提交的咨询会在下一个工作日上午回复。',
        urgent: '紧急需求可直接通过微信或 WhatsApp 联系我们。',
        channels: '邮箱 contact@ivfnav.com · 微信 / WhatsApp',
        note: '以上顾问身份、资质与服务时间为展示示例，正式上线前请替换为真实、可核验的信息。'
      },
      numberTitle: '用数字说话',
      numbers: [
        { value: '120+', label: '合作机构' },
        { value: '21', label: '覆盖国家 / 地区' },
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
        { icon: 'message', title: '全程陪伴跟进', desc: '从咨询到就诊，专属顾问全程跟进沟通与预约。' }
      ],
      directTitle: '直接联系我们',
      directSubtitle: '选择您方便的方式，顾问会尽快回复。',
      channels: [
        { icon: 'mail', name: '邮箱', value: 'contact@ivfnav.com', href: 'mailto:contact@ivfnav.com', action: '发送邮件' },
        { icon: 'message', name: '微信', value: 'kevin19529', href: '#', action: '复制微信号', copy: 'kevin19529' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: '开始聊天' },
      ],
      formTitle: '预约免费咨询',
      formSubtitle: '带 * 为必填项。信息仅顾问可见，严格保密。',
      form: {
        name: '姓名', namePh: '请输入您的称呼',
        email: '邮箱', emailPh: 'name@example.com',
        phone: '手机号 / 即时通讯账号', phonePh: '手机号或 WeChat / WhatsApp 账号',
        channel: '希望的联系渠道',
        channelOptions: ['微信', 'WhatsApp', '邮箱', '电话'],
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
      title: '您关心的问题，逐一解答',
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
          { q: '你们能提供哪些国家的诊所信息？', a: '目前诊所导航已收录日本、美国、泰国、加拿大、中国大陆、中国香港、中国台湾、格鲁吉亚、哈萨克斯坦、吉尔吉斯斯坦、乌克兰、希腊、塞浦路斯、阿尔巴尼亚、墨西哥、哥伦比亚、阿根廷、加纳等 21 个国家 / 地区的机构信息，并持续拓展。具体可前往诊所导航查看。' },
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
      intro: '本隐私政策说明 IVFNAV（以下简称“我们”）如何收集、使用和保护您的个人信息。使用本站即表示您理解并同意本政策。',
      sections: [
        { title: '1. 我们收集的信息', body: '当您提交咨询表单或通过即时通讯联系我们时，我们可能收集您的姓名、邮箱、电话、即时通讯账号、您选择的咨询内容以及您主动提供的补充说明。我们也可能收集基本的访问统计信息，用于了解网站使用情况。' },
        { title: '2. 信息的使用目的', body: '您的信息仅用于：回复您的咨询、提供方案与诊所信息、安排顾问沟通，以及改进我们的服务。我们不会将您的个人信息用于与咨询无关的目的。' },
        { title: '3. 信息的共享', body: '我们不会出售、出租或泄露您的个人信息。为完成您请求的服务，我们可能在您授权后，将必要信息共享给相关诊所或顾问，并要求其承担同等的保密义务。' },
        { title: '4. 数据保护', body: '我们采取合理的技术与管理措施保护您的信息，防止未经授权的访问、披露或丢失。但由于互联网环境的固有风险，我们无法保证绝对安全。' },
        { title: '5. 您的权利', body: '您有权随时请求访问、更正或删除您的个人信息，或撤回同意。请通过 contact@ivfnav.com 与我们联系，我们将在合理期限内处理。' },
        { title: '6. 第三方链接', body: '本站可能链接至第三方网站或服务。我们不对第三方网站的隐私实践负责，建议您查阅其隐私政策。' },
        { title: '7. 免责声明', body: '本站内容仅供信息参考，不构成医疗诊断或治疗建议。具体诊疗决策请咨询具备资质的专业医生。' },
        { title: '8. 政策更新', body: '我们可能适时更新本政策，更新后的版本将公布在本页面并标注更新日期。' }
      ],
      contactTitle: '联系我们',
      contactText: '如对隐私政策有任何疑问，请发送邮件至 contact@ivfnav.com。'
    },
    formExtra: {
      copied: '已复制到剪贴板',
      selectAtLeastOne: '请至少选择一项咨询内容。',
      submitNote: '提交后，顾问会在 2–4 小时内通过邮件或您留下的联系方式回复。信息仅用于咨询对接。',
      sendFailed: '发送失败，请检查网络后重试；也可以直接发邮件联系我们。'
    },
    notFound: { title: '页面未找到', text: '您访问的页面不存在或已被移动。', button: '返回首页' }
  },

  en: {
    meta: {
      title: 'IVFNAV | IVF Clinic Directory & Free Consultation',
      description: 'IVFNAV connects you with verified fertility clinics worldwide, clear treatment comparisons and free one-on-one consultations.'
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
      knowledge: 'Knowledge',
      policy: 'Policy Guide',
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
      subtitle: 'We connect you with carefully vetted fertility centers, clear treatment comparisons and dedicated support at every step.',
      primary: 'Get your free plan',
      secondary: 'Explore clinics',
      trust: ['Clear information', 'Strict privacy', '24-hour response'],
      cardTop: 'A team you can trust',
      cardTitle: 'Every happy story begins\nwith a real conversation',
      cardText: 'From your first assessment to your arrival abroad, we walk with you.',
      cardBadge: '1-on-1 dedicated consultant'
    },
    stats: [
      { value: '120+', label: 'Partner clinics' },
      { value: '21', label: 'Countries & regions' },
      { value: '24h', label: 'Consultant response' },
      { value: '4.9', label: 'Client rating / 5' }
    ],
    destinations: {
      eyebrow: 'Popular destinations',
      title: 'Connected to the world’s best fertility care',
      subtitle: 'Every country differs in regulation, expertise and cost. We help you find the right place to begin.',
      items: [
        { country: 'Mainland China', en: '中国大陆', desc: 'Licensed institutions may provide assisted reproduction; all forms of surrogacy are explicitly prohibited.', tags: ['Licensed clinics', 'Surrogacy banned'], v: 'cn' },
        { country: 'United States', en: '美国', desc: 'Leading technology with mature lab and genetic screening systems.', tags: ['Advanced tech', 'PGT screening'], v: 'us' },
        { country: 'Japan', en: '日本', desc: 'Precision care and rigorous processes for a comfortable experience.', tags: ['Precision care', 'Close to home'], v: 'jp' },
        { country: 'Russia', en: '俄罗斯', desc: 'Mature laboratory systems with genetic testing services available.', tags: ['Clinic info', 'Credentials check'], v: 'ru' },
        { country: 'Georgia', en: '格鲁吉亚', desc: 'Growing international patient services; verify the legal framework.', tags: ['International patients', 'Credentials check'], v: 'ge' },
        { country: 'Thailand', en: '泰国', desc: 'Strong value, established processes and transparent information.', tags: ['Great value', 'Clear process'], v: 'th' },
        { country: 'Malaysia', en: '马来西亚', desc: 'Clear regulatory framework and more accessible costs.', tags: ['Clear rules', 'Budget friendly'], v: 'my' },
        { country: 'Kyrgyzstan', en: '吉尔吉斯斯坦', desc: 'Verify MoH licence and third-party reproduction legal status.', tags: ['Licence check', 'Legal notes'], v: 'kg' },
        { country: 'Colombia', en: '哥伦比亚', desc: 'A key Latin American destination; verify registration and rules.', tags: ['Credentials check', 'Legal notes'], v: 'co' },
        { country: 'Mexico', en: '墨西哥', desc: 'Close to North America; verify clinic credentials and applicable law.', tags: ['Credentials check', 'Convenient'], v: 'mx' },
        { country: 'Hong Kong, China', en: '中国香港', desc: 'Next to the mainland; assisted reproduction and surrogacy are governed by the Human Reproductive Technology Ordinance.', tags: ['Clear rules', 'Close to the mainland'], v: 'hk' },
        { country: 'Taiwan, China', en: '中国台湾', desc: 'Strong healthcare resources; verify local regulations and clinic credentials.', tags: ['Credentials check', 'Legal notes'], v: 'tw' },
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
      eyebrow: 'Why IVFNAV',
      title: 'More than a directory — we walk with you',
      items: [
        { icon: 'shield', title: 'Carefully vetted', desc: 'Every partner clinic is checked on credentials, lab standards and patient feedback.' },
        { icon: 'message', title: 'Support at every step', desc: 'From your first consultation to your appointment abroad, a dedicated advisor follows up on communication and bookings.' },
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
      items: [
        { quote: 'The consultant laid out options across countries so clearly. We finally knew where to start.', name: 'Ms. L', detail: 'US IVF consultation · 2025' },
        { quote: 'Someone followed up on every step and we felt much more at ease.', name: 'Mr. W', detail: 'Thailand treatment support · 2025' },
        { quote: 'Our privacy was respected and every question was answered patiently. We recommended them to friends.', name: 'Ms. Z', detail: 'Egg freezing consultation · 2026' }
      ]
    },
    knowledge: {
      eyebrow: 'Knowledge',
      title: 'Patient Education: Assisted Reproduction Explained',
      subtitle: 'Plain, measured explanations of IVF, genetic screening, fertility preservation and preparing for care abroad — so you can build a basic understanding before you consult.',
      disclaimer: 'The content below is general health education and reference only. It does not replace a doctor’s in-person assessment, diagnosis or individualised advice. Treatment decisions should always follow an evaluation by a qualified clinic and licensed physician.',
      allLabel: 'All',
      expandLabel: 'Read full article',
      collapseLabel: 'Collapse',
      tipLabel: 'Key takeaway',
      ctaTitle: 'Still have questions?',
      ctaText: 'Everyone’s situation is different — education only gives you a framework. Share your results with an advisor to sort out what to ask your doctor next.',
      ctaPrimary: 'Ask an advisor for free',
      ctaSecondary: 'View treatment options',
      categories: [
        { key: 'basics', name: 'Basics' },
        { key: 'process', name: 'Treatment process' },
        { key: 'genetics', name: 'Genetic screening' },
        { key: 'preserve', name: 'Fertility preservation' },
        { key: 'decision', name: 'Planning & decisions' }
      ],
      items: [
        {
          id: 'what-is-infertility', cat: 'basics',
          title: 'What is infertility, and when should you seek specialist help?',
          summary: 'How long should you try before testing, and how age and medical history affect timing.',
          sections: [
            { h: 'How infertility is defined', p: 'Medically, infertility usually means not conceiving after 12 months of regular unprotected intercourse. For women aged 35 and older, evaluation is recommended after 6 months of trying; from age 40, or with irregular periods, pelvic surgery or cancer treatment history, it is reasonable to consult a reproductive specialist before or early in trying to conceive.' },
            { h: 'Causes usually involve both partners', list: ['Female factors: ovulation disorders (such as PCOS), blocked or scarred fallopian tubes, endometriosis, uterine and cervical factors.', 'Male factors: low sperm count, poor motility or morphology, varicocele, ejaculatory or sperm-transport problems.', 'Combined or unexplained: genetic and immune factors, and cases that cannot yet be explained.'] },
            { h: 'What the first visit usually covers', p: 'Your doctor reviews menstrual, reproductive, surgical and medication history, then arranges baseline tests: hormones, AMH, pelvic ultrasound and a tubal patency check for women; a semen analysis for men. Tests are to find the cause — they do not automatically mean IVF.' }
          ],
          tip: 'Infertility should be assessed in both partners; testing only one side often misses key information.'
        },
        {
          id: 'what-is-ivf', cat: 'basics',
          title: 'What is IVF? How do first-, second- and third-generation IVF differ?',
          summary: 'How in-vitro fertilisation works, and what IVF, ICSI and PGT each solve.',
          sections: [
            { h: 'The basic principle', p: 'IVF stands for in-vitro fertilisation and embryo transfer (IVF-ET): eggs and sperm are collected, fertilised and cultured into embryos in the lab, then transferred back to the uterus. It bypasses egg pickup by the fallopian tubes and natural sperm-egg binding, but the embryo still has to implant and develop in the uterus.' },
            { h: 'The “generations” are not upgrades', list: ['First generation (conventional IVF): eggs and sperm bind naturally in a dish; commonly used for tubal factors, ovulation disorders and endometriosis.', 'Second generation (ICSI): a single sperm is injected into an egg; mainly for severe low count, weak motility or abnormal morphology, or previous fertilisation failure.', 'Third generation (PGT): genetic testing of embryos before transfer; for chromosomal abnormalities, carrier status of single-gene disorders or specific recurrent-failure cases, and requires a clear medical indication.'] },
            { h: 'How the choice is made', p: 'The technique depends on the cause, age, treatment history and genetic risk, and is decided by a reproductive specialist. Higher generation does not mean better, and not everyone needs ICSI or PGT.' }
          ],
          tip: 'Think of the “generations” as different tools for different problems, not phone-model upgrades.'
        },
        {
          id: 'iui-vs-ivf', cat: 'basics',
          title: 'IUI or IVF: how to choose',
          summary: 'The differences between two common fertility treatments, who they suit and how the process differs.',
          sections: [
            { h: 'What IUI is', p: 'Intrauterine insemination (IUI) places washed sperm directly into the uterus, so fertilisation still happens inside the body in the fallopian tube. It is closer to natural conception with lower intervention and cost, and suits cases where at least one tube is open, ovulation is broadly normal and semen parameters are mildly reduced.' },
            { h: 'When IVF has the edge', p: 'IVF is usually more direct when both tubes are blocked or severely scarred, male factors are severe, ovarian reserve is markedly low, IUI has failed several times, or embryo genetic testing is needed. Your doctor may also suggest two to three IUI cycles before reassessing.' },
            { h: 'Key differences at a glance', list: ['Where fertilisation happens: inside the body for IUI, in the lab for IVF.', 'Medication and monitoring: IUI usually uses lighter drugs; IVF requires ovarian stimulation with more frequent ultrasound and hormone checks.', 'Scope: IUI suits milder, favourable cases; IVF covers a wider range of causes.'] }
          ],
          tip: 'Start from three assessments — tubes, semen and ovarian function — then discuss the option with your doctor.'
        },
        {
          id: 'ivf-cycle-steps', cat: 'process',
          title: 'What happens in an IVF cycle, step by step',
          summary: 'The full timeline from pre-treatment assessment to the pregnancy test, and how long it takes.',
          sections: [
            { h: 'Seven standard stages', list: ['① Assessment and tests: both partners complete health checks, infection screening, hormones and semen analysis.', '② Protocol planning: the doctor chooses a stimulation protocol based on age, ovarian reserve and history.', '③ Ovarian stimulation and monitoring: about 8–12 days of medication with ultrasound and blood hormone monitoring to adjust dosage.', '④ Egg retrieval and sperm collection: a trigger shot is given once follicles mature, with retrieval about 34–36 hours later.', '⑤ Fertilisation and culture: the lab performs fertilisation and cultures embryos to day 3 or blastocyst (day 5–6).', '⑥ Embryo transfer: fresh or frozen transfer; the transfer itself usually takes only a few minutes.', '⑦ Luteal support and pregnancy test: follow medication instructions and take a blood hCG test about 10–14 days after transfer.'] },
            { h: 'How long it takes overall', p: 'From starting stimulation to transfer usually takes about 4–6 weeks, including rest after retrieval and endometrial preparation. Frozen transfers or PGT add more time. For cross-border care, some initial tests are often completed at home before scheduling travel.' }
          ],
          tip: 'Protocols vary between clinics; the above is a general timeline — your doctor’s plan takes precedence.'
        },
        {
          id: 'stimulation-and-egg-retrieval', cat: 'process',
          title: 'Ovarian stimulation and egg retrieval: what to expect',
          summary: 'Stimulation medication, follicle monitoring, the trigger shot and the retrieval procedure.',
          sections: [
            { h: 'What stimulation does', p: 'A natural cycle usually matures a single dominant follicle. Stimulation uses hormones to grow several follicles at once so more usable eggs can be collected. Medication is mostly by injection for about 8–12 days, with regular ultrasound and blood tests to time the trigger and adjust dosage.' },
            { h: 'The retrieval procedure', p: 'Retrieval happens about 34–36 hours after the trigger shot. Most clinics use transvaginal ultrasound-guided aspiration under intravenous sedation, taking roughly 10–20 minutes; you usually go home after a few hours of observation. Mild bloating or light bleeding for a few days afterwards is common.' },
            { h: 'Signs to contact your doctor promptly', list: ['Progressive bloating, marked abdominal pain, nausea or vomiting;', 'Clearly reduced urine output or rapid weight gain over a short period;', 'Fever, or vaginal bleeding heavier than a normal period.'], p: 'These may indicate ovarian hyperstimulation syndrome (OHSS) or other complications and need timely medical care.' }
          ],
          tip: 'Keep normal hydration and diet during stimulation, avoid strenuous exercise and intercourse, and take medication and attend visits on time.'
        },
        {
          id: 'embryo-culture-and-transfer', cat: 'process',
          title: 'Embryo culture, grading and blastocyst transfer',
          summary: 'Day-3 embryos versus blastocysts, how grades are read, and one embryo or two.',
          sections: [
            { h: 'Day-3 embryo versus blastocyst', p: 'A day-3 embryo usually has 6–8 cells; cultured to day 5–6 it forms a blastocyst with an inner cell mass and trophectoderm. Blastocysts are closer to the natural implantation stage and easier to biopsy for PGT, but not every embryo reaches blastocyst — culture itself acts as a selection step.' },
            { h: 'How embryo grades are read', p: 'Labs grade embryos by cell number, fragmentation, inner cell mass and trophectoderm appearance. Grading is a morphological observation and does not equal chromosomal normality — a good-looking embryo may still have chromosome abnormalities that only PGT can assess.' },
            { h: 'Fresh or frozen, and how many to transfer', p: 'Fresh transfer takes place within days of retrieval; frozen transfer stores embryos and thaws them when the lining and hormones are ready, giving more flexibility and time for PGT. To reduce twin and preterm risks, most guidelines favour single blastocyst transfer; whether to transfer two should be decided by the doctor based on age, embryo quality and history.' }
          ],
          tip: 'Grade is only one dimension — don’t over-worry about a single letter or number; ask your doctor to explain your embryos as a whole.'
        },
        {
          id: 'pgt-a-pgt-m-pgt-sr', cat: 'genetics',
          title: 'PGT-A, PGT-M and PGT-SR: what is the difference?',
          summary: 'What each preimplantation genetic test checks, who it suits, and what it can and cannot tell you.',
          sections: [
            { h: 'Each test targets a different question', list: ['PGT-A (aneuploidy screening): checks whether embryo chromosome number is normal — extra or missing chromosomes — mainly for advanced maternal age, repeated implantation failure or recurrent miscarriage.', 'PGT-M (monogenic disease testing): for known inherited single-gene conditions such as thalassaemia or spinal muscular atrophy (SMA), checking whether the embryo carries the disease-causing variant.', 'PGT-SR (structural rearrangement testing): for couples where one or both carry a balanced translocation or inversion, assessing whether the embryo’s chromosome structure is balanced.'] },
            { h: 'How testing is done', p: 'When an embryo reaches the blastocyst stage, a few cells are usually taken from the trophectoderm for testing while the embryo is frozen. Results help prioritise embryos suitable for transfer.' },
            { h: 'The limits of testing', p: 'PGT is not “designer baby screening” and cannot guarantee health: it cannot rule out every genetic condition, structural anomaly or polygenic disease; mosaic results may occur and need genetic counselling; sometimes too few cells can be biopsied for a result. Whether to test and which test to use is decided by fertility and genetic counselling doctors based on your history.' }
          ],
          tip: 'If a clear hereditary condition runs in the family, consult a genetics specialist before trying to conceive or starting a cycle.'
        },
        {
          id: 'egg-freezing', cat: 'preserve',
          title: 'Egg freezing: who it suits, the process and key points',
          summary: 'Who may consider egg freezing, how it works, and what to know about thawing and later use.',
          sections: [
            { h: 'Who may consider egg freezing', p: 'Typically people planning to delay childbearing, facing cancer or autoimmune treatment that may damage ovarian function, with a family history of premature ovarian insufficiency, or whose tests suggest declining ovarian reserve. Younger age usually means more eggs retrieved and frozen per cycle, but it does not guarantee a future pregnancy.' },
            { h: 'Process and timeline', p: 'The first half mirrors IVF: assessment → ovarian stimulation → egg retrieval → vitrification (flash freezing). One cycle takes about 2–4 weeks, and sometimes two to three cycles are done to bank enough eggs. Storage duration, renewal fees and disposal follow local regulations and the clinic agreement.' },
            { h: 'Thawing and later use', p: 'When needed, frozen eggs are thawed, fertilised via ICSI and cultured into embryos before transfer. Vitrification is well established, but thaw survival and the share of eggs that form usable embryos depend on age and egg quality at freezing — it is best viewed realistically.' }
          ],
          tip: 'Egg freezing preserves the chance, not the outcome; do AMH and follicle testing first, then decide whether it is worth it.'
        },
        {
          id: 'reading-success-rates', cat: 'decision',
          title: 'How to read success-rate data: live birth, age bands and denominators',
          summary: 'Why the same “success rate” can vary so widely — and what to ask before trusting a number.',
          sections: [
            { h: 'First, which success rate is it?', list: ['Clinical pregnancy rate: a gestational sac or fetal heartbeat is confirmed.', 'Live birth rate: a live-born baby results — the more meaningful outcome.', 'Per cycle, per transfer or cumulative live birth: different denominators cannot be compared directly.', 'Fresh versus frozen, own eggs versus donor eggs: very different populations.'] },
            { h: 'Always look at age bands', p: 'Female age is among the strongest factors affecting success, with rates under 35 often several times those over 40. A single headline number that hides the age mix has limited value.' },
            { h: 'Three practical rules', list: ['Ask for the definition, denominator, reporting year and data source;', 'Compare only with the same age group and similar patients;', 'Be wary of promises like “guaranteed success” or “first time works” — nothing in medicine is 100%.'] }
          ],
          tip: 'Our institution profiles label the definition and population behind each success-rate figure by source, so you can check them one by one.'
        },
        {
          id: 'preparing-care-abroad', cat: 'decision',
          title: 'Preparing for care abroad: tests, travel and costs',
          summary: 'A practical checklist for records, timing, costs and compliance before travelling for IVF.',
          sections: [
            { h: 'Records and tests', list: ['Basic test results from the past year: hormones, AMH, semen analysis, pelvic ultrasound, surgical and previous cycle records;', 'If any tests need repeating at home, confirm the required items and validity period with the destination clinic in advance;', 'Passport and visa documents, and preparation of records related to the treatment plan.'] },
            { h: 'Travel and timing', p: 'A standard stimulation-and-retrieval cycle usually requires about 10–18 days at the destination; a frozen transfer can be planned remotely first, followed by roughly 7–10 days for lining preparation and transfer. Actual length depends on protocol, monitoring and whether PGT is done. Before departure, confirm follow-up dates, anaesthesia requirements and emergency contact details.' },
            { h: 'What costs include', list: ['Medical fees: tests, stimulation medication, retrieval, culture, PGT, transfer — often itemised;', 'Travel costs: flights, accommodation, local transport and accompaniment;', 'Possible extras: additional cycles, thaw cycles and annual embryo storage fees.'], p: 'Costs vary widely by protocol and clinic; ask for a written breakdown and refund terms before deciding.' },
            { h: 'Compliance checks', p: 'Verify the clinic’s local registration and regulatory status, physicians’ licensing, and local laws where third-party involvement applies. For cross-border reproductive matters, consult a destination-country lawyer and domestic compliance professionals as well.' }
          ],
          tip: 'Before your first trip abroad for treatment, make three checklists — records, budget and itinerary — and it will feel much more manageable.'
        },
        {
          id: 'georgia-surrogacy-ban-2026', cat: 'decision',
          title: 'Georgia’s surrogacy ban: legislative path and source reports',
          summary: 'A timeline from the parliamentary bureau’s submission to the third-reading vote, with first-hand source reports on Georgia’s December 2026 total ban on surrogacy.',
          sections: [
            { h: 'Legislative timeline', list: ['7 December 2026: the parliamentary bureau tabled a legislative package to amend six laws, including the Law on Healthcare and the Criminal Code, to ban surrogacy.', 'The bill passed its first reading with 79 votes; it was sponsored by 18 MPs led by Irakli Kirtskhalia.', '10 December: the third reading passed by 84 votes to 0. The ban applies equally to Georgian citizens and foreigners, and takes effect upon signature by President Mikheil Kavelashvili.'] },
            { h: 'Core provisions and criminal penalties', p: 'The amendments rewrite Article 143 of the Law on Healthcare to prohibit embryo transfer to a surrogate mother and add Article 143⁴ (“Surrogacy”) to the Criminal Code. Agreeing to surrogacy, performing the related medical procedures, recruiting a surrogate, or acting to arrange surrogacy carries 3 to 6 years’ imprisonment; aggravated circumstances—gang action, offences against minors or vulnerable persons, repeat offences, abuse of office, or offences against two or more persons—carry 6 to 8 years, plus up to three years’ deprivation of the right to hold office or conduct an activity. Legal entities face fines, loss of licence or liquidation. The surrogate mother herself bears no criminal responsibility.' },
            { h: 'Transition for existing families', p: 'Embryo transfers under surrogacy agreements signed and notarised before the law takes effect may continue until 1 June 2027. Children conceived or born through surrogacy before that date may still be registered as the intended parents’ children and leave Georgia under the previous rules until 1 April 2028. Other legal relationships formed before the effective date remain governed by the prior law.' },
            { h: 'Rationale and debate', p: 'The explanatory note stresses preventive legal mechanisms to reduce risks to women’s and children’s rights, human trafficking and ethical concerns. It reports that Georgia has 26 agencies offering surrogacy, mainly to foreign citizens; 13,099 children have been born through surrogacy since 2012; 13,618 surrogate mothers were registered from 2012 to October 2026, of whom 8,984 were Georgian citizens; and children taken out of Georgia through surrogacy rose from 404 in 2019 to 2,754 by October 2026, nearly sevenfold. Critics argue for regulation to European standards rather than an outright ban.' }
          ],
          tip: 'This article compiles the legislative process and media reports. Policy is evolving; the specific application is subject to the latest official releases of the Georgian authorities and case-specific legal advice.',
          sourcesTitle: 'First-hand source reports',
          sources: [
            '1tv.ge: parliamentary bureau tables surrogacy ban package: https://1tv.ge/news/parlamentis-biuros-surogaciis-akrdzalvastan-dakavshirebuli-sakanonmdeblo-paketi-waredgina/',
            'Timer.ge: parliament approves surrogacy ban at first reading: https://www.timer.ge/parlamentma-surogaciis-srulad-akrdzalvis-sakanonmdeblo-paketi-pirveli-mosmenith-daamtkica/',
            'JAMnews: surrogacy in Georgia and restrictions on foreigners: https://jam-news.net/ge/surogacia-saqartveloshi/',
            'Interpressnews: parliament approves surrogacy ban at third reading: https://www.interpressnews.ge/ka/article/887316-surogaciis-akrzalvis-shesaxeb-sakanonmdeblo-paketi-parlamentma-mesame-mosmenit-daamtkica/',
            'Civil.ge: parliament passes bill banning surrogacy: https://civil.ge/ka/archives/763839'
          ]
        }
      ]
    },
    policy: {
      eyebrow: 'Global policy overview',
      title: 'Assisted reproduction & surrogacy law by country',
      subtitle: 'A summary of current laws and recent policy changes, to help you understand the legal boundaries before cross-border consultation.',
      note: 'Policies change continuously — always rely on the latest official publications; this page is for information only and is not legal or medical advice. Regulators update their lists of licensed institutions and permitted scope regularly, so before booking please verify that an institution currently holds registration for the technique you need; most clinics work by appointment only, and intake, monitoring, retrieval and transfer slots may differ from regular clinic hours.',
      countLabel: 'countries / regions',
      groups: [
        {
          name: 'Still legally available', tone: 'open',
          desc: 'Relatively open to international clients, but still subject to state/local rules and eligibility conditions.',
          countries: [
            { name: 'United States', summary: 'Legal in many states with no restriction on who may use it, though costs keep rising. Some states have moved to invalidate contracts for citizens of certain "countries of concern", and birthright citizenship rules are being adjusted and litigated.' },
            { name: 'Mexico', summary: 'Legal in some states with no restriction on who may use it; no federal discrimination against foreigners. A few states allow pre-birth parentage orders, most issue them after birth.' },
            { name: 'Ghana', summary: 'The only African country with a clear commercial surrogacy law. No restrictions for foreigners or client groups, but local medical capacity is limited.' },
            { name: 'Armenia', summary: 'Liberalised twice in 2024 and 2025, with no restriction on who may use it. Local surrogates are reserved for citizens, so international clients must use a cross-border surrogate; living and coordination costs are high and documentation procedures are not yet standardised.' }
          ]
        },
        {
          name: 'Tightening or winding down', tone: 'warn', clinicHint: true,
          desc: 'Bans, draft bills or restrictions have been introduced; transition periods and implementing rules remain uncertain.',
          countries: [
            { name: 'Russia', summary: 'Federal Law 538-FZ took effect in December 2022: foreign nationals and stateless persons are barred from surrogacy, the surrogate must be a Russian citizen aged 35+, and children acquire Russian citizenship at birth. Decree 882 (2023) further regulates genetic parentage determination. An exception applies where a Russian citizen is married to a foreign national.' },
            { name: 'Georgia', summary: 'On 10 December 2026 parliament passed a total surrogacy ban in its third reading (84 in favour, 0 against), covering commercial and altruistic surrogacy for citizens and foreigners alike, pending presidential signature. Organising surrogacy carries 3 to 8 years of imprisonment while the surrogate herself is not liable; routine IVF remains allowed. Notarised agreements may proceed with embryo transfer until 1 June 2027, and affected children can be registered under the previous rules until 1 April 2028.' },
            { name: 'Colombia', summary: 'A first reading passed a full ban in November 2026; three further debates and a constitutional review are still required.' },
            { name: 'Kyrgyzstan', summary: 'A bill banning foreigners from commissioning surrogacy was formally submitted to parliament in August 2026 — on the eve of shutdown.' },
            { name: 'Kazakhstan', summary: 'Officially closed following a July 2026 signing; now limited to married citizens.' },
            { name: 'Ukraine', summary: 'A draft restricting foreigners was filed in August 2026 and is under review; not yet passed but progressing.' },
            { name: 'Thailand', summary: 'Foreigners have been barred since 2015. A recent draft, after public consultation, proposes limited access for same-sex citizen couples and certain foreigners (e.g. the surrogate must share a nationality with one intended parent).' },
            { name: 'Cyprus (South)', summary: 'Requires at least one intended parent to be a Cypriot citizen.' },
            { name: 'Cyprus (North)', summary: 'An unregulated grey market; birth documents name the surrogate. The area lacks broad diplomatic recognition, so its documents are often rejected by embassies, making passports or travel documents extremely difficult.' },
            { name: 'Greece', summary: 'A law in force since May 2025 has effectively closed the cross-border route: both the commissioning mother and the surrogate must be legal permanent residents, so short-term visitors no longer qualify.' }
          ]
        },
        {
          name: 'Legal & stay-related risks', tone: 'risk', clinicHint: true,
          desc: 'Unclear legal protection or shifting court positions can lead to missing parentage documents or prolonged stays.',
          countries: [
            { name: 'Argentina', summary: 'The Supreme Court rejected the validity of surrogacy contracts in 2024, and the first criminal case against an agency appeared in May 2026. Some foreign parents remain stranded without birth documents in their own names.' },
            { name: 'Albania', summary: 'No written surrogacy law; the surrogate is the legal mother at birth. Foreigners need a lengthy, uncertain local adoption or parental-rights case — with serious risks of prolonged stay and statelessness.' },
            { name: 'Kenya', summary: 'Similar to Albania: no written surrogacy law, the surrogate is the legal mother, and foreigners must pursue adoption or parental-rights proceedings, with risks of prolonged stay and statelessness.' }
          ]
        },
        {
          name: 'Limited / conditional', tone: 'info',
          desc: 'Open only to residents, altruistic arrangements, or recognition of parentage after overseas surrogacy — generally not to foreigners.',
          countries: [
            { name: 'South Africa', summary: 'Surrogacy is allowed with High Court pre-approval, but at least one intended parent must be permanently resident in South Africa when the agreement is signed; short-term visitors do not qualify.' },
            { name: 'Canada', summary: 'Altruistic surrogacy is allowed with no nationality or group restrictions, but matching with a surrogate often takes years.' },
            { name: 'Denmark', summary: 'Limited to altruistic surrogacy for residents, or recognition of parentage for citizens after surrogacy abroad.' },
            { name: 'New Zealand', summary: 'Limited to altruistic surrogacy for residents, or recognition of parentage for citizens after surrogacy abroad.' },
            { name: 'Ireland', summary: 'Limited to altruistic surrogacy for residents, or recognition of parentage for citizens after surrogacy abroad.' },
            { name: 'Taiwan, China', summary: 'Limited to altruistic surrogacy for local residents, or recognition of parentage for local residents after surrogacy abroad.' },
            { name: 'Hong Kong, China', summary: 'The Human Reproductive Technology Ordinance prohibits commercial surrogacy. Only married couples may make non-commercial altruistic arrangements; legal parentage requires a parental order from a Hong Kong court within six months of birth, with domicile or close-connection requirements.' }
          ]
        },
        {
          name: 'Explicitly prohibited', tone: 'risk',
          desc: 'Law or regulation prohibits surrogacy in any form; assisted reproduction is available only at licensed medical institutions.',
          countries: [
            { name: 'Mainland China', summary: 'The Measures for the Administration of Human Assisted Reproductive Technology state that medical institutions and their staff must not perform surrogacy in any form. IVF and other assisted-reproduction treatments may be carried out lawfully at appropriately licensed institutions.' },
            { name: 'Japan', summary: 'Law and professional rules prohibit commercial surrogacy, and third-party egg or sperm donation is undertaken only at approved institutions after strict ethical review. Since April 2022 part of infertility treatment, including IVF and ICSI, has been covered by public health insurance, with caps on female age and on the cumulative number of embryo transfers, and must be provided at registered institutions.' }
          ]
        }
      ],
      policyFocus: [{
        badge: 'Russia legal update',
        title: 'Surrogacy Law in Russia: The 2022–2023 Reform',
        lead: 'Based on published Russian federal legal texts and official commentary, this section focuses on the restrictions on surrogacy for overseas intended parents introduced from late 2022, to help you understand the legal boundaries before cross-border consultation. Always rely on the latest official Russian publications; this is not legal advice.',
        sections: [
          { h: '1. The core ban: Federal Law No. 538-FZ', p: 'On 19 December 2022 the President of Russia signed Federal Law No. 538-FZ "On Amendments to Certain Legislative Acts of the Russian Federation", effective from the date of publication and officially published in Rossiyskaya Gazeta on 22 December. Passed by the State Duma on 8 December and approved by the Federation Council on 14 December, it amended four statutes: the Family Code, the Law on Civil Status Acts, the Citizenship Law, and the Fundamentals of Citizens’ Health Protection. The most notable change: foreign citizens and stateless persons are prohibited from using surrogacy in Russia; only Russian citizens may act as surrogate mothers; and children born through surrogacy in Russia acquire Russian citizenship at birth. The law also states that the right to use assisted reproductive technology in the form of surrogacy does not apply to unmarried men and women.' },
          { h: '2. Exceptions and parentage', p: 'According to the official commentary, the surrogacy ban does not apply where a Russian citizen is married to a foreign citizen or a stateless person. Parentage registration, however, is tightened: a person who gave written consent to embryo implantation may be registered as a parent only with the surrogate mother’s consent, including when registering the child’s parents in the birth register. Where a spouse has died, where Russian citizenship is terminated on grounds set out in Federal Law No. 62-FZ of 31 May 2002, or where a decision granting Russian citizenship is revoked, the surrogate’s consent is still required. If the marriage was dissolved or annulled at the time of birth registration (except in the case of a spouse’s death), registration as a parent additionally requires a court ruling, and the court must not find that the marriage was entered into for a surrogacy agreement rather than to form a family — otherwise the court shall recognise the lawful spouse whose rights were infringed as the parent. This commentary was prepared by senior prosecutor G.B. Kasharina of the Moscow Region Prosecutor’s Office.' },
          { h: '3. Implementing rules: Government Decree No. 882', p: 'On 31 May 2023 the Government of the Russian Federation adopted Decree No. 882 approving the Rules for Determining Intended Parents as the Genetic Mother and Genetic Father, and a Single Woman as the Genetic Mother, effective 1 September 2023. The rules require confirmation of the genetic relationship between the reproductive cells or embryos used for fertilisation and the intended parents, plus postnatal molecular genetic testing of the child born to the surrogate. An accredited medical institution issues a certificate stating the parties’ identity, the dates and locations of gamete collection or embryo transfer, the medical staff and institution details; testing requires the informed consent of the surrogate and all parties. Infant biological samples must be collected at the birth facility and transferred directly for testing, and must not be handed to the surrogate, intended parents or single woman. A medical report is issued in three copies: one to the intended parents or single woman, one retained by the testing institution, and one sent to the birth institution.' },
          { h: '4. Transitional rules and practical notes', p: 'Law No. 538-FZ includes transitional provisions: where the surrogate mother was already pregnant under a qualifying agreement on the law’s effective date, the new mandatory conditions on marriage and Russian citizenship do not apply; the citizenship-at-birth provision likewise applies to children already conceived or born under such agreements. In practice, note that since late 2022 foreign citizens have essentially been unable to use surrogacy lawfully in Russia; the surrogate must be a Russian citizen aged at least 35, and intended parents or a single woman must also be Russian citizens, with a narrow exception for a Russian citizen married to a foreign national. Decree No. 882 further strengthens parentage determination through genetic testing and medical documentation.' }
        ],
        sourcesTitle: 'Sources',
        sources: [
          'Legal commentary, Moscow Region Prosecutor’s Office (G.B. Kasharina): https://epp.genproc.gov.ru/ru/proc_50/activity/legal-education/explain/e474156/',
          'Full text of Federal Law No. 538-FZ, Rossiyskaya Gazeta: https://rg.ru/documents/2022/12/22/document-federalnyj-zakon-538.html',
          'Government Decree No. 882, garant.ru: https://www.garant.ru/products/ipo/prime/doc/406872600/'
        ],
        note: 'The above is a summary of publicly available laws and regulations. Policies change over time; the specific application is subject to the latest official publications of the Russian authorities and case-specific legal advice.'
      },
        {
          badge: 'Georgia legal update',
          title: 'Georgia surrogacy law review (December 2026 total ban)',
          lead: 'The following is compiled from Georgian parliamentary legislative information and influential local media. It reviews how a destination known for lawful commercial surrogacy since 1997 moved rapidly to a total ban between November and December 2026, to help you understand the legal boundaries before cross-border consultation. Content is subject to the latest official Georgian publications and does not constitute legal advice.',
          sections: [
            { h: 'I. Legislative path: from a permissive hub to a total ban', p: 'Since 1997, Article 143 of Georgia’s Law on Healthcare allowed eligible heterosexual married couples to have a child through gestational commercial surrogacy. After the 2022 Russia–Ukraine conflict, many international surrogacy agencies relocated to Tbilisi and the market expanded sharply; a 2023 draft by the then prime minister to bar foreigners failed to pass. On 22 November 2026, the parliamentary majority leader of the ruling party, Irakli Kirtskhalia, announced a push for a total ban after consulting the Georgian Orthodox Patriarchate. A legislative package was tabled on 7 December, cleared its first reading with 79 votes in favour, and passed its third reading on 10 December by 84 votes to 0, pending signature by President Mikheil Kavelashvili.' },
            { h: 'II. Core provisions and criminal penalties', p: 'The amendments revise the Law on Healthcare, the Criminal Code, and laws on migration, foreigners and civil registration. The new law bans both commercial and altruistic surrogacy and applies equally to Georgian citizens and foreigners. The Criminal Code makes organising or assisting surrogacy, recruiting surrogate mothers and performing related medical procedures criminal offences, punishable by 3 to 6 years of imprisonment, or 6 to 8 years with aggravating circumstances. Clinics and agencies involved face fines, closure or liquidation, while the surrogate mother herself bears no criminal liability. Routine in vitro fertilisation (IVF) as an infertility treatment remains allowed but will be subject to tighter government oversight.' },
            { h: 'III. Transitional arrangements for existing families', p: 'To limit the impact on families already in the process, the law sets clear transitional terms: medical institutions may still perform embryo transfer under notarised surrogacy agreements signed before the law takes effect until 1 June 2027; children conceived or born through surrogacy before 1 June 2027 may still be registered under the previous rules until 1 April 2028, with the intended parents listed as legal parents and able to leave Georgia with the child.' },
            { h: 'IV. Drivers and controversy', p: 'The government and health authorities cited risks of human trafficking, exploitation of women and children’s rights linked to the unchecked surrogacy industry. Official figures show births through surrogacy rising from about 300 in 2021 to over 1,100 in 2023, with more than 3,000 expected in 2026 (13,618 surrogate mothers recorded between 2012 and October 2026), and roughly 98% of clients being foreigners. The Orthodox Church welcomed the ban, while parts of the medical community and civil groups criticised the lack of thorough public consultation and expert review, arguing for regulation to European standards rather than a blanket prohibition.' }
          ],
          sourcesTitle: 'Sources',
          sources: [
            'Parliament of Georgia — legislative background news: https://www.parliament.ge/en/media/news/zaza-lominadze-israelis-sagangebo-da-sruluflebian-elchs-shekhvda',
            'JAMnews — Georgia plans to ban surrogacy and the backlash: https://jam-news.net/my-last-hope-has-died-georgia-plans-to-ban-surrogacy-prompting-backlash/',
            'JAMnews — historical investigation of surrogacy in Georgia: https://jam-news.net/surrogacy-in-georgia/',
            'The Straits Times / Reuters — Georgian lawmakers vote to ban surrogacy: https://www.straitstimes.com/world/europe/georgian-lawmakers-vote-to-ban-surrogacy',
            'VivaFert — third-reading vote, penalties and transitional deadlines (citing Georgia Today and OCCRP): https://vivafert.com/georgia-surrogacy-ban/'
          ],
          
          readMore: { text: 'Read the legislative timeline and first-hand reports →', href: '/en/knowledge/georgia-surrogacy-ban-2026' },
          note: 'The above compiles public legislative information and media reports. Georgian policy is subject to change; specific application depends on the latest official publications by Georgian authorities and case-specific legal advice.'
        }
      ],
      ivfTable: {
        title: 'IVF access & gamete donation quick reference',
        subtitle: 'Covers only access to conventional IVF and the rules on gamete donation; whether surrogacy is lawful is governed by the groups above (updated to 2026).',
        headers: ['Country / region', 'Marriage requirement for IVF', 'Sperm / egg donation', 'Regulator'],
        rows: [
            ['Japan', 'Legally married couples and qualifying de facto partners', 'Restricted: only at approved institutions after ethical review; commercial trade prohibited', 'Ministry of Health, Labour and Welfare / JSOG'],
            ['Mainland China', 'Legally married couples only', 'Sperm only from state-approved sperm banks; eggs only from surplus oocytes from ART; commercial trade prohibited', 'National Health Commission (NHC)'],
            ['Hong Kong, China', 'Legally married couples only (single women may freeze eggs, but must be married to use them)', 'Lawful; commercial trade and non-medical sex selection prohibited', 'Council on Human Reproductive Technology (CHRT)'],
            ['Taiwan, China', 'Currently limited to legally married heterosexual couples (reform to include single women and same-sex couples is still under review)', 'Lawful; strictly unpaid, anonymous and non-directed', 'Taiwan, China health authority (HPA)'],
            ['United States', 'No marriage requirement (married, single and LGBTQ+ patients accepted)', 'Lawful; compensation allowed, subject to FDA screening rules', 'FDA / CDC / ASRM / SART'],
            ['Canada', 'No marriage requirement', 'Lawful; altruistic only, reasonable expenses reimbursed, commercial payment prohibited', 'Health Canada'],
            ['Thailand', 'Legally married couples only', 'Lawful, subject to limits on numbers and on kinship / anonymity rules', 'Department of Health Service Support (DHSS)'],
            ['Kazakhstan', 'Married couples and single women', 'Lawful (anonymous or non-anonymous)', 'Ministry of Health of Kazakhstan'],
            ['Kyrgyzstan', 'Married couples and single individuals', 'Lawful', 'Ministry of Health of Kyrgyzstan'],
            ['Georgia', 'Routine IVF remains allowed under tighter oversight; a total ban on commercial and altruistic surrogacy was passed in December 2026 (pending presidential signature) for citizens and foreigners alike', 'Lawful for routine IVF only; surrogacy banned', 'Ministry of Labour, Health and Social Affairs of Georgia'],
            ['Russia', 'Russian citizens only: married couples or single women (surrogate must be Russian and aged 35+); foreign nationals and stateless persons barred from surrogacy', 'Lawful, citizens only', 'Russian Ministry of Health (323-FZ as amended by 538-FZ)'],
            ['Armenia', 'Married couples and single individuals', 'Lawful', 'Ministry of Health of Armenia'],
            ['Ukraine', 'Married couples and single women', 'Lawful', 'Ministry of Health (MOH)'],
            ['Greece', 'Married or cohabiting partners and single women (female age limit 54)', 'Lawful (mostly anonymous)', 'Hellenic National Authority of Assisted Reproduction'],
            ['Cyprus (South / North)', 'South: married, partnered or single (age limit 50); North is more permissive', 'Lawful (anonymous)', 'Ministry of Health of Cyprus (two different regimes)'],
            ['Albania', 'Married or cohabiting partners and single women', 'Lawful (anonymous)', 'Ministry of Health and Social Protection of Albania'],
            ['Mexico', 'No marriage requirement', 'Lawful; reasonable compensation allowed', 'COFEPRIS'],
            ['Colombia', 'No marriage requirement', 'Lawful', 'Ministry of Health / REDLARA'],
            ['Argentina', 'No marriage requirement', 'Lawful (adult children may in certain cases request donor identity)', 'Ministry of Health / INCUCAI'],
            ['Ghana', 'Married or partnered couples and single individuals', 'Lawful', 'Ministry of Health / HeFRA']
        ],
        note: 'Compiled from public sources for reference only. Rules change — before booking, check the local regulator and the institution’s official disclosures, including whether it currently holds registration for the specific technique you need.'
      }
    },
    faqPreview: {
      eyebrow: 'FAQ',
      title: 'Questions you may be asking',
      more: 'See all questions',
      items: [
        { q: 'Is the initial consultation free?', a: 'Yes, completely free. Your consultant offers general guidance based on your situation. Fees only apply if you choose to move forward with a service.' },
        { q: 'How soon will I hear back?', a: 'Usually within 2–4 hours on working days, or the next working morning for weekend inquiries. For urgent needs, reach us on instant messaging.' },
        { q: 'Which countries do you cover?', a: 'The clinic directory now covers 21 countries and regions, including Japan, the United States, Thailand, Canada, Mainland China, Hong Kong, China; Taiwan, China; Georgia, Kazakhstan, Kyrgyzstan, Ukraine, Greece, Cyprus, Albania, Mexico, Colombia, Argentina and Ghana, and we keep adding more. See the clinic directory for details.' },
        { q: 'Is my personal information safe?', a: 'Yes. We follow a strict privacy policy and never sell or disclose your information to third parties.' }
      ]
    },
    cta: {
      title: 'Ready to begin?',
      subtitle: 'Share your needs and let a consultant clarify your next step. The first conversation is free.',
      primary: 'Book a free consultation',
      secondary: 'Copy WeChat ID: kevin19529'
    },
    footer: {
      tagline: 'Clear, trusted and human guidance for fertility care abroad.',
      columns: [
        { title: 'Explore', links: [{ t: 'Clinic Directory', h: '/clinics' }, { t: 'Treatments', h: '/services' }, { t: 'Knowledge', h: '/knowledge' }, { t: 'Policy Guide', h: '/policy' }] },
        { title: 'Support', links: [{ t: 'FAQ', h: '/faq' }, { t: 'Privacy Policy', h: '/privacy' }, { t: 'About Us', h: '/about' }, { t: 'Contact', h: '/contact' }] }
      ],
      contactTitle: 'Talk to a consultant',
      contactLines: ['Email: contact@ivfnav.com', 'WeChat / WhatsApp', 'Mon–Fri 9:00–20:00 (GMT+8)'],
      copyright: '© 2026 IVFNAV. All rights reserved.',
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
      countryGroupListed: 'With published profiles',
      countryGroupPending: 'No institutions listed yet',
      pendingEmpty: 'Institution profiles for this country / region are still being prepared. You can review the local policy overview first, or send a consultation request and let an advisor verify for you.',
      pendingPolicy: 'View policy overview',
      pendingContact: 'Request a consultation',
      card: { view: 'Clinic details', compare: 'Save to compare', contact: 'Ask about this institution' },
      note: 'Profiles marked (Sample) illustrate the field structure only and do not represent real institutions; profiles marked as public-source dossiers are compiled from the institution\'s official website with a verification date. All other directory entries are compiled from public sources and have not been verified one by one — address, hours and scope of practice may change, so check the institution\'s official site and the local regulator before booking.'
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
      storyTitle: 'Why we built IVFNAV',
      story: [
        'Many people first hear the word “IVF” after months or years of failed pregnancy tests. Long-term infertility, abnormal results, age pressure, or a doctor saying “you might consider assisted reproduction” — the confusion, self-blame and exhaustion of that moment is one we know first-hand.',
        'Then comes the overwhelm: stimulation, retrieval, blastocysts, PGT — a language of its own, contradictory advice online, and costs quoted anywhere from thousands to tens of thousands, with no clear idea of whom to trust.',
        'IVFNAV was started by people who have walked this road. The mistakes we made and the facts we checked became verifiable information and plain explanations, with costs and steps stated up front — no exaggeration, no avoidance, and company along the way.'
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
        { name: 'Ms. Zhao', role: 'Senior Fertility Consultant', credential: 'Graduated from Tongji Medical College of Huazhong University of Science and Technology, with 10 years of clinical work in a reproductive centre.', desc: '8 years of experience, specializing in US and Thailand treatment planning.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' },
        { name: 'Ms. Wang', role: 'Patient Coordinator', credential: 'Graduated from Peking University Health Science Center, with 15 years of clinical work in reproductive medicine.', desc: 'Supports communication and bookings, familiar with Japan and Malaysia.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' },
        { name: 'Mr. Li', role: 'Treatment Assessment Consultant', credential: 'Graduated from Peking University Health Science Center, with 15 years of clinical work in reproductive medicine.', desc: 'Focuses on result interpretation and treatment path comparison.', hours: 'Mon–Fri 9:00–20:00', holiday: 'Holidays 10:00–18:00' }
      ],
      consultService: {
        title: 'Consultant service hours & contact',
        workday: 'Mon–Fri 9:00–20:00 (GMT+8)',
        holiday: 'Holidays 10:00–18:00 (GMT+8)',
        response: 'Inquiries sent on working days are usually replied to within 2–4 hours; weekend inquiries are answered the next working morning.',
        urgent: 'For urgent needs, contact us directly via WeChat or WhatsApp.',
        channels: 'Email contact@ivfnav.com · WeChat / WhatsApp',
        note: 'The consultant identities, credentials and service hours above are samples. Replace them with real, verifiable information before launch.'
      },
      numberTitle: 'By the numbers',
      numbers: [
        { value: '120+', label: 'Partner clinics' },
        { value: '21', label: 'Countries / regions' },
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
        { icon: 'message', title: 'Support at every step', desc: 'A dedicated advisor follows up on communication and bookings from consultation through treatment.' }
      ],
      directTitle: 'Contact us directly',
      directSubtitle: 'Choose whatever works best for you — we’ll reply as soon as we can.',
      channels: [
        { icon: 'mail', name: 'Email', value: 'contact@ivfnav.com', href: 'mailto:contact@ivfnav.com', action: 'Send email' },
        { icon: 'message', name: 'WeChat', value: 'kevin19529', href: '#', action: 'Copy ID', copy: 'kevin19529' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: 'Start chat' },
      ],
      formTitle: 'Book a free consultation',
      formSubtitle: 'Fields marked * are required. Your details are only visible to your consultant.',
      form: {
        name: 'Name *', namePh: 'How should we call you?',
        email: 'Email', emailPh: 'name@example.com',
        phone: 'Phone / messaging account *', phonePh: 'Phone number or WeChat / WhatsApp ID',
        channel: 'Preferred contact channel',
        channelOptions: ['WeChat', 'WhatsApp', 'Email', 'Phone call'],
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
          { q: 'Which countries do you cover?', a: 'The clinic directory now covers 21 countries and regions, including Japan, the United States, Thailand, Canada, Mainland China, Hong Kong, China; Taiwan, China; Georgia, Kazakhstan, Kyrgyzstan, Ukraine, Greece, Cyprus, Albania, Mexico, Colombia, Argentina and Ghana, and we keep adding more. See the clinic directory for details.' },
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
      intro: 'This policy explains how IVFNAV (“we”) collect, use and protect your personal information. By using this site you understand and agree to this policy.',
      sections: [
        { title: '1. Information we collect', body: 'When you submit a consultation form or contact us via messaging, we may collect your name, email, phone number, messaging account, selected topics and any details you choose to share. We may also collect basic usage statistics to improve the site.' },
        { title: '2. How we use it', body: 'Your information is used only to respond to inquiries, provide clinic and treatment information, arrange consultant calls and improve our services. We do not use it for unrelated purposes.' },
        { title: '3. Sharing', body: 'We do not sell, rent or disclose your information. To deliver a service you request, we may share necessary details with the relevant clinic or consultant with your authorization, under equivalent confidentiality obligations.' },
        { title: '4. Data protection', body: 'We apply reasonable technical and organizational measures to protect your information against unauthorized access, disclosure or loss. However, no online environment can guarantee absolute security.' },
        { title: '5. Your rights', body: 'You may request access, correction or deletion of your personal information, or withdraw consent at any time. Write to contact@ivfnav.com and we will respond within a reasonable period.' },
        { title: '6. Third-party links', body: 'This site may link to third-party websites or services. We are not responsible for their privacy practices and encourage you to review their policies.' },
        { title: '7. Disclaimer', body: 'Content on this site is for informational purposes only and is not medical diagnosis or treatment advice. Always consult a qualified physician.' },
        { title: '8. Updates', body: 'We may update this policy from time to time. The revised version will be posted here with an updated date.' }
      ],
      contactTitle: 'Contact us',
      contactText: 'Questions about this policy? Email contact@ivfnav.com.'
    },
    formExtra: {
      copied: 'Copied to clipboard',
      selectAtLeastOne: 'Please select at least one topic.',
      submitNote: 'After submission, a consultant will reply by email or through the contact details you provided within 2–4 hours. Your information is used only for this consultation.',
      sendFailed: 'Sending failed. Please check your connection and try again, or email us directly.'
    },
    notFound: { title: 'Page not found', text: 'The page you were looking for doesn’t exist or has moved.', button: 'Back to home' }
  },

  es: {
    meta: {
      title: 'IVFNAV | Directorio de clínicas de FIV y consulta gratuita',
      description: 'IVFNAV te conecta con clínicas de fertilidad verificadas en todo el mundo, comparaciones claras de tratamientos y consultas gratuitas uno a uno.'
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
      knowledge: 'Educación',
      policy: 'Guía legal',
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
      trust: ['Información clara', 'Privacidad estricta', 'Respuesta en 24 horas'],
      cardTop: 'Un equipo en el que puedes confiar',
      cardTitle: 'Cada historia feliz comienza\ncon una conversación sincera',
      cardText: 'Desde tu primera evaluación hasta tu llegada al extranjero, caminamos contigo.',
      cardBadge: 'Asesor dedicado 1 a 1'
    },
    stats: [
      { value: '120+', label: 'Clínicas asociadas' },
      { value: '21', label: 'Países y regiones' },
      { value: '24h', label: 'Respuesta del asesor' },
      { value: '4.9', label: 'Valoración / 5' }
    ],
    destinations: {
      eyebrow: 'Destinos populares',
      title: 'Conectado con la mejor atención reproductiva del mundo',
      subtitle: 'Cada país difiere en normativa, experiencia y coste. Te ayudamos a encontrar el mejor lugar para empezar.',
      items: [
        { country: 'China continental', en: '中国大陆', desc: 'Los centros autorizados pueden practicar reproducción asistida; toda forma de subrogación está expresamente prohibida.', tags: ['Centros autorizados', 'Subrogación prohibida'], v: 'cn' },
        { country: 'Estados Unidos', en: '美国', desc: 'Tecnología líder con laboratorios y cribado genético consolidados.', tags: ['Tecnología avanzada', 'Cribado PGT'], v: 'us' },
        { country: 'Japón', en: '日本', desc: 'Atención precisa y procesos rigurosos para una experiencia cómoda.', tags: ['Atención precisa', 'Cercanía'], v: 'jp' },
        { country: 'Rusia', en: '俄罗斯', desc: 'Sistemas de laboratorio consolidados con servicios de pruebas genéticas.', tags: ['Info. de clínicas', 'Verificación'], v: 'ru' },
        { country: 'Georgia', en: '格鲁吉亚', desc: 'Servicios para pacientes internacionales en crecimiento; verifica el marco legal.', tags: ['Pacientes internacionales', 'Verificación'], v: 'ge' },
        { country: 'Tailandia', en: '泰国', desc: 'Buena relación calidad-precio, procesos consolidados e información transparente.', tags: ['Buena relación', 'Proceso claro'], v: 'th' },
        { country: 'Malasia', en: '马来西亚', desc: 'Marco normativo claro y costes más accesibles.', tags: ['Normas claras', 'Presupuesto'], v: 'my' },
        { country: 'Kirguistán', en: '吉尔吉斯斯坦', desc: 'Verifica la licencia del Ministerio de Salud y el estatus legal de la reproducción de terceros.', tags: ['Verificación de licencia', 'Notas legales'], v: 'kg' },
        { country: 'Colombia', en: '哥伦比亚', desc: 'Destino clave en Latinoamérica; verifica el registro de la clínica y la normativa.', tags: ['Verificación', 'Notas legales'], v: 'co' },
        { country: 'México', en: '墨西哥', desc: 'Cerca de Norteamérica; verifica las credenciales y la legislación aplicable.', tags: ['Verificación', 'Practicidad'], v: 'mx' },
        { country: 'Hong Kong, China', en: '中国香港', desc: 'Cerca de China continental; la reproducción asistida y la subrogación se rigen por la Ordenanza de Tecnología de Reproducción Humana.', tags: ['Normas claras', 'Cercanía'], v: 'hk' },
        { country: 'Taiwán, China', en: '中国台湾', desc: 'Recursos sanitarios sólidos; verifica la normativa local y las credenciales de la clínica.', tags: ['Verificación', 'Notas legales'], v: 'tw' },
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
      eyebrow: 'Por qué IVFNAV',
      title: 'Más que un directorio: caminamos contigo',
      items: [
        { icon: 'shield', title: 'Selección rigurosa', desc: 'Cada clínica asociada se verifica por credenciales, estándares de laboratorio y opiniones de pacientes.' },
        { icon: 'message', title: 'Acompañamiento en cada paso', desc: 'Desde la primera consulta hasta la cita en el extranjero, un asesor dedicado hace seguimiento de la comunicación y las reservas.' },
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
      items: [
        { quote: 'El asesor presentó las opciones de varios países con mucha claridad. Por fin supimos por dónde empezar.', name: 'Sra. L', detail: 'Consulta de FIV en EE. UU. · 2025' },
        { quote: 'Alguien hizo seguimiento de cada paso y nos sentimos mucho más tranquilos.', name: 'Sr. W', detail: 'Acompañamiento en Tailandia · 2025' },
        { quote: 'Respetaron nuestra privacidad y respondieron cada pregunta con paciencia. Lo recomendamos a amigos.', name: 'Sra. Z', detail: 'Consulta de crioconservación · 2026' }
      ]
    },
    knowledge: {
      eyebrow: 'Educación',
      title: 'Educación para pacientes: reproducción asistida explicada',
      subtitle: 'Explicaciones claras y prudentes sobre FIV, cribado genético, preservación de la fertilidad y preparación para tratarse en el extranjero, para que llegues a la consulta con nociones básicas.',
      disclaimer: 'El contenido siguiente es educación sanitaria e información de referencia; no sustituye la valoración presencial, el diagnóstico ni las recomendaciones individualizadas de un médico. Las decisiones de tratamiento deben seguir siempre la evaluación de una clínica cualificada y un facultativo con licencia.',
      allLabel: 'Todos',
      expandLabel: 'Leer artículo completo',
      collapseLabel: 'Contraer',
      tipLabel: 'Idea clave',
      ctaTitle: '¿Aún tienes dudas?',
      ctaText: 'Cada situación personal es distinta; la educación solo te da un marco. Comparte tus resultados con un asesor para ordenar qué preguntar a tu médico.',
      ctaPrimary: 'Consultar a un asesor gratis',
      ctaSecondary: 'Ver opciones de tratamiento',
      categories: [
        { key: 'basics', name: 'Conceptos básicos' },
        { key: 'process', name: 'Proceso de tratamiento' },
        { key: 'genetics', name: 'Cribado genético' },
        { key: 'preserve', name: 'Preservación de la fertilidad' },
        { key: 'decision', name: 'Preparación y decisiones' }
      ],
      items: [
        {
          id: 'what-is-infertility', cat: 'basics',
          title: '¿Qué es la infertilidad y cuándo conviene consultar al especialista?',
          summary: 'Cuánto tiempo intentarlo antes de hacerse pruebas y cómo influyen la edad y los antecedentes.',
          sections: [
            { h: 'Cómo se define la infertilidad', p: 'En términos médicos, la infertilidad suele definirse como no lograr un embarazo tras 12 meses de relaciones regulares sin protección. En mujeres de 35 años o más se recomienda valoración tras 6 meses de intentos; a partir de los 40, o si hay menstruaciones irregulares, cirugía pélvica o tratamiento oncológico previo, es razonable consultar a un especialista en reproducción antes o al inicio del intento.' },
            { h: 'Las causas suelen implicar a ambos miembros', list: ['Factores femeninos: trastornos de la ovulación (como el SOP), trompas obstruidas o con adherencias, endometriosis, factores uterinos y cervicales.', 'Factores masculinos: recuento bajo, movilidad o morfología alteradas, varicocele, problemas eyaculatorios o de transporte espermático.', 'Combinados o sin causa aparente: factores genéticos, inmunológicos y casos que aún no se pueden explicar.'] },
            { h: 'Qué suele incluir la primera visita', p: 'El médico revisa los antecedentes menstruales, reproductivos, quirúrgicos y farmacológicos, y solicita pruebas básicas: hormonas, AMH, ecografía pélvica y permeabilidad de las trompas en la mujer; seminograma en el hombre. Las pruebas buscan la causa, no significan automáticamente entrar en FIV.' }
          ],
          tip: 'La infertilidad debe valorarse en los dos miembros de la pareja; estudiar solo a uno suele dejar fuera información clave.'
        },
        {
          id: 'what-is-ivf', cat: 'basics',
          title: '¿Qué es la FIV? Diferencias entre primera, segunda y tercera generación',
          summary: 'Cómo funciona la fecundación in vitro y qué resuelven la FIV, la ICSI y el PGT.',
          sections: [
            { h: 'Principio básico', p: 'La FIV (fecundación in vitro y transferencia de embriones) consiste en obtener óvulos y esperma, fecundarlos y cultivarlos como embriones en el laboratorio y transferirlos después al útero. Evita la captación del óvulo por las trompas y la unión natural de gametos, pero el embrión sigue necesitando implantar y desarrollarse en el útero.' },
            { h: 'Las “generaciones” no son una mejora progresiva', list: ['Primera generación (FIV convencional): el óvulo y el esperma se unen de forma natural en un plato; se usa sobre todo en factores tubáricos, trastornos de ovulación y endometriosis.', 'Segunda generación (ICSI): se inyecta un espermatozoide en el óvulo; indicada sobre todo en recuento muy bajo, movilidad débil o morfología anormal, o fallo previo de fecundación.', 'Tercera generación (PGT): prueba genética de los embriones antes de la transferencia; para alteraciones cromosómicas, portadores de enfermedades monogénicas o casos concretos de fallo repetido, y requiere indicación médica clara.'] },
            { h: 'Cómo se elige', p: 'La técnica depende de la causa, la edad, los tratamientos previos y el riesgo genético, y la decide un especialista en reproducción. Más generación no significa mejor, y no todo el mundo necesita ICSI ni PGT.' }
          ],
          tip: 'Entiende las “generaciones” como herramientas distintas para problemas distintos, no como el modelo más nuevo de un teléfono.'
        },
        {
          id: 'iui-vs-ivf', cat: 'basics',
          title: 'IAU o FIV: cómo elegir',
          summary: 'Diferencias entre dos tratamientos habituales de fertilidad, a quién convienen y cómo cambia el proceso.',
          sections: [
            { h: 'Qué es la inseminación artificial (IAU)', p: 'La inseminación intrauterina coloca esperma procesado directamente en el útero, de modo que la fecundación sigue ocurriendo dentro del cuerpo, en la trompa. Se parece más a la concepción natural, con menor intervención y coste, y conviene cuando al menos una trompa está permeable, la ovulación es básicamente normal y el semen tiene alteraciones leves.' },
            { h: 'Cuándo la FIV tiene ventaja', p: 'La FIV suele ser más directa cuando ambas trompas están obstruidas o gravemente dañadas, el factor masculino es severo, la reserva ovárica es baja, la IAU ha fracasado varias veces o se necesita cribado genético embrionario. El médico también puede proponer dos o tres ciclos de IAU antes de reevaluar.' },
            { h: 'Diferencias clave', list: ['Dónde ocurre la fecundación: en el cuerpo con IAU, en el laboratorio con FIV.', 'Medicación y control: la IAU suele usar fármacos más ligeros; la FIV requiere estimulación con ecografías y hormonas más frecuentes.', 'Alcance: la IAU sirve para casos leves y favorables; la FIV cubre un abanico más amplio.'] }
          ],
          tip: 'Empieza por tres valoraciones — trompas, semen y función ovárica — y después comenta la opción con tu médico.'
        },
        {
          id: 'ivf-cycle-steps', cat: 'process',
          title: '¿Qué etapas tiene un ciclo de FIV?',
          summary: 'Del estudio previo a la prueba de embarazo: el proceso completo y cuánto dura.',
          sections: [
            { h: 'Siete etapas habituales', list: ['① Valoración y pruebas: ambos miembros completan reconocimiento, cribado de infecciones, hormonas y seminograma.', '② Diseño del protocolo: el médico elige la estimulación según edad, reserva ovárica y antecedentes.', '③ Estimulación y seguimiento: unos 8–12 días de medicación con ecografías y hormonas en sangre para ajustar dosis.', '④ Punción folicular y obtención de semen: se administra el fármaco disparador y se punciona unas 34–36 horas después.', '⑤ Fecundación y cultivo: el laboratorio fecunda y cultiva hasta día 3 o blastocisto (día 5–6).', '⑥ Transferencia embrionaria: en fresco o congelado; suele durar solo unos minutos.', '⑦ Soporte lúteo y prueba de embarazo: seguir la medicación y hacer analítica de hCG a los 10–14 días.'] },
            { h: 'Cuánto dura en total', p: 'Desde el inicio de la estimulación hasta la transferencia suelen pasar unas 4–6 semanas, incluyendo el descanso tras la punción y la preparación endometrial. La transferencia de congelados o el PGT alargan los plazos. En tratamientos en el extranjero, parte de las pruebas iniciales suele hacerse en el país de origen.' }
          ],
          tip: 'Los protocolos varían entre centros; lo anterior es una línea temporal general y prevalece el plan de tu médico.'
        },
        {
          id: 'stimulation-and-egg-retrieval', cat: 'process',
          title: 'Estimulación ovárica y punción: proceso, sensaciones y cuidados',
          summary: 'Medicación, control de folículos, disparo y qué implica la punción.',
          sections: [
            { h: 'Qué hace la estimulación', p: 'En un ciclo natural suele madurar un único folículo dominante. La estimulación usa hormonas para desarrollar varios folículos a la vez y obtener más óvulos útiles. La medicación es sobre todo inyectada durante unos 8–12 días, con ecografías y analíticas periódicas para ajustar dosis y momento del disparo.' },
            { h: 'La punción', p: 'Se realiza unas 34–36 horas después del disparo. La mayoría de centros usa punción transvaginal guiada por ecografía con sedación intravenosa; dura unos 10–20 minutos y se suele volver a casa tras unas horas de observación. Distensión leve o manchado durante unos días es habitual.' },
            { h: 'Señales para contactar al médico sin demora', list: ['Distensión progresiva, dolor abdominal marcado, náuseas o vómitos;', 'Diuresis claramente reducida o aumento rápido de peso en poco tiempo;', 'Fiebre o sangrado vaginal mayor que una regla normal.'], p: 'Pueden indicar síndrome de hiperestimulación ovárica (OHSS) u otras complicaciones y requieren atención médica oportuna.' }
          ],
          tip: 'Mantén hidratación y dieta normales, evita ejercicio intenso y relaciones sexuales, y cumple horarios de medicación y visitas.'
        },
        {
          id: 'embryo-culture-and-transfer', cat: 'process',
          title: 'Cultivo embrionario, graduación y transferencia de blastocistos',
          summary: 'Embrión de día 3 frente a blastocisto, cómo leer la graduación y uno o dos embriones.',
          sections: [
            { h: 'Embrión de día 3 frente a blastocisto', p: 'Un embrión de día 3 suele tener 6–8 células; cultivado hasta día 5–6 forma un blastocisto con masa celular interna y trofoectodermo. El blastocisto está más cerca de la fase natural de implantación y facilita la biopsia para PGT, pero no todos llegan a esa etapa: el cultivo también actúa como filtro.' },
            { h: 'Cómo leer la graduación', p: 'El laboratorio clasifica los embriones por número de células, fragmentación, masa celular interna y trofoectodermo. La nota es una observación morfológica y no equivale a normalidad cromosómica: un embrión de buen aspecto puede tener alteraciones que solo el PGT puede valorar.' },
            { h: '¿En fresco o congelado? ¿Cuántos transferir?', p: 'La transferencia en fresco se hace a los pocos días de la punción; la de congelados guarda los embriones y los deshiela cuando el endometrio y las hormonas están listos, con más flexibilidad y tiempo para el PGT. Para reducir riesgos de gemelar y prematuridad, la mayoría de guías prefieren transferir un solo blastocisto; si transferir dos debe decidirlo el médico según edad, calidad embrionaria y antecedentes.' }
          ],
          tip: 'La graduación es solo una dimensión: no te angusties por una letra o un número; pide a tu médico que explique tus embriones en conjunto.'
        },
        {
          id: 'pgt-a-pgt-m-pgt-sr', cat: 'genetics',
          title: 'PGT-A, PGT-M y PGT-SR: ¿en qué se diferencian?',
          summary: 'Qué analiza cada prueba genética preimplantacional, a quién conviene y qué puede y no puede decirte.',
          sections: [
            { h: 'Cada prueba responde a una pregunta distinta', list: ['PGT-A (cribado de aneuploidías): revisa si el número de cromosomas del embrión es normal — cromosomas de más o de menos —; sobre todo en edad materna avanzada, fallo repetido de implantación o aborto recurrente.', 'PGT-M (enfermedades monogénicas): para enfermedades hereditarias de un solo gen conocidas, como talasemia o atrofia muscular espinal (AME), comprueba si el embrión porta la variante causante.', 'PGT-SR (reordenamientos estructurales): cuando uno o ambos miembros llevan una translocación equilibrada o inversión, valora si la estructura cromosómica del embrión está equilibrada.'] },
            { h: 'Cómo se hace', p: 'Cuando el embrión alcanza el estadio de blastocisto se suelen tomar unas pocas células del trofoectodermo mientras el embrión se congela. Los resultados ayudan a priorizar embriones aptos para transferencia.' },
            { h: 'Los límites de la prueba', p: 'El PGT no es una “selección de bebés perfectos” ni garantiza salud: no descarta todas las enfermedades genéticas, malformaciones o enfermedades poligénicas; pueden aparecer resultados en mosaico que requieren consejo genético; a veces hay demasiado pocas células para obtener resultado. Si hacerlo y cuál elegir lo deciden los especialistas en reproducción y consejo genético según tus antecedentes.' }
          ],
          tip: 'Si en la familia hay una enfermedad hereditaria clara, consulta a genética antes de buscar embarazo o iniciar un ciclo.'
        },
        {
          id: 'egg-freezing', cat: 'preserve',
          title: 'Congelación de óvulos: para quién, proceso y puntos clave',
          summary: 'Quién puede planteárselo, cómo funciona y qué saber sobre la desvitrificación y el uso posterior.',
          sections: [
            { h: 'Quién puede planteárselo', p: 'Suele plantearse al retrasar la maternidad, ante tratamientos oncológicos o autoinmunes que puedan dañar la función ovárica, con antecedentes familiares de insuficiencia ovárica prematura o si las pruebas sugieren reserva ovárica baja. A menor edad suelen obtenerse y congelarse más óvulos por ciclo, pero eso no garantiza un embarazo futuro.' },
            { h: 'Proceso y duración', p: 'La primera parte se parece a la FIV: valoración → estimulación → punción → vitrificación (congelación ultrarrápida). Un ciclo dura unas 2–4 semanas y a veces se realizan dos o tres ciclos para acumular óvulos. La duración del almacenamiento, renovaciones y destino final dependen de la normativa local y del contrato con el centro.' },
            { h: 'Desvitrificación y uso posterior', p: 'Cuando se necesitan, los óvulos se desvitrifican, se fecundan mediante ICSI y se cultivan hasta embriones antes de transferirlos. La vitrificación está bien establecida, pero la supervivencia al deshielo y la proporción de óvulos que forman embriones útiles dependen de la edad y la calidad del óvulo al congelarlo: conviene valorarlo con realismo.' }
          ],
          tip: 'Congelar óvulos guarda una oportunidad, no asegura un resultado; hazte antes AMH y recuento de folículos y decide si merece la pena.'
        },
        {
          id: 'reading-success-rates', cat: 'decision',
          title: 'Cómo leer las tasas de éxito: nacido vivo, edad y denominadores',
          summary: 'Por qué la misma “tasa de éxito” varía tanto y qué preguntar antes de fiarse de un número.',
          sections: [
            { h: 'Primero, ¿qué tasa de éxito es?', list: ['Tasa de embarazo clínico: se confirma saco gestacional o latido fetal.', 'Tasa de nacido vivo: nace un bebé vivo, el resultado más relevante.', 'Por ciclo, por transferencia o acumulada: los denominadores distintos no se comparan directamente.', 'En fresco o congelado, óvulos propios o de donante: poblaciones muy distintas.'] },
            { h: 'Siempre hay que mirar la edad', p: 'La edad materna es uno de los factores más determinantes del éxito; las tasas por debajo de 35 años suelen multiplicar por varias veces las de mayores de 40. Una cifra única que oculta la distribución por edad tiene poco valor.' },
            { h: 'Tres reglas prácticas', list: ['Pide definición, denominador, año de referencia y fuente de los datos;', 'Compara solo con el mismo grupo de edad y pacientes similares;', 'Desconfía de promesas como “éxito garantizado” o “a la primera”: en medicina nada es 100%.'] }
          ],
          tip: 'Las fichas de instituciones de nuestro sitio etiquetan por fuente la definición y la población de cada cifra de éxito, para que puedas comprobarla una a una.'
        },
        {
          id: 'preparing-care-abroad', cat: 'decision',
          title: 'Preparar un tratamiento en el extranjero: pruebas, viaje y costes',
          summary: 'Lista práctica de informes, tiempos, costes y cumplimiento antes de viajar para FIV.',
          sections: [
            { h: 'Informes y pruebas', list: ['Resultados básicos del último año: hormonas, AMH, seminograma, ecografía pélvica, informes quirúrgicos y de ciclos previos;', 'Si hay que repetir pruebas en tu país, confirma antes con la clínica de destino qué elementos y vigencia exige;', 'Pasaporte y documentos de visado,.'] },
            { h: 'Viaje y tiempos', p: 'Un ciclo estándar de estimulación y punción suele requerir unos 10–18 días en destino; la transferencia de congelados puede planificarse primero a distancia y luego unos 7–10 días para preparar el endometrio y transferir. La duración real depende del protocolo, los controles y el PGT. Antes de salir, confirma fechas de seguimiento, requisitos de anestesia y contacto de urgencias.' },
            { h: 'Qué incluyen los costes', list: ['Honorarios médicos: pruebas, medicación de estimulación, punción, cultivo, PGT y transferencia, a menudo por conceptos;', 'Costes de viaje: vuelos, alojamiento, transporte local y acompañante;', 'Posibles extras: ciclos adicionales, ciclos de deshielo y cuota anual de almacenamiento embrionario.'], p: 'Los costes varían mucho según protocolo y centro; pide un desglose por escrito y las condiciones de reembolso antes de decidir.' },
            { h: 'Comprobaciones de cumplimiento', p: 'Verifica el registro y la situación regulatoria del centro en el país, la licencia de los médicos y la legislación local cuando haya terceros implicados. En asuntos reproductivos transfronterizos conviene consultar también a un abogado del país de destino y a profesionales de cumplimiento en el propio.' }
          ],
          tip: 'Antes del primer viaje, haz tres listas — informes, presupuesto e itinerario — y todo resultará más manejable.'
        },
        {
          id: 'georgia-surrogacy-ban-2026', cat: 'decision',
          title: 'La prohibición de la gestación subrogada en Georgia: trayectoria legislativa y fuentes',
          summary: 'Una cronología desde la presentación en la mesa del Parlamento hasta la tercera lectura, con fuentes de primera mano sobre la prohibición total de Georgia en diciembre de 2026.',
          sections: [
            { h: 'Cronología legislativa', list: ['7 de diciembre de 2026: la mesa del Parlamento presentó un paquete legislativo para modificar seis leyes, entre ellas la Ley de Salud y el Código Penal, con el fin de prohibir la gestación subrogada.', 'El proyecto superó el primer debate con 79 votos; fue impulsado por 18 diputados, encabezados por Irakli Kirtskhalia.', '10 de diciembre: el tercer debate se aprobó por 84 votos a favor y 0 en contra. La prohibición se aplica por igual a ciudadanos georgianos y extranjeros, y entra en vigor tras la firma del presidente Mijail Kavelashvili.'] },
            { h: 'Contenido central y penas', p: 'Las enmiendas reescriben el artículo 143 de la Ley de Salud para prohibir la transferencia de embriones a una madre de alquiler y añaden el artículo 143⁴ («Gestación subrogada») al Código Penal. Aceptar la gestación subrogada, realizar los procedimientos médicos, reclutar a una madre de alquiler o actuar con ese fin conlleva de 3 a 6 años de prisión; las circunstancias agravantes—actuar en grupo, contra menores o personas vulnerables, de forma reiterada, con abuso de cargo o contra dos o más personas—conllevan de 6 a 8 años, además de hasta tres años de privación del derecho a ocupar cargos o ejercer actividades. Las personas jurídicas se enfrentan a multas, pérdida de licencia o liquidación. La madre de alquiler no asume responsabilidad penal.' },
            { h: 'Transición para familias existentes', p: 'Las transferencias de embriones previstas en acuerdos firmados y notarizados antes de la entrada en vigor pueden realizarse hasta el 1 de junio de 2027. Los niños concebidos o nacidos por gestación subrogada antes de esa fecha pueden seguir siendo inscritos como hijos de los padres intencionales y salir de Georgia conforme a la normativa anterior hasta el 1 de abril de 2028. Las demás relaciones jurídicas anteriores se rigen por la ley previa.' },
            { h: 'Motivos y debate', p: 'La exposición de motivos subraya la necesidad de mecanismos legales preventivos para reducir los riesgos para los derechos de mujeres y niños, la trata de personas y cuestiones éticas. Según el texto, Georgia cuenta con 26 agencias que ofrecen gestación subrogada, principalmente a ciudadanos extranjeros; desde 2012 han nacido 13.099 niños por este medio; entre 2012 y octubre de 2026 se registraron 13.618 madres de alquiler, 8.984 de ellas georgianas; y los niños sacados del país aumentaron de 404 en 2019 a 2.754 en octubre de 2026, casi siete veces más. Los críticos abogan por una regulación conforme a estándares europeos en lugar de una prohibición total.' }
          ],
          tip: 'Este artículo recopila el proceso legislativo y los informes de prensa. La política está en evolución; la aplicación concreta depende de las últimas publicaciones oficiales de Georgia y del asesoramiento jurídico individual.',
          sourcesTitle: 'Fuentes de primera mano',
          sources: [
            '1tv.ge: la mesa del Parlamento presenta el paquete de prohibición: https://1tv.ge/news/parlamentis-biuros-surogaciis-akrdzalvastan-dakavshirebuli-sakanonmdeblo-paketi-waredgina/',
            'Timer.ge: el Parlamento aprueba la prohibición en primera lectura: https://www.timer.ge/parlamentma-surogaciis-srulad-akrdzalvis-sakanonmdeblo-paketi-pirveli-mosmenith-daamtkica/',
            'JAMnews: gestación subrogada en Georgia y restricciones a extranjeros: https://jam-news.net/ge/surogacia-saqartveloshi/',
            'Interpressnews: el Parlamento aprueba la prohibición en tercera lectura: https://www.interpressnews.ge/ka/article/887316-surogaciis-akrzalvis-shesaxeb-sakanonmdeblo-paketi-parlamentma-mesame-mosmenit-daamtkica/',
            'Civil.ge: el Parlamento aprueba la ley que prohíbe la gestación subrogada: https://civil.ge/ka/archives/763839'
          ]
        }
      ]
    },
    policy: {
      eyebrow: 'Panorama global',
      title: 'Leyes de reproducción asistida y gestación subrogada por país',
      subtitle: 'Un resumen de las leyes vigentes y los cambios recientes para que conozcas los límites legales antes de una consulta transfronteriza.',
      note: 'Las políticas cambian continuamente: consulta siempre las publicaciones oficiales más recientes; esta página es solo informativa y no constituye asesoramiento legal ni médico. Los organismos reguladores actualizan periódicamente los listados de centros autorizados y su alcance, así que antes de reservar verifica que el centro tenga habilitación vigente para la técnica que necesitas; la mayoría de clínicas trabaja con cita previa y los horarios de primera consulta, monitorización, punción y transferencia pueden diferir de la consulta habitual.',
      countLabel: 'países / regiones',
      groups: [
        {
          name: 'Aún legalmente disponible', tone: 'open',
          desc: 'Relativamente abierto a clientes internacionales, pero sujeto a normas estatales/locales y requisitos de elegibilidad.',
          countries: [
            { name: 'Estados Unidos', summary: 'Legal en muchos estados y sin restricción de personas, aunque los costes siguen subiendo. Algunos estados han invalidado contratos de ciudadanos de ciertos «países de interés», y las normas de ciudadanía por nacimiento están en ajuste y litigio.' },
            { name: 'México', summary: 'Legal en algunos estados, sin restricción de personas y sin discriminación federal a extranjeros. Algunos estados permiten la filiación prenatal; la mayoría la emite después del nacimiento.' },
            { name: 'Ghana', summary: 'El único país de África con una ley clara de gestación subrogada comercial. Sin restricciones para extranjeros ni grupos, pero la capacidad médica local es limitada.' },
            { name: 'Armenia', summary: 'Liberalizada en 2024 y 2025, sin restricción de personas. Las gestantes locales se reservan a ciudadanos, por lo que los clientes extranjeros deben recurrir a una gestante transfronteriza; los costes son altos y la documentación aún no está estandarizada.' }
          ]
        },
        {
          name: 'Restricción o cierre en curso', tone: 'warn', clinicHint: true,
          desc: 'Se han introducido prohibiciones, proyectos de ley o restricciones; los periodos de transición y las normas de aplicación siguen siendo inciertos.',
          countries: [
            { name: 'Rusia', summary: 'La Ley Federal n.º 538-FZ entró en vigor en diciembre de 2022: prohibe la gestación subrogada a extranjeros y apátridas, exige madre de alquiler rusa de al menos 35 años y confiere la ciudadanía rusa desde el nacimiento. El Decreto n.º 882 (2023) regula la determinación genética. Existe una excepción cuando un ruso está casado con un extranjero.' },
            { name: 'Georgia', summary: 'El 10 de diciembre de 2026 el parlamento aprobó en tercera lectura una prohibición total de la gestación subrogada (84 a favor, 0 en contra), aplicable por igual a ciudadanos y extranjeros, tanto comercial como altruista, pendiente de firma presidencial. Organizar la gestación subrogada conlleva de 3 a 8 años de prisión, mientras que la madre gestante no responde penalmente; la FIV convencional sigue permitida. Los acuerdos notariados pueden realizar transferencias hasta el 1 de junio de 2027 y los niños afectados pueden inscribirse con las normas anteriores hasta el 1 de abril de 2028.' },
            { name: 'Colombia', summary: 'En noviembre de 2026 se aprobó en primer lugar una prohibición total; faltan tres debates más y una revisión constitucional.' },
            { name: 'Kirguistán', summary: 'En agosto de 2026 se presentó al parlamento un proyecto para prohibir la gestación subrogada a extranjeros: a las puertas del cierre.' },
            { name: 'Kazajistán', summary: 'Cerrado oficialmente tras una firma en julio de 2026; ahora limitado a ciudadanos casados.' },
            { name: 'Ucrania', summary: 'En agosto de 2026 se presentó un proyecto para restringir a extranjeros; aún no aprobado, pero en tramitación.' },
            { name: 'Tailandia', summary: 'Prohibida a extranjeros desde 2015. Un proyecto reciente, tras consulta pública, propone acceso limitado para parejas del mismo sexo y ciertos extranjeros (p. ej., la gestante debe compartir nacionalidad con uno de los comitentes).' },
            { name: 'Chipre (sur)', summary: 'Exige que al menos uno de los comitentes sea ciudadano chipriota.' },
            { name: 'Chipre (norte)', summary: 'Mercado gris sin regulación; los documentos de nacimiento consignan a la gestante. La zona carece de reconocimiento diplomático generalizado, por lo que sus documentos suelen ser rechazados y obtener pasaporte o documento de viaje es extremadamente difícil.' },
            { name: 'Grecia', summary: 'Una ley vigente desde mayo de 2025 cerró de facto la vía transfronteriza: tanto la comitente como la gestante deben ser residentes permanentes legales, por lo que quienes llegan de visita ya no cumplen requisitos.' }
          ]
        },
        {
          name: 'Riesgos legales y de permanencia', tone: 'risk', clinicHint: true,
          desc: 'Falta de protección legal o cambios judiciales pueden causar falta de documentos de filiación o estancias prolongadas.',
          countries: [
            { name: 'Argentina', summary: 'La Corte Suprema rechazó en 2024 la validez de los contratos de subrogación y en mayo de 2026 apareció el primer caso penal contra una agencia. Algunos padres extranjeros permanecen varados sin partidas de nacimiento a su nombre.' },
            { name: 'Albania', summary: 'Sin ley escrita de subrogación; la gestante es la madre legal al nacer. Los extranjeros necesitan una adopción local larga e incierta o un juicio de filiación, con graves riesgos de permanencia prolongada y apatridia.' },
            { name: 'Kenia', summary: 'Similar a Albania: sin ley escrita, la gestante es la madre legal y los extranjeros deben recurrir a adopción o juicio de filiación, con riesgos de permanencia y apatridia.' }
          ]
        },
        {
          name: 'Acceso limitado / condicionado', tone: 'info',
          desc: 'Solo para residentes, acuerdos altruistas o reconocimiento de filiación tras subrogación en el extranjero; por lo general no para extranjeros.',
          countries: [
            { name: 'Sudáfrica', summary: 'La subrogación está permitida con aprobación previa del Tribunal Superior, pero al menos uno de los comitentes debe residir permanentemente en Sudáfrica al firmar; los visitantes temporales no cumplen requisitos.' },
            { name: 'Canadá', summary: 'Se permite la subrogación altruista sin restricción de nacionalidad ni personas, pero encontrar gestante suele llevar años.' },
            { name: 'Dinamarca', summary: 'Limitada a la subrogación altruista de residentes, o al reconocimiento de filiación de ciudadanos tras subrogación en el extranjero.' },
            { name: 'Nueva Zelanda', summary: 'Limitada a la subrogación altruista de residentes, o al reconocimiento de filiación de ciudadanos tras subrogación en el extranjero.' },
            { name: 'Irlanda', summary: 'Limitada a la subrogación altruista de residentes, o al reconocimiento de filiación de ciudadanos tras subrogación en el extranjero.' },
            { name: 'Taiwán, China', summary: 'Limitada a la subrogación altruista de residentes locales, o al reconocimiento de filiación de residentes locales tras subrogación en el extranjero.' },
            { name: 'Hong Kong, China', summary: 'La Ordenanza de Tecnología de Reproducción Humana prohíbe la gestación subrogada comercial. Solo las parejas casadas pueden hacer arreglos altruistas no comerciales; la filiación legal exige una orden parental de un tribunal de Hong Kong en los seis meses posteriores al nacimiento, con requisitos de domicilio o vinculación estrecha.' }
          ]
        },
        {
          name: 'Prohibición expresa', tone: 'risk',
          desc: 'La ley o normativa prohíbe la gestación subrogada en cualquier forma; la reproducción asistida solo se realiza en centros médicos autorizados.',
          countries: [
            { name: 'China continental', summary: 'Las Medidas para la Administración de las Técnicas de Reproducción Humana Asistida establecen que los centros médicos y su personal no pueden practicar la gestación subrogada en ninguna forma. La FIV y otras técnicas sí pueden realizarse legalmente en centros con la acreditación correspondiente.' },
            { name: 'Japón', summary: 'La ley y las normas profesionales prohíben la gestación subrogada comercial, y la donación de óvulos o esperma de terceros solo se realiza en centros autorizados tras una estricta revisión ética. Desde abril de 2022 parte del tratamiento de infertilidad, incluida la FIV y la ICSI, está cubierta por el seguro público, con límites de edad de la mujer y de número acumulado de transferencias embrionarias, y debe realizarse en centros registrados.' }
          ]
        }
      ],
      policyFocus: [{
        badge: 'Actualización legal: Rusia',
        title: 'Ley de gestación subrogada en Rusia: la reforma de 2022–2023',
        lead: 'Basado en textos legales federales rusos publicados y en interpretaciones oficiales, esta sección se centra en las restricciones a la gestación subrogada para personas extranjeras introducidas desde finales de 2022, para ayudarte a comprender los límites legales antes de una consulta transfronteriza. Rigete siempre por las últimas publicaciones oficiales rusas; esto no constituye asesoramiento legal.',
        sections: [
          { h: '1. La prohibición central: Ley Federal n.º 538-FZ', p: 'El 19 de diciembre de 2022 el Presidente de Rusia firmó la Ley Federal n.º 538-FZ «Sobre modificaciones de diversos actos legislativos de la Federación de Rusia», vigente desde su publicación y publicada oficialmente en Rossiyskaya Gazeta el 22 de diciembre. Aprobada por la Duma Estatal el 8 de diciembre y por el Consejo de la Federación el 14 de diciembre, modificó cuatro leyes: el Código de la Familia, la Ley sobre Actos del Estado Civil, la Ley de Ciudadanía y los Fundamentos de Protección de la Salud Ciudadana. El cambio más relevante: se prohíbe a ciudadanos extranjeros y apátridas recurrir a la gestación subrogada en Rusia; solo mujeres con ciudadanía rusa pueden ser madres de alquiler; y los niños nacidos por gestación subrogada en Rusia adquieren la ciudadanía rusa desde el nacimiento. La ley también establece que el derecho a usar técnicas de reproducción asistida en forma de gestación subrogada no se aplica a personas solteras.' },
          { h: '2. Excepciones y determinación de la filiación', p: 'Según la interpretación oficial, la prohibición no se aplica cuando un ciudadano ruso está casado con un ciudadano extranjero o apátrida. Sin embargo, el registro de la filiación se endurece: quien haya dado su consentimiento por escrito a la implantación de un embrión en otra mujer solo puede ser inscrito como progenitor con el consentimiento de la madre de alquiler, también al inscribir a los padres en el registro de nacimientos. Si fallece un cónyuge, si la ciudadanía rusa se extingue por los motivos previstos en la Ley Federal n.º 62-FZ de 31 de mayo de 2002, o si se revoca la decisión de conceder la ciudadanía rusa, se sigue requiriendo el consentimiento de la madre de alquiler. Si al inscribir el nacimiento el matrimonio estaba disuelto o anulado (salvo fallecimiento del cónyuge), se requiere además resolución judicial, y el tribunal no debe considerar que el matrimonio se contrató para un acuerdo de gestación subrogada y no para formar una familia; de lo contrario, debe reconocer como progenitor al cónyuge legítimo cuyos derechos resultaron lesionados. Esta interpretación fue elaborada por la fiscal superior G.B. Kasharina de la Fiscalía de la Región de Moscú.' },
          { h: '3. Normativa de aplicación: Decreto gubernamental n.º 882', p: 'El 31 de mayo de 2023 el Gobierno de la Federación de Rusia aprobó el Decreto n.º 882 con las Reglas para determinar a los padres intencionales como madre y padre genéticos, y a una mujer soltera como madre genética, vigente desde el 1 de septiembre de 2023. Las reglas exigen confirmar la relación genética entre los gametos o embriones utilizados para la fecundación y los padres intencionales, además de realizar pruebas genéticas moleculares al niño nacido de la madre de alquiler. Una institución médica acreditada emite un certificado con la identidad de las partes, las fechas y lugares de extracción de gametos o transferencia de embriones, y los datos del personal y la institución; las pruebas requieren el consentimiento informado de la madre de alquiler y de todas las partes. Las muestras biológicas del recién nacido deben recogerse en el centro de nacimiento y enviarse directamente a analizar, sin entregarse a la madre de alquiler, a los padres intencionales ni a la mujer soltera. El informe médico se emite por triplicado: una copia para los padres intencionales o la mujer soltera, otra para la institución que realiza la prueba y otra para el centro de nacimiento.' },
          { h: '4. Disposiciones transitorias y notas prácticas', p: 'La Ley n.º 538-FZ incluye disposiciones transitorias: si la madre de alquiler ya estaba embarazada en la fecha de entrada en vigor según un acuerdo válido, no se aplican las nuevas condiciones obligatorias sobre matrimonio y ciudadanía rusa; la disposición sobre ciudadanía desde el nacimiento también aplica a los niños ya concebidos o nacidos según dichos acuerdos. En la práctica, ten en cuenta que desde finales de 2022 los ciudadanos extranjeros prácticamente no pueden acceder legalmente a la gestación subrogada en Rusia; la madre de alquiler debe ser rusa y tener al menos 35 años, y los padres intencionales o la mujer soltera también deben ser ciudadanos rusos, con una excepción limitada para el cónyuge extranjero de un ciudadano ruso. El Decreto n.º 882 refuerza además la determinación de la filiación mediante pruebas genéticas y documentación médica.' }
        ],
        sourcesTitle: 'Fuentes',
        sources: [
          'Interpretación legal, Fiscalía de la Región de Moscú (G.B. Kasharina): https://epp.genproc.gov.ru/ru/proc_50/activity/legal-education/explain/e474156/',
          'Texto completo de la Ley Federal n.º 538-FZ, Rossiyskaya Gazeta: https://rg.ru/documents/2022/12/22/document-federalnyj-zakon-538.html',
          'Decreto gubernamental n.º 882, garant.ru: https://www.garant.ru/products/ipo/prime/doc/406872600/'
        ],
        note: 'Lo anterior es un resumen de leyes y normativas públicas. Las políticas cambian con el tiempo; la aplicación concreta está sujeta a las últimas publicaciones oficiales de las autoridades rusas y al asesoramiento legal caso por caso.'
      },
        {
          badge: 'Actualidad legal de Georgia',
          title: 'Resumen de la ley de gestación subrogada en Georgia (prohibición total, diciembre de 2026)',
          lead: 'Lo siguiente se elabora a partir de información legislativa del Parlamento de Georgia y de medios locales influyentes. Repasa cómo un destino conocido por la gestación subrogada comercial legal desde 1997 pasó rápidamente a una prohibición total entre noviembre y diciembre de 2026, para ayudarte a comprender los límites legales antes de una consulta transfronteriza. El contenido está sujeto a las últimas publicaciones oficiales georgianas y no constituye asesoramiento jurídico.',
          sections: [
            { h: 'I. Trayectoria legislativa: de centro permisivo a prohibición total', p: 'Desde 1997, el artículo 143 de la Ley de Salud de Georgia permitía a parejas casadas heterosexuales elegibles tener un hijo mediante gestación subrogada comercial gestacional. Tras el conflicto entre Rusia y Ucrania de 2022, muchas agencias internacionales se trasladaron a Tbilisi y el mercado creció con rapidez; un proyecto de 2023 del entonces primer ministro para prohibir a extranjeros fracasó. El 22 de noviembre de 2026, el líder de la mayoría parlamentaria del partido gobernante, Irakli Kirtskhalia, anunció una prohibición total tras consultar con el Patriarcado de la Iglesia Ortodoxa de Georgia. El paquete legislativo se presentó el 7 de diciembre, superó el primer debate con 79 votos a favor y aprobó el tercer debate el 10 de diciembre por 84 votos a favor y 0 en contra, pendiente de la firma del presidente Mikheil Kavelashvili.' },
            { h: 'II. Contenido esencial y penas criminales', p: 'Las enmiendas revisan la Ley de Salud, el Código Penal y las leyes de migración, extranjería y registro civil. La nueva ley prohíbe tanto la gestación subrogada comercial como la altruista y se aplica por igual a ciudadanos georgianos y extranjeros. El Código Penal tipifica como delitos organizar o asistir la gestación subrogada, reclutar madres gestantes y realizar procedimientos médicos relacionados, con penas de 3 a 6 años de prisión, o de 6 a 8 años en casos agravados. Las clínicas y agencias implicadas se enfrentan a multas, cierre o liquidación, mientras que la madre gestante no asume responsabilidad penal. La fecundación in vitro (FIV) convencional como tratamiento de infertilidad sigue permitida, pero quedará bajo un control gubernamental más estricto.' },
            { h: 'III. Disposiciones transitorias para familias en curso', p: 'Para limitar el impacto en las familias ya iniciadas en el proceso, la ley establece plazos claros: las instituciones médicas pueden seguir realizando transferencias de embriones con acuerdos notariados firmados antes de la entrada en vigor hasta el 1 de junio de 2027; los niños concebidos o nacidos por gestación subrogada antes del 1 de junio de 2027 pueden inscribirse con las normas anteriores hasta el 1 de abril de 2028, constando los padres intencionales como padres legales y pudiendo salir de Georgia con el niño.' },
            { h: 'IV. Motivos y controversia', p: 'El gobierno y las autoridades sanitarias señalaron riesgos de trata de personas, explotación de mujeres y vulneración de los derechos del niño asociados a una industria de gestación subrogada sin control. Las cifras oficiales muestran un aumento de los nacimientos por gestación subrogada de unos 300 en 2021 a más de 1.100 en 2023, con más de 3.000 previstos en 2026 (13.618 madres gestantes registradas entre 2012 y octubre de 2026), y aproximadamente el 98 % de los clientes son extranjeros. La Iglesia Ortodoxa acogió la prohibición, mientras parte del ámbito médico y grupos civiles criticaron la ausencia de una consulta pública y un debate experto suficientes, abogando por una regulación conforme a estándares europeos en lugar de una prohibición absoluta.' }
          ],
          sourcesTitle: 'Fuentes',
          sources: [
            'Parlamento de Georgia — noticias sobre el contexto legislativo: https://www.parliament.ge/en/media/news/zaza-lominadze-israelis-sagangebo-da-sruluflebian-elchs-shekhvda',
            'JAMnews — Georgia planea prohibir la gestación subrogada y la reacción social: https://jam-news.net/my-last-hope-has-died-georgia-plans-to-ban-surrogacy-prompting-backlash/',
            'JAMnews — investigación histórica sobre la gestación subrogada en Georgia: https://jam-news.net/surrogacy-in-georgia/',
            'The Straits Times / Reuters — el Parlamento georgiano vota la prohibición: https://www.straitstimes.com/world/europe/georgian-lawmakers-vote-to-ban-surrogacy',
            'VivaFert — votación de la tercera lectura, penas y plazos transitorios (cita Georgia Today y OCCRP): https://vivafert.com/georgia-surrogacy-ban/'
          ],
          
          readMore: { text: 'Lee la cronología legislativa y las fuentes →', href: '/es/knowledge/georgia-surrogacy-ban-2026' },
          note: 'Lo anterior compila información legislativa pública y reportes de prensa. La política de Georgia está en cambio constante; la aplicación concreta depende de las últimas publicaciones oficiales de las autoridades georgianas y del asesoramiento jurídico caso por caso.'
        }
      ],
      ivfTable: {
        title: 'Acceso a FIV y donación de gametos: referencia rápida',
        subtitle: 'Solo recoge las condiciones de acceso a la FIV convencional y las normas de donación de gametos; la legalidad de la gestación subrogada se rige por los grupos anteriores (actualizados a 2026).',
        headers: ['País / región', 'Requisito matrimonial para FIV', 'Donación de esperma / óvulos', 'Organismo regulador'],
        rows: [
            ['Japón', 'Parejas legalmente casadas y parejas de hecho que cumplan los requisitos', 'Restringida: solo en centros autorizados tras revisión ética; prohibido el comercio', 'Ministerio de Salud, Trabajo y Bienestar / JSOG'],
            ['China continental', 'Solo parejas legalmente casadas', 'Esperma solo de bancos autorizados por el Estado; óvulos solo de excedentes de TRA; prohibido el comercio', 'Comisión Nacional de Salud (NHC)'],
            ['Hong Kong, China', 'Solo parejas legalmente casadas (las mujeres solteras pueden congelar óvulos, pero deben estar casadas para usarlos)', 'Legal; prohibido el comercio y la selección de sexo no médica', 'Consejo de Tecnología Reproductiva Humana (CHRT)'],
            ['Taiwán, China', 'Actualmente limitado a parejas heterosexuales legalmente casadas (la reforma para incluir a mujeres solteras y parejas del mismo sexo sigue en revisión)', 'Legal; estrictamente gratuita, anónima y no dirigida', 'Autoridad sanitaria de Taiwán, China (HPA)'],
            ['Estados Unidos', 'Sin requisito matrimonial (casados, solteros y LGBTQ+)', 'Legal; se permite compensación, con controles de la FDA', 'FDA / CDC / ASRM / SART'],
            ['Canadá', 'Sin requisito matrimonial', 'Legal; solo altruista, con reembolso de gastos razonables; prohibido el pago comercial', 'Health Canada'],
            ['Tailandia', 'Solo parejas legalmente casadas', 'Legal, con límites de número y normas de parentesco / anonimato', 'Departamento de Apoyo a Servicios de Salud (DHSS)'],
            ['Kazajistán', 'Parejas casadas y mujeres solteras', 'Legal (anónima o no anónima)', 'Ministerio de Salud de Kazajistán'],
            ['Kirguistán', 'Parejas casadas y personas solteras', 'Legal', 'Ministerio de Salud de Kirguistán'],
            ['Georgia', 'La FIV convencional sigue permitida con mayor control; en diciembre de 2026 se aprobó una prohibición total de la gestación subrogada, comercial y altruista (pendiente de firma presidencial), aplicable a ciudadanos y extranjeros', 'Legal solo para FIV; gestación subrogada prohibida', 'Ministerio de Trabajo, Salud y Asuntos Sociales de Georgia'],
            ['Rusia', 'Solo ciudadanos rusos: parejas casadas o mujeres solteras (la madre de alquiler debe ser rusa y tener al menos 35 años); extranjeros y apátridas no pueden usar gestación subrogada', 'Legal, solo ciudadanos', 'Ministerio de Salud de Rusia (Ley 323-FZ modificada por 538-FZ)'],
            ['Armenia', 'Parejas casadas y personas solteras', 'Legal', 'Ministerio de Salud de Armenia'],
            ['Ucrania', 'Parejas casadas y mujeres solteras', 'Legal', 'Ministerio de Salud (MOH)'],
            ['Grecia', 'Parejas casadas o de hecho y mujeres solteras (edad límite 54 años)', 'Legal (mayoritariamente anónima)', 'Autoridad Nacional Helénica de Reproducción Asistida'],
            ['Chipre (sur / norte)', 'Sur: casados, parejas o solteros (límite 50 años); el norte es más flexible', 'Legal (anónima)', 'Ministerio de Salud de Chipre (dos regimenes distintos)'],
            ['Albania', 'Parejas casadas o de hecho y mujeres solteras', 'Legal (anónima)', 'Ministerio de Salud y Protección Social de Albania'],
            ['México', 'Sin requisito matrimonial', 'Legal; se permite una compensación razonable', 'COFEPRIS'],
            ['Colombia', 'Sin requisito matrimonial', 'Legal', 'Ministerio de Salud / REDLARA'],
            ['Argentina', 'Sin requisito matrimonial', 'Legal (los hijos adultos pueden solicitar la identidad del donante en ciertos casos)', 'Ministerio de Salud / INCUCAI'],
            ['Ghana', 'Parejas casadas o de hecho y personas solteras', 'Legal', 'Ministerio de Salud / HeFRA']
        ],
        note: 'Recopilado de fuentes públicas, solo como referencia. Las normas cambian: antes de reservar, consulta al organismo local y a la propia institución, incluida su habilitación vigente para la técnica que necesitas.'
      }
    },
    faqPreview: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Preguntas que quizá te hagas',
      more: 'Ver todas las preguntas',
      items: [
        { q: '¿La primera consulta es gratuita?', a: 'Sí, completamente gratuita. Tu asesor ofrece orientación general según tu situación. Solo hay costes si decides continuar con un servicio.' },
        { q: '¿Cuánto tardaré en recibir respuesta?', a: 'Normalmente entre 2 y 4 h en días laborables, o la mañana del siguiente día hábil si escribes el fin de semana. Para urgencias, usa la mensajería instantánea.' },
        { q: '¿Qué países cubrís?', a: 'El directorio de clínicas ya cubre 21 países y regiones, incluidos Japón, Estados Unidos, Tailandia, Canadá, China continental, Hong Kong, China; Taiwán, China; Georgia, Kazajistán, Kirguistán, Ucrania, Grecia, Chipre, Albania, México, Colombia, Argentina y Ghana, y seguimos ampliando. Consulta el directorio de clínicas para ver los detalles.' },
        { q: '¿Están seguros mis datos personales?', a: 'Sí. Seguimos una política de privacidad estricta y nunca vendemos ni divulgamos tu información a terceros.' }
      ]
    },
    cta: {
      title: '¿Listo para empezar?',
      subtitle: 'Comparte tus necesidades y deja que un asesor aclare tu siguiente paso. La primera conversación es gratuita.',
      primary: 'Reservar una consulta gratis',
      secondary: 'Copiar ID de WeChat: kevin19529'
    },
    footer: {
      tagline: 'Orientación clara, fiable y humana para la fertilidad en el extranjero.',
      columns: [
        { title: 'Explorar', links: [{ t: 'Directorio de clínicas', h: '/clinics' }, { t: 'Tratamientos', h: '/services' }, { t: 'Educación', h: '/knowledge' }, { t: 'Guía legal', h: '/policy' }] },
        { title: 'Ayuda', links: [{ t: 'Preguntas frecuentes', h: '/faq' }, { t: 'Política de privacidad', h: '/privacy' }, { t: 'Sobre nosotros', h: '/about' }, { t: 'Contacto', h: '/contact' }] }
      ],
      contactTitle: 'Habla con un asesor',
      contactLines: ['Correo: contact@ivfnav.com', 'WeChat / WhatsApp', 'Lun–Vie 9:00–20:00 (GMT+8)'],
      copyright: '© 2026 IVFNAV. Todos los derechos reservados.',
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
      countryGroupListed: 'Con perfiles publicados',
      countryGroupPending: 'Sin instituciones registradas',
      pendingEmpty: 'Los perfiles de instituciones de este país / región aún se están preparando. Puedes revisar primero el resumen de políticas locales o enviar una solicitud de consulta para que un asesor lo verifique por ti.',
      pendingPolicy: 'Ver resumen de políticas',
      pendingContact: 'Solicitar consulta',
      card: { view: 'Detalles de la clínica', compare: 'Guardar para comparar', contact: 'Consultar sobre esta institución' },
      note: 'Los perfiles marcados como (Ejemplo) solo ilustran la estructura de campos y no representan instituciones reales; los perfiles de fuentes públicas se recopilan de la web oficial de la institución con fecha de verificación. Las demás entradas del directorio se recopilan de fuentes públicas y no se han verificado una a una: dirección, horario y alcance pueden cambiar, así que consulta la web oficial y al organismo regulador antes de reservar.'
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
      storyTitle: 'Por qué creamos IVFNAV',
      story: [
        'Muchas personas oyen la palabra «FIV» por primera vez tras meses o años de tests de embarazo fallidos. Infertilidad prolongada, resultados alterados, la presión de la edad o un médico que dice «podría plantearse recurrir a la reproducción asistida»: esa mezcla de desconcierto, culpabilidad y cansancio la conocemos de primera mano.',
        'Después llega el mareo: estimulación, punción, blastocistos, PGT; consejos contradictorios en internet; y costes que van de miles a decenas de miles, sin saber muy bien en quién confiar.',
        'IVFNAV nació de personas que hemos recorrido este camino. Lo que aprendimos de nuestros errores y lo que verificamos se convirtió en información comprobable y explicaciones sencillas, con costes y pasos por delante: sin exagerar, sin esquivar, y acompañando.'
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
        { name: 'Sra. Zhao', role: 'Asesora senior de fertilidad', credential: 'Graduada por la Facultad de Medicina Tongji de la Universidad de Ciencia y Tecnología de Huazhong · 10 años de trabajo clínico en un centro de reproducción', desc: '8 años de experiencia en planificación de tratamientos en EE. UU. y Tailandia.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' },
        { name: 'Sra. Wang', role: 'Asesora de pacientes', credential: 'Graduada por la Facultad de Medicina de la Universidad de Pekín · 15 años de trabajo clínico en medicina reproductiva', desc: 'Apoya la comunicación y las reservas; conoce los procesos en Japón y Malasia.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' },
        { name: 'Sr. Li', role: 'Asesor de evaluación de tratamientos', credential: 'Graduado por la Facultad de Medicina de la Universidad de Pekín · 15 años de trabajo clínico en medicina reproductiva', desc: 'Se centra en interpretar resultados y comparar vías de tratamiento.', hours: 'Lun–Vie 9:00–20:00', holiday: 'Festivos 10:00–18:00' }
      ],
      consultService: {
        title: 'Horario y contacto de los asesores',
        workday: 'Lun–Vie 9:00–20:00 (GMT+8)',
        holiday: 'Festivos 10:00–18:00 (GMT+8)',
        response: 'Las consultas enviadas en días laborables suelen responderse en 2–4 h; las del fin de semana se responden la mañana del siguiente día hábil.',
        urgent: 'Para necesidades urgentes, contáctanos directamente por WeChat o WhatsApp.',
        channels: 'Correo contact@ivfnav.com · WeChat / WhatsApp',
        note: 'La identidad, credenciales y horario de los asesores son ejemplos. Sustitúyelos por información real y verificable antes del lanzamiento.'
      },
      numberTitle: 'En cifras',
      numbers: [
        { value: '120+', label: 'Clínicas asociadas' },
        { value: '21', label: 'Países y regiones' },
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
        { icon: 'message', title: 'Acompañamiento en cada paso', desc: 'Un asesor dedicado hace seguimiento de la comunicación y las reservas desde la consulta hasta el tratamiento.' }
      ],
      directTitle: 'Contáctanos directamente',
      directSubtitle: 'Elige lo que te resulte más cómodo: te responderemos lo antes posible.',
      channels: [
        { icon: 'mail', name: 'Correo', value: 'contact@ivfnav.com', href: 'mailto:contact@ivfnav.com', action: 'Enviar correo' },
        { icon: 'message', name: 'WeChat', value: 'kevin19529', href: '#', action: 'Copiar ID', copy: 'kevin19529' },
        { icon: 'whatsapp', name: 'WhatsApp', value: '+1 (555) 000-0000', href: 'https://wa.me/15550000000', action: 'Iniciar chat' },
      ],
      formTitle: 'Reservar una consulta gratuita',
      formSubtitle: 'Los campos con * son obligatorios. Tus datos solo los ve tu asesor.',
      form: {
        name: 'Nombre *', namePh: '¿Cómo te llamamos?',
        email: 'Correo', emailPh: 'nombre@ejemplo.com',
        phone: 'Teléfono / cuenta de mensajería *', phonePh: 'Número o ID de WeChat / WhatsApp',
        channel: 'Canal de contacto preferido',
        channelOptions: ['WeChat', 'WhatsApp', 'Correo', 'Llamada'],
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
      title: 'Tus preguntas, respondidas',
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
          { q: '¿Qué países cubrís?', a: 'El directorio de clínicas ya cubre 21 países y regiones, incluidos Japón, Estados Unidos, Tailandia, Canadá, China continental, Hong Kong, China; Taiwán, China; Georgia, Kazajistán, Kirguistán, Ucrania, Grecia, Chipre, Albania, México, Colombia, Argentina y Ghana, y seguimos ampliando. Consulta el directorio de clínicas para ver los detalles.' },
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
      intro: 'Esta política explica cómo IVFNAV («nosotros») recopila, usa y protege tu información personal. Al usar este sitio entiendes y aceptas esta política.',
      sections: [
        { title: '1. Información que recopilamos', body: 'Cuando envías un formulario de consulta o nos contactas por mensajería, podemos recopilar tu nombre, correo, teléfono, cuenta de mensajería, temas elegidos y cualquier detalle que decidas compartir. También podemos recopilar estadísticas básicas de uso para mejorar el sitio.' },
        { title: '2. Cómo la usamos', body: 'Tu información se usa solo para responder consultas, ofrecer información de clínicas y tratamientos, organizar llamadas con asesores y mejorar nuestros servicios. No la usamos para fines ajenos a la consulta.' },
        { title: '3. Compartir información', body: 'No vendemos, alquilamos ni divulgamos tu información. Para prestar el servicio que solicitas, podemos compartir los datos necesarios con la clínica o el asesor correspondiente con tu autorización, bajo obligaciones de confidencialidad equivalentes.' },
        { title: '4. Protección de datos', body: 'Aplicamos medidas técnicas y organizativas razonables para proteger tu información frente a accesos, divulgaciones o pérdidas no autorizados. Sin embargo, ningún entorno online puede garantizar seguridad absoluta.' },
        { title: '5. Tus derechos', body: 'Puedes solicitar el acceso, la corrección o la eliminación de tu información personal, o retirar tu consentimiento en cualquier momento. Escribe a contact@ivfnav.com y responderemos en un plazo razonable.' },
        { title: '6. Enlaces de terceros', body: 'Este sitio puede enlazar a sitios o servicios de terceros. No nos hacemos responsables de sus prácticas de privacidad y te recomendamos revisar sus políticas.' },
        { title: '7. Aviso legal', body: 'El contenido de este sitio es solo informativo y no constituye diagnóstico ni consejo médico. Consulta siempre a un médico cualificado.' },
        { title: '8. Actualizaciones', body: 'Podemos actualizar esta política de vez en cuando. La versión revisada se publicará aquí con una fecha actualizada.' }
      ],
      contactTitle: 'Contáctanos',
      contactText: '¿Dudas sobre esta política? Escribe a contact@ivfnav.com.'
    },
    formExtra: {
      copied: 'Copiado al portapapeles',
      selectAtLeastOne: 'Selecciona al menos un tema.',
      submitNote: 'Tras enviar, un asesor te responderá por correo o por los datos de contacto que dejaste en un plazo de 2–4 horas. Tu información se usa solo para esta consulta.',
      sendFailed: 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo, o escríbenos directamente por correo.'
    },
    notFound: { title: 'Página no encontrada', text: 'La página que buscabas no existe o se ha movido.', button: 'Volver al inicio' }
  }
};

/* 诊所示例数据（中英文各一份） */
const CLINICS = {
  zh: [
    {id: 'kato-ladies-clinic', name: '加藤女子医院', city: '东京', country: '日本', flag: 'jp', instituteId: 'kato-ladies-clinic', rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻胚移植', '人工授精IUI', '冻卵'], desc: '新宿区的体外受精专科诊所，官网称 1993 年开院，以自然周期与低刺激周期体外受精为主，全年 365 天开诊；官网公开诊疗时间、自费与保险费用、治疗成绩及 PGT-A / PGT-SR 说明。', address: '〒160-0023 东京都新宿区西新宿 7-20-3 West Gate 新宿大厦', nameLocal: '加藤レデスクリニック', addressLocal: '〒160-0023 東京都新宿区西新宿7丁目20-3 ウエストゲート新宿ビル', hours: '周一至周五 07:30–12:00、15:00–19:00；周六、周日及节假日 07:30–13:00（全年无休）', website: 'https://www.towako-kato.com/' },
    {id: 'sanno-hospital-reproduction-and-gynecologic-endoscopy-center', name: '山王医院 生殖・妇科内镜治疗中心', city: '东京', country: '日本', flag: 'jp', instituteId: 'sanno-hospital', rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻胚移植', '人工授精IUI', '冻卵'], desc: '港区赤坂综合医院内的生殖中心，官网称 1996 年起开展不孕治疗；提供人工授精、IVF、ICSI、PGT-A / PGT-SR、卵子冷冻、PRP、ERA、TESE 及妇科内镜手术，并公开保险与自费费用及治疗成绩。', address: '〒107-0052 东京都港区赤坂 8-10-16', nameLocal: '山王病院', addressLocal: '〒107-0052 東京都港区赤坂8丁目10-16', hours: '周一至周六 09:00–12:00、13:30–17:00；周日、节假日及年末年始休诊', website: 'https://www.sannoclc.or.jp/hospital/repro/' },
    {id: 'sugiyama-clinic-shinjuku', name: '杉山产妇人科 新宿院', city: '东京', country: '日本', flag: 'jp', instituteId: 'sugiyama-clinic-shinjuku', rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻胚移植'], desc: '新宿站步行约 2 分钟的生殖专科院区，官网列有 IVF、Piezo-ICSI、PGT-A / PGT-SR 与冻胚移植。', address: '〒160-0023 东京都新宿区西新宿 1-19-6 山手新宿大厦', nameLocal: '杉山産婦人科 新宿', addressLocal: '〒160-0023 東京都新宿区西新宿1-19-6 山手新宿ビル', hours: '周一、三、五 08:30–12:00、15:00–19:00；周二、四、六 08:30–12:00、14:00–16:00；周日及节假日 08:30–12:00（仅部分 IVF 周期）', website: 'https://www.sugiyama.or.jp/shinjuku/' },
    {id: 'sugiyama-clinic-marunouchi', name: '杉山产妇人科 丸之内院', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '杉山产妇人科集团位于东京站丸之内商圈的院区，交通便利，提供辅助生殖及妇产科专科诊疗。', address: '〒100-0005 东京都千代田区丸之内 1-6-2 新丸之内中心大厦 5F', addressLocal: '〒100-0005 東京都千代田区丸の内1-6-2 新丸の内センタービル5F', hours: '周一、三、五、六 08:30–13:00、14:00–16:30；周二、四 08:30–13:00、14:00–18:30；周日 08:30–13:00', website: 'http://www.sugiyama.or.jp/marunouchi/' },
    {id: 'fertility-clinic-tokyo', name: '东京生育诊所（Fertility Clinic Tokyo）', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI'], desc: '涩谷区惠比寿一带的不孕症检查与辅助生殖诊疗诊所。', address: '〒150-0011 东京都涩谷区东 3-13-11 1F（原 Frontier 惠比寿）', addressLocal: '〒150-0011 東京都渋谷区東3-13-11 1F（旧フロンティア恵比寿）', hours: '周一至周三、周五 09:00–12:30、15:00–18:00；周四 09:30–12:30；周六、周日 09:00–12:30', website: 'https://fert-tokyo.jp/' },
    {id: 'umegaoka-ladies-clinic', name: '梅丘产妇人科', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI'], desc: '世田谷区梅丘的妇产科与辅助生殖诊疗机构，平日部分日期设晚间门诊。', address: '〒154-0022 东京都世田谷区梅丘 1-33-3', addressLocal: '〒154-0022 東京都世田谷区梅丘1-33-3', hours: '周一、三、五 08:00–13:00、15:30–20:00；周二、四 08:00–13:00、15:30–17:00；周六 08:00–13:00；周日休诊', website: 'https://www.u-m-e.com/' },
    {id: 'matsumoto-ladies-ivf-clinic', name: '松本女士 IVF 诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '位于池袋东口的体外受精与不孕治疗专科诊所。', address: '〒170-0013 东京都丰岛区东池袋 1-13-6 Rokumaru Gate 池袋 5F・6F', nameLocal: '松本レディースIVFクリニック', addressLocal: '〒170-0013 東京都豊島区東池袋1-13-6 ロクマルゲートIKEBUKURO 5F・6F', hours: '周一、二、四、五 08:30–12:30、14:30–18:30；周三 08:30–12:30；周六 08:30–11:30、14:00–16:00；周日休诊', website: 'https://www.matsumoto-ladies.com/' },
    {id: 'kiba-park-clinic', name: '木场公园诊所（Kiba Park Clinic）', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '男性不育'], desc: '江东区木场的不孕综合检查与辅助生殖诊疗诊所，覆盖女性与男性不孕。', address: '〒135-0042 东京都江东区木场 2-17-13 龟井大厦 5・6・7F', addressLocal: '〒135-0042 東京都江東区木場2-17-13 亀井ビル 5・6・7階', hours: '周一、三、五 08:30–12:00、13:30–16:30；周二、四 08:30–12:00、13:30–18:00；周六 09:00–14:00；周日休诊', website: 'https://kiba-park.jp/' },
    {id: 'roppongi-ladies-clinic-roppongi', name: '六本木女性诊所 六本木院', city: '东京', country: '日本', flag: 'jp', instituteId: 'roppongi-ladies-clinic', rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻胚移植', '人工授精IUI'], desc: '港区六本木专科诊所，官网列有不孕检查、IVF / ICSI 与冻胚移植，平日诊疗至 19:30，周末与节假日开诊。', address: '〒106-0032 东京都港区六本木 7-18-18 住友不动产六本木通大厦 6F', nameLocal: '六本木レディースクリニック 六本木院', addressLocal: '〒106-0032 東京都港区六本木7-18-18 住友不動産六本木通ビル6F', hours: '平日诊疗至 19:30；周六、周日及节假日开诊（具体时段以官网为准）', website: 'https://www.sbc-ladies.com/clinic/roppongi/' },
    {id: 'ivf-namba-clinic', name: 'IVF 难波诊所', city: '大阪', country: '日本', flag: 'jp', instituteId: 'ivf-namba-clinic', rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻胚移植', '人工授精IUI', '冻卵', '男性不育'], desc: '大阪难波的大型生殖专科诊所（IVF JAPAN 集团，2025 年 1 月迁至现址），官网列有 IVF、显微授精、PGT-A / PGT-M / PGT-SR、男性不育与冻卵，并公开 2025 年按年龄分层的移植妊娠率。', address: '〒556-0011 大阪府大阪市浪速区难波中 2-11-18 Parks South Square 12・13F（前台）・14F', nameLocal: 'IVFなんばクリニック', addressLocal: '〒556-0011 大阪府大阪市浪速区難波中2丁目11-18 パークスサウススクエア 12・13・14階', hours: '周一至周六 09:00–17:00（周二、周四至 20:00）；周日 09:00–12:00 仅限取卵・胚移植', website: 'https://www.ivfnamba.com/' },
    {id: 'reproduction-clinic-osaka', name: 'Reproduction Clinic 大阪', city: '大阪', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '男性不育'], desc: '位于大阪梅田 Grand Front Osaka Tower A 的男女不育联合诊疗与辅助生殖专科。', address: '〒530-0011 大阪府大阪市北区大深町 4-20 Grand Front 大阪 塔楼 A 15F', nameLocal: 'リプロダクションクリニック大阪', addressLocal: '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪タワーA 15F', hours: '周一、周六、周日 09:00–17:00；周二至周四 09:00–19:30；周五 10:00–19:30', website: 'https://reproductionclinic.com/osaka' },
    {id: 'ivf-osaka-clinic', name: 'IVF 大阪诊所（IVF Osaka Clinic）', city: '大阪', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '位于东大阪市长田东的体外受精等全面生殖辅助诊疗机构。', address: '〒577-0012 大阪府东大阪市长田东 1-1-14', addressLocal: '〒577-0012 大阪府東大阪市長田東1-1-14', hours: '周一、三、五、六 09:00–17:00；周二、四 09:00–19:00；周日 09:00–12:00', website: 'https://www.ivfosaka.com/' },
    {id: 'horac-grand-front-osaka-clinic', name: 'HORAC 大阪梅田诊所', city: '大阪', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI'], desc: '位于大阪梅田 Grand Front Osaka Tower B 的辅助生殖与综合生殖调理诊疗机构。', address: '〒530-0011 大阪府大阪市北区大深町 3-1 Grand Front 大阪 塔楼 B 15F', nameLocal: 'HORACグランフロント大阪クリニック', addressLocal: '〒530-0011 大阪府大阪市北区大深町3-1 グランフロント大阪タワーB 15F', hours: '周一、三、五、六 09:00–17:00；周二、四 09:00–20:00；周日 09:00–12:00', website: 'https://www.ivfhorac.com/' },
    {id: 'nishitan-art-clinic-osaka', name: 'Nishitan ART Clinic 大阪院', city: '大阪', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI', '冻卵'], desc: '位于大阪市北区梅田的辅助生殖医疗机构，平日晚间营业至 22:00。', address: '〒530-0001 大阪府大阪市北区梅田 1-8-17 大阪第一生命大厦 MB1F', nameLocal: 'にしたんARTクリニック 大阪院', addressLocal: '〒530-0001 大阪府大阪市北区梅田1-8-17 大阪第一生命ビル MB1階', hours: '周一至周五 09:00–22:00；周六、周日 09:00–18:00', website: 'https://nishitan-art.jp/branch/osaka/' },
    {id: 'nishitan-art-clinic-umekita', name: 'Nishitan ART Clinic 梅北院', city: '大阪', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI', '冻卵'], desc: '位于大阪梅田 Grand Green Osaka 南馆的辅助生殖诊疗机构。', address: '〒530-0011 大阪府大阪市北区大深町 5-54 Grand Green 大阪 南馆 Gate Tower 6F', nameLocal: 'にしたんARTクリニック うめきた院', addressLocal: '〒530-0011 大阪府大阪市北区大深町5-54 グラングリーン大阪南館 ゲートタワ 6階', hours: '周一至周五 09:00–22:00；周六、周日 09:00–18:00', website: 'https://nishitan-art.jp/branch/umekita/' },
    {id: 'hanabusa-women-s-clinic', name: '英女子诊所（Hanabusa Women\'s Clinic）', city: '神户', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI'], desc: '位于神户市中央区三宫、关西地区规模较大的女性生殖与不孕治疗专科机构。', address: '〒650-0021 兵库县神户市中央区三宫町 1-1-2 三宫中央大厦 2・7・8F', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル 2・7・8階', hours: '周一、三、五 08:30–19:30；周二、四 08:30–16:00；周六、周日 08:30–15:00', website: 'http://www.hanabusaclinic.com/' },
    {id: 'hanabusa-men-s-clinic', name: '英男性诊所', city: '神户', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['男性不育'], desc: '与英女子诊所同楼的男性不育专科诊所，可协同开展显微取精及辅助生殖治疗。', address: '〒650-0021 兵库县神户市中央区三宫町 1-1-2 三宫中央大厦 4F', nameLocal: '英メンズクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル4階', hours: '周三 17:30–20:00；周五 17:00–19:00；周六 10:00–15:30；周日 10:00–14:00；周一、二、四休诊', website: 'https://mens.hanabusaclinic.com/' },
    {id: 'kuala-lumpur-fertility-center-sample', name: '吉隆坡生育中心（示例）', city: '吉隆坡', country: '马来西亚', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['试管婴儿IVF', '人工授精IUI', '冻胚移植'], tags: ['预算友好', '合规清晰'], desc: '流程透明，费用友好，适合预算规划明确的家庭。' },
    {id: 'penang-reproductive-medicine-sample', name: '槟城生殖医学中心（示例）', city: '槟城', country: '马来西亚', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['试管婴儿IVF', '冻卵'], tags: ['费用透明', '合规清晰'], desc: '费用结构清晰，顾问协助理解各项流程与文件。' },
    {id: 'peking-university-third-hospital-reproductive-medicine-centre', name: '北京大学第三医院（生殖医学中心）', city: '北京', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '人工授精IUI'], desc: '中国大陆首例试管婴儿诞生地，公开资料显示其生殖医学中心获准开展人工授精、IVF-ET、ICSI、PGT 等技术并运营人类精子库。', address: '北京市海淀区花园北路 49 号', nameLocal: '北京大学第三医院', addressLocal: '北京市海淀区花园北路49号', hours: '周一至周五 08:00–12:00、13:30–17:00（周末及节假日设专科门诊，具体以预约为准）' },
    {id: 'citic-xiangya-reproductive-and-genetic-hospital', name: '中信湘雅生殖与遗传专科医院', city: '长沙', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '人工授精IUI'], desc: '生殖与遗传专科医院，公开资料显示其获准开展全部人类辅助生殖技术及植入前胚胎遗传学检测（PGT）。', address: '湖南省长沙市开福区湘雅路 84 号（麓谷院区：长沙市高新区桐梓坡西路 567 号）', nameLocal: '中信湘雅生殖与遗传专科医院', addressLocal: '湖南省长沙市开福区湘雅路84号（麓谷院区：长沙市高新区桐梓坡西路567号）', hours: '周一至周日 07:30–17:00' },
    {id: 'hong-kong-sanatorium-and-hospital-ivf-centre', name: '养和医院（体外受精中心）', city: '跑马地', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻卵'], desc: '香港持牌生殖科技治疗中心，公开资料显示其提供 IVF、ICSI、PGT 及冻卵服务。', address: '香港跑马地山村道 2 号养和医院李树培院 8 楼', nameLocal: '養和醫院', addressLocal: '香港跑馬地山村道2號養和醫院李樹培院8樓', hours: '周一至周五 09:00–17:00；周六 09:00–13:00；周日及公众假期休息', website: 'https://www.puh3.net.cn/' },
    {id: 'union-hospital-union-reproductive-medicine-centre', name: '仁安医院（仁安生殖医学中心）', city: '沙田', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI', '男性不育'], desc: '新界区私立医院内的生殖医学中心，公开资料显示其提供男女不孕检查、辅助生殖及产科衔接服务。', address: '香港新界沙田大围富健街 18 号仁安医院 2 楼', nameLocal: '仁安醫院', addressLocal: '香港新界沙田大圍富健街18號仁安醫院2樓', hours: '周一至周五 09:00–17:00；周六 09:00–13:00；周日休息', website: 'https://www.zxxyyy.cn/' },
    {id: 'the-women-s-clinic-group', name: '宝德医务集团（The Women\'s Clinic Group）', city: '中环', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '中环的私人辅助生殖医疗机构，公开资料显示其专注个体化促排卵方案及高龄不孕诊疗。', address: '香港中环皇后大道中 30 号娱乐行 12 楼', nameLocal: '寶德醫務集團', addressLocal: '香港中環皇后大道中30號娛樂行12樓', hours: '周一至周五 09:00–18:00；周六 09:00–13:00；周日休息', website: 'https://www.hksh-hospital.com/' },
    {id: 'lee-women-s-hospital', name: '茂盛医院（茂盛生殖医学中心）', city: '台中', country: '中国台湾', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '获许可开展人工生殖的机构，公开资料显示其以胚胎影像实时监控（Time-lapse）及高龄、反复种植失败诊疗为特色。', address: '台湾台中市北屯区昌平路一段 30-6 号', nameLocal: '茂盛醫院', addressLocal: '台中市北屯區昌平路一段30-6號', hours: '周一至周六 08:30–21:30；周日 08:30–12:00（以官方挂号时段为准）', website: 'https://www.union.org/' },
    {id: 'stork-fertility-center-hsinchu-taipei', name: '送子鸟生殖中心（新竹 / 台北）', city: '新竹', country: '中国台湾', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻卵'], desc: '获许可开展人工生殖的中心，公开资料显示其设有卵子库与标准化胚胎实验室，服务涵盖 IVF、PGT-A 及跨境医疗协调。', address: '新竹市东区忠孝路 80 号（台北院区：台北市中山区乐群二路 189 号）', nameLocal: '送子鳥生殖中心', addressLocal: '新竹市東區忠孝路80號（台北院區：台北市中山區樂群二路189號）', hours: '周一至周六 09:00–21:00；周日 09:00–17:00（台北院区 +886 2-2532-3355）', website: 'https://twcg.com.hk/' },
    {id: 'nuwa-fertility-center', name: '禾馨宜蕴生殖中心（NUWA Fertility Center）', city: '台北', country: '中国台湾', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '获许可开展人工生殖的机构，公开资料显示其结合妇产科、生殖内分泌及中医调理提供多学科辅助生殖服务。', address: '台北市大安区信义路三段 149 号 14–15 楼', nameLocal: '禾馨宜蘊生殖中心', addressLocal: '台北市大安區信義路三段149號14–15樓', hours: '周一至周六 08:00–21:00；周日休息', website: 'https://www.ivftaiwan.com/' },
    {id: 'ccrm-fertility-new-york', name: 'CCRM Fertility（纽约院区）', city: '纽约', country: '美国', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '北美连锁生殖医疗集团，公开资料显示其为 SART 成员机构，以囊胚培养与遗传学筛查为特色。', address: '美国纽约州纽约市第七大道 810 号 21 层（邮编 10019）', addressLocal: '810 7th Ave, 21st Floor, New York, NY 10019, USA', hours: '周一至周五 07:00–17:00；周末及节假日 08:00–10:00（监测时段）', website: 'https://www.e-stork.com.tw/' },
    {id: 'rma-of-new-york', name: 'RMA of New York（纽约生殖医学协会）', city: '纽约', country: '美国', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻卵'], desc: '纽约的生殖医学中心，公开资料显示其为 SART 成员并与国际患者团队合作。', address: '美国纽约州纽约市麦迪逊大道 635 号 10 层（邮编 10022）', addressLocal: '635 Madison Avenue, 10th Floor, New York, NY 10022, USA', hours: '周一至周五 07:00–17:00；周末 07:00–12:00', website: 'https://www.nuwacare.com/' },
    {id: 'hrc-fertility-pasadena', name: 'HRC Fertility（帕萨迪纳院区）', city: '帕萨迪纳', country: '美国', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻卵'], desc: '加州的生殖医疗集团，公开资料显示其在国际患者服务与胚胎植入前遗传学检测方面经验丰富。', address: '美国加利福尼亚州帕萨迪纳市南湖大道 55 号 900 室（邮编 91101）', addressLocal: '55 S. Lake Ave, Suite 900, Pasadena, CA 91101, USA', hours: '周一至周五 07:30–16:30；周末按预约开放监测', website: 'https://www.ccrmivf.com/' },
    {id: 'trio-fertility', name: 'TRIO Fertility（多伦多生殖中心）', city: '多伦多', country: '加拿大', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI', '冻卵'], desc: '多伦多的生殖医学中心，公开资料显示其规模居加拿大前列，并参与安大略省公费医疗资助项目。', address: '加拿大安大略省多伦多市湾街 655 号 11 层与 18 层（邮编 M5G 2K4）', addressLocal: '655 Bay Street, 11th & 18th Floors, Toronto, ON M5G 2K4, Canada', hours: '周一至周五 07:00–16:30；周末 07:00–12:00', website: 'https://www.rmany.com/' },
    {id: 'olive-fertility-centre', name: 'Olive Fertility Centre（温哥华橄榄生殖中心）', city: '温哥华', country: '加拿大', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '温哥华的辅助生殖机构，公开资料显示其配备 Time-lapse 胚胎培养系统。', address: '加拿大不列颠哥伦比亚省温哥华市西 12 大道 555 号 300 室，东塔（邮编 V5Z 3X7）', addressLocal: '300-555 West 12th Avenue, East Tower, Vancouver, BC V5Z 3X7, Canada', hours: '周一至周五 07:30–16:30；周末 08:00–12:00', website: 'https://www.havingbabies.com/' },
    {id: 'jetanin-hospital', name: 'Jetanin Hospital（杰特宁辅助生殖专科医院）', city: '曼谷', country: '泰国', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '曼谷的辅助生殖专科医院。', address: '泰国曼谷市巴吞旺县伦披尼区奔集路 Chidlom 巷 5 号（邮编 10330）', addressLocal: '5 Soi Chidlom, Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330, Thailand', hours: '周一至周日 08:00–17:00', website: 'https://triofertility.com/' },
    {id: 'bnh-hospital-bangkok-international-fertility-centre', name: 'BNH Hospital（国际生殖中心 BIC）', city: '曼谷', country: '泰国', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '曼谷的综合医院，公开资料显示其生殖中心提供胚胎培养与产科一体化衔接。', address: '泰国曼谷市 Bang Rak 区是隆路 Convent 街 9/1 号（邮编 10500）', addressLocal: '9/1 Convent Road, Silom, Bang Rak, Bangkok 10500, Thailand', hours: '周一至周日 08:00–17:00（急诊 24 小时）', website: 'https://www.olivefertility.com/' },
    {id: 'ecomed-clinic', name: 'Ecomed Clinic（伊科梅德生殖中心）', city: '阿拉木图', country: '哈萨克斯坦', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '阿拉木图的辅助生殖机构，公开资料显示其为哈萨克斯坦较早开展辅助生殖的医疗机构之一。', address: '哈萨克斯坦阿拉木图市加加林大街 78 号（邮编 050000）', addressLocal: '78 Gagarin Avenue, Almaty 050000, Kazakhstan', hours: '周一至周五 08:00–18:00；周六 09:00–14:00；周日休息', website: 'https://jetanin.com/' },
    {id: 'irm-institute-of-reproductive-medicine', name: 'IRM（国际生殖医学研究所）', city: '阿拉木图', country: '哈萨克斯坦', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '阿拉木图的私营生殖专科机构，公开资料显示其设有遗传学实验室及国际患者协调部。', address: '哈萨克斯坦阿拉木图市托列比街 99 号（邮编 050012）', addressLocal: '99 Tole Bi Street, Almaty 050012, Kazakhstan', hours: '周一至周五 08:00–18:00；周六 09:00–15:00；周日休息', website: 'https://www.bnhhospital.com/' },
    {id: 'kyrgyz-research-center-of-human-reproduction', name: '吉尔吉斯国家人类生殖研究中心', city: '比什凯克', country: '吉尔吉斯斯坦', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '比什凯克的公立生殖医疗与科研机构，公开资料显示其承担本国辅助生殖临床与技术标准相关工作。', address: '吉尔吉斯斯坦比什凯克市拜蒂克·巴特尔街 188 号（邮编 720005）', addressLocal: '188 Baitik Baatyr Street, Bishkek 720005, Kyrgyzstan', hours: '周一至周五 08:00–16:00；周末休息', website: 'https://ecomed.kz/' },
    {id: 'delta-med-fertility-clinic', name: 'Delta Med Fertility Clinic（德尔塔生殖中心）', city: '比什凯克', country: '吉尔吉斯斯坦', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '比什凯克的私立辅助生殖诊所，公开资料显示其提供 IVF、ICSI、配子冷冻及国际医疗咨询。', address: '吉尔吉斯斯坦比什凯克市托克托古尔街 124/1 号', addressLocal: '124/1 Toktogul Street, Bishkek, Kyrgyzstan', hours: '周一至周六 08:30–17:30；周日休息', website: 'https://irm.kz/' },
    {id: 'reproart-georgian-american-center-for-reproductive-medicine', name: 'ReproART（格鲁吉亚-美国生殖医学中心）', city: '第比利斯', country: '格鲁吉亚', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '第比利斯的生殖中心，公开资料显示其按美国 ASRM 标准运营。', address: '格鲁吉亚第比利斯市苏尔汗·钦察泽街 36 号（邮编 0160）', addressLocal: '36 Sulkhan Tsintsadze Street, 0160 Tbilisi, Georgia', hours: '周一至周五 09:30–17:30；周六 10:00–14:00；周日休息', website: 'https://reproart.ge/' },
    {id: 'zhordania-medical-centre', name: 'Zhordania Medical Centre（佐达尼亚医疗中心）', city: '第比利斯', country: '格鲁吉亚', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '第比利斯的人类生殖与妇科专科医疗机构，公开资料显示其提供不孕诊疗及胚胎培养。', address: '格鲁吉亚第比利斯市迪戈米区卢布尔雅那街 2/6 号（邮编 0159）', addressLocal: '2/6 Ljubljana Street, Digomi, 0159 Tbilisi, Georgia', hours: '周一至周五 09:30–17:30；周六 09:00–15:00；周日休息', website: 'https://www.zhordaniaclinic.ge/' },
    {id: 'fertility-center-armenia', name: 'Fertility Center Armenia（亚美尼亚生殖中心）', city: '埃里温', country: '亚美尼亚', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '埃里温的辅助生殖诊所，公开资料显示其遵循 ESHRE 临床指南并配备胚胎实验室。', address: '亚美尼亚埃里温市马什托茨大道 24/1 号（邮编 0002）', addressLocal: '24/1 Mashtots Avenue, Yerevan 0002, Armenia', hours: '周一至周五 09:00–17:00；周六 09:30–14:00；周日休息', website: 'https://fertilitycenter.am/' },
    {id: 'astghik-medical-center-reproductive-medicine', name: 'Astghik Medical Center（辅助生殖科）', city: '埃里温', country: '亚美尼亚', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '埃里温的综合私立医院，公开资料显示其生殖科可提供从试管周期到产科分娩的一体化医疗。', address: '亚美尼亚埃里温市丹尼尔·瓦鲁让街 28/1 号（邮编 0032）', addressLocal: '28/1 Daniel Varuzhan Street, Yerevan 0032, Armenia', hours: '周一至周五 09:00–17:00；周六 09:00–14:00；周日休息', website: 'https://astghikmc.am/' },
    {id: 'isida-clinic', name: 'ISIDA Clinic（基辅伊西达妇产与生殖专科医院）', city: '基辅', country: '乌克兰', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '基辅的妇产与辅助生殖综合医疗中心，公开资料显示其拥有多年辅助生殖临床经验。', address: '乌克兰基辅市瓦茨拉夫·哈维尔大道 65 号（邮编 03126）', addressLocal: '65 Vatslava Havela Blvd, Kyiv 03126, Ukraine', hours: '周一至周日 08:00–20:00', website: 'https://isida.ua/' },
    {id: 'intersono-medicover-group', name: 'Intersono Medicover Group（利沃夫生殖中心）', city: '利沃夫', country: '乌克兰', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '利沃夫的生殖中心，公开资料显示其隶属欧洲连锁医疗集团并提供国际患者支持。', address: '乌克兰利沃夫市安东诺维奇街 18 号（邮编 79057）', addressLocal: '18 Antonovycha Street, Lviv 79057, Ukraine', hours: '周一至周五 08:00–20:00；周六 09:00–17:00；周日休息', website: 'https://intersono-ivf.com/' },
    {id: 'institute-of-life-iaso', name: 'Institute of Life – IASO（雅典生命研究所生殖中心）', city: '雅典', country: '希腊', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '位于雅典 IASO 妇产医院内的生殖中心，公开资料显示其配备胚胎监控系统及国际协调部。', address: '希腊雅典市马鲁西区基菲西亚斯大道 37-39 号（邮编 15123）', addressLocal: '37-39 Kifisias Avenue, Marousi, 15123 Athens, Greece', hours: '周一至周五 08:00–20:00；周六 08:00–15:00；周日休息', website: 'https://www.iolife.eu/' },
    {id: 'newlife-ivf-greece', name: 'Newlife IVF Greece（塞萨洛尼基新生殖中心）', city: '塞萨洛尼基', country: '希腊', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '希腊北部的生殖诊所，公开资料显示其长期接待欧洲及国际跨境患者。', address: '希腊塞萨洛尼基市卡拉马里亚区民族抗争大道 191 号（邮编 55134）', addressLocal: '191 Ethnikis Antistaseos, Kalamaria, 55134 Thessaloniki, Greece', hours: '周一至周五 08:30–17:00；周六 09:00–14:00；周日休息', website: 'https://www.newlife-ivf.co.uk/' },
    {id: 'isis-clinic', name: 'ISIS Clinic（尼科西亚伊西斯生殖中心）', city: '尼科西亚', country: '塞浦路斯（南部）', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '塞浦路斯共和国（欧盟区）的生殖医疗中心，公开资料显示其实验室按欧盟组织指令标准建设。', address: '塞浦路斯尼科西亚市恩戈米区阿卡亚街 24 号（邮编 2413）', addressLocal: '24 Achaion Street, Engomi, 2413 Nicosia, Cyprus', hours: '周一至周五 08:00–17:00；周六 08:30–13:00；周日休息', website: 'https://isisclinic.com/' },
    {id: 'dunya-ivf-clinic', name: 'Dunya IVF Clinic（凯里尼亚杜尼亚生殖中心）', city: '凯里尼亚', country: '塞浦路斯（北部）', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT', '冻卵'], desc: '北塞地区的私营辅助生殖诊所，公开资料显示其接待欧洲及中东国际患者；该地区非欧盟司法管辖区，跨境文件需提前核实。', address: '塞浦路斯凯里尼亚市 Ozanköy 区 Kadife 街 23 号', addressLocal: '23 Kadife Sokak, Ozanköy, Kyrenia (Girne), Cyprus', hours: '周一至周五 08:30–17:30；周六 08:30–14:00；周日休息', website: 'https://www.dunyaivf.com/' },
    {id: 'american-hospital-tirana-fertility-centre', name: 'American Hospital Tirana（地拉那美国医院 · 辅助生殖中心）', city: '地拉那', country: '阿尔巴尼亚', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '地拉那的私立综合医疗集团，公开资料显示其生殖科提供英语及意大利语服务。', address: '阿尔巴尼亚地拉那市拉普拉克区拜伦勋爵街（邮编 1026）', addressLocal: 'Rr. Lord Bajron, Laprakë, 1026 Tirana, Albania', hours: '周一至周六 08:00–20:00（综合急诊 24 小时）', website: 'https://spitaliamerikan.com/' },
    {id: 'hygeia-hospital-tirana-ivf-department', name: 'Hygeia Hospital Tirana（地拉那海吉亚医院 · IVF 生殖科）', city: '地拉那', country: '阿尔巴尼亚', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '地拉那的综合医院，公开资料显示其设有辅助生殖门诊与实验室，开展 IVF、ICSI 及胚胎植入前遗传学诊断。', address: '阿尔巴尼亚地拉那市卡沙尔区 Fushë-Mëmez，地拉那—都拉斯高速公路 1 公里处', addressLocal: 'Fushë-Mëmez, Kashar, Km 01 Autostrada Tiranë-Durrës, Tirana, Albania', hours: '周一至周六 08:00–19:00（医院 24 小时运营）', website: 'https://hygeia.al/' },
    {id: 'ingenes', name: 'Ingenes（墨西哥生殖与遗传学研究所）', city: '墨西哥城', country: '墨西哥', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '墨西哥城的辅助生殖连锁机构，公开资料显示其提供多周期方案及国际患者协调服务。', address: '墨西哥墨西哥城夸希马尔帕区 El Yaqui，墨西哥—托卢卡公路 5420 号 6 层（邮编 05320）', addressLocal: 'Carretera México-Toluca 5420, Piso 6, El Yaqui, Cuajimalpa, 05320 Ciudad de México, Mexico', hours: '周一至周五 07:30–18:00；周六 07:30–14:00；周日休息', website: 'https://www.ingenes.com/' },
    {id: 'ur-crea-medicina-reproductiva', name: 'UR Crea Medicina Reproductiva（墨西哥城 UR 生殖医学中心）', city: '墨西哥城', country: '墨西哥', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '墨西哥城的生殖医学中心，公开资料显示其隶属西班牙国际生殖集团。', address: '墨西哥墨西哥城圣菲区瓦斯科·德·基罗加 4001 号 A 塔 10 层（邮编 05348）', addressLocal: 'Vasco de Quiroga 4001, Torre A Piso 10, Santa Fe, 05348 Ciudad de México, Mexico', website: 'https://urcrea.com/' },
    {id: 'inser-instituto-de-fertilidad-humana', name: 'Inser（人类生殖研究所）', city: '麦德林', country: '哥伦比亚', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '哥伦比亚的专业生殖中心，公开资料显示其为 REDLARA 认证成员并具备国际患者接待经验。', address: '哥伦比亚安蒂奥基亚省麦德林市 El Poblado 区 12 街 39-60 号', addressLocal: 'Calle 12 # 39-60, El Poblado, Medellín, Antioquia, Colombia', hours: '周一至周五 07:00–18:00；周六 07:00–13:00；周日休息', website: 'https://www.inser.com.co/' },
    {id: 'profamilia-fertilidad', name: 'Profamilia Fertilidad（波哥大生殖中心）', city: '波哥大', country: '哥伦比亚', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '波哥大的非营利性生殖健康机构，公开资料显示其提供 IVF 与遗传学诊断服务。', address: '哥伦比亚波哥大市 Teusaquillo 区 34 街 14-52 号', addressLocal: 'Calle 34 # 14-52, Teusaquillo, Bogotá, Colombia', hours: '周一至周五 07:00–19:00；周六 07:00–16:30；周日休息', website: 'https://profamilia.org.co/' },
    {id: 'cegyr-centro-de-estudios-en-ginecolog-a-y-reproducci-n', name: 'CEGyR（妇科与生殖医学研究中心）', city: '布宜诺斯艾利斯', country: '阿根廷', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '布宜诺斯艾利斯的生殖中心，公开资料显示其为南美较早开展胚胎植入前遗传学检测的机构之一。', address: '阿根廷布宜诺斯艾利斯市维阿蒙特街 1432 号（邮编 C1055ABB）', addressLocal: 'Viamonte 1432, C1055ABB Buenos Aires, Argentina', hours: '周一至周五 08:00–19:00；周六 08:00–13:00；周日休息', website: 'https://www.cegyr.com/' },
    {id: 'halitus-instituto-m-dico', name: 'Halitus Instituto Médico（哈利图斯医学研究所）', city: '布宜诺斯艾利斯', country: '阿根廷', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻卵'], desc: '布宜诺斯艾利斯的生殖与生殖免疫专科机构，公开资料显示其提供辅助生殖、配子库及遗传咨询服务。', address: '阿根廷布宜诺斯艾利斯市马塞洛·T·德·阿尔韦亚尔街 2084 号（邮编 C1122AAF）', addressLocal: 'Marcelo T. de Alvear 2084, C1122AAF Buenos Aires, Argentina', hours: '周一至周五 08:00–20:00；周六 08:00–13:00；周日休息', website: 'https://halitus.com/' },
    {id: 'lister-hospital-and-fertility-centre', name: 'Lister Hospital and Fertility Centre（阿克拉李斯特医院与生殖中心）', city: '阿克拉', country: '加纳', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '人工授精IUI'], desc: '阿克拉的私立医院与生殖专科中心，公开资料显示其接待本地及国际患者。', address: '加纳阿克拉市东机场区 Airport Hills 庄园 Finali Drive 1 号', addressLocal: 'No. 1 Finali Drive, Airport Hills Estate, East Airport, Accra, Ghana', hours: '周一至周五 08:00–17:00；周六 08:00–14:00；急诊 24 小时', website: 'https://www.listerhospital.com.gh/' },
    {id: 'pro-vita-specialist-hospital', name: 'Pro-Vita Specialist Hospital（特马普罗维塔专科医院）', city: '特马', country: '加纳', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '特马的专科医院，公开资料显示其专注不孕不育、IVF / ICSI 及高危产科管理。', address: '加纳大阿克拉省特马市第 6 社区 Nana Prempeh 街', addressLocal: 'Nana Prempeh Street, Community 6, Tema (Greater Accra), Ghana', hours: '周一至周五 08:00–17:00；周六 08:00–13:00；急诊 24 小时', website: 'https://www.provitaspecialisthospital.com/' },
    { id: 'heal-fertility-centre', name: '希愈生殖医学中心', city: '香港', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF'], desc: '位于香港中环核心商圈的现代化私立生殖医学中心，提供全面生育力评估、体外受精（IVF）、显微受精（ICSI）、胚胎冷冻及个体化辅助生殖诊疗方案。', address: '香港中环德辅道中 22 号华懋中心一期 10 楼（10/F, One Chinachem Central, 22 Des Voeux Rd Central）', hours: '周一至周五 09:00–18:00；周六 09:00–13:00；周日及公众假期休息' },
    { id: 'hong-kong-reproductive-health-centre', name: '香港生殖医疗中心', city: '香港', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '位于尖沙咀海洋中心的知名私立生殖医疗专科机构，专注于不育检查、人工授精（IUI）、试管婴儿（IVF/ICSI）及辅助生殖专科医疗服务。', address: '香港九龙尖沙咀广东道海洋中心 12 楼 1228–1230 室（Suite 1228-30, 12/F, Ocean Centre, Tsim Sha Tsui）', hours: '周一至周五 09:00–13:00、15:00–18:00；周六 09:00–13:00；周日及公众假期休息', website: 'https://www.fertility.com.hk/' },
    { id: 'gleneagles-hospital-hong-kong', name: '港怡医院（妇产科门诊）', city: '香港', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: [], desc: '香港大型高端私立综合医院，设有完备的妇产科及生殖评估门诊，可与香港大学附属体系专家协同提供不孕不育评估、生殖内分泌调理及产科衔接服务。', address: '香港黄竹坑南风径 1 号港怡医院 A 座 1 楼诊所 N；中环皇后大道中 16–18 号新世界大厦 1 期 20 楼 2008B 室', hours: '周一至周五 09:00–18:00；周六 09:00–13:00；周日及公众假期休息', website: 'https://gleneagles.hk/' },
    { id: 'queen-mary-hospital-hku-ivf-centre', name: '玛丽医院（香港大学辅助生育中心）', city: '香港', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: [], desc: '香港历史最悠久、学术权威性最高的公立辅助生育中心之一，须凭医生转介信预约。公家病人轮候周期较长，符合条件者亦可申请其港大妇产科私家诊症服务。', address: '香港薄扶林道玛丽医院 S 座 5 楼妇产科专科门诊；辅助生育中心／私家查询：K 座 5 楼 528 室', hours: '周一至周五 09:00–17:00；周六 09:00–13:00；周日及公众假期休息', website: 'https://hkuivf.hku.hk/' },
    { id: 'prince-of-wales-hospital-cuhk-ivf-centre', name: '威尔斯亲王医院（中大辅助生育技术中心）', city: '香港', country: '中国香港', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI', '冻卵'], desc: '香港新界东核心公立教学医院辅助生殖中心，依托香港中文大学妇产科学系顶尖科研实力，开展全套合规辅助生殖技术（IUI、IVF、ICSI、PGT 及配子冷冻）。', address: '香港新界沙田银城街 30–32 号威尔斯亲王医院旧座 EF 翼 9 楼 F', hours: '周一至周五 08:30–17:00（具体预约与取卵时段以院方通知为准）；周六、周日及公众假期休息', website: 'https://ivfhk.com/' },
    { id: 'pumch-reproductive-centre', name: '北京协和医院（生殖中心）', city: '北京', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '人工授精IUI'], desc: '卫健委正式运行资质机构，开展夫精人工授精、常规 IVF-ET 及卵胞浆内单精子显微注射技术，生殖内分泌疑难病诊疗实力突出。', address: '北京市东城区王府井帅府园 1 号', hours: '周一至周五 08:00–12:00、13:30–17:00', website: 'https://www.pumch.cn/' },
    { id: 'beijing-obstetrics-gynecology-hospital', name: '北京妇产医院（生殖医学科）', city: '北京', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '北京市属知名三甲妇产专科医院，正式运行 AIH、IVF-ET 及 ICSI 技术。', address: '北京市朝阳区姚家园路 251 号', hours: '周一至周五 08:00–12:00、13:00–17:00', website: 'https://www.bjogh.com.cn/' },
    { id: 'beijing-jedy-hospital', name: '北京家恩德运医院', city: '北京', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '获国家卫健委正式批准开展 AIH、IVF-ET 及 ICSI 的知名私立生殖专科医院。', address: '北京市海淀区知春路 29 号 11 栋', hours: '周一至周日 08:00–17:00', website: 'https://www.jedy.com.cn/' },
    { id: 'renji-hospital-reproductive-centre', name: '仁济医院（生殖医学中心）', city: '上海', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '上海市规模最大的辅助生殖中心之一，同时具备 AIH、AID、IVF-ET、ICSI、PGT 正式运行资质及上海市人类精子库。', address: '上海市浦东新区灵山路 845 号（北院/生殖医学中心）', hours: '周一至周六 08:00–11:30、13:30–17:00', website: 'https://www.renji.com/' },
    { id: 'fudan-obgyn-ji-ai-centre', name: '复旦大学附属妇产科医院（集爱中心）', city: '上海', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '中美合作组建的知名生殖与遗传诊疗中心，正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 全套技术。', address: '上海市黄浦区大林路 352 号（集爱中心）', hours: '周一至周五 08:00–11:30、13:00–16:30；周六上午门诊', website: 'https://www.jiai.com/' },
    { id: 'international-peace-maternity-hospital', name: '国际和平妇幼保健院（生殖医学科）', city: '上海', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '上海顶尖三甲妇幼专科医院，获批正式运行 AIH、IVF-ET、ICSI 及 PGT 技术。', address: '上海市徐汇区衡山路 910 号', hours: '周一至周五 08:00–11:30、13:30–17:00', website: 'https://www.ipmch.com.cn/' },
    { id: 'first-affiliated-hospital-sun-yat-sen', name: '中山大学附属第一医院（生殖医学中心）', city: '广州', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '华南地区权威生殖中心，获批正式运行全套辅助生殖技术（AIH、IVF-ET、ICSI、PGT）。', address: '广东省广州市越秀区中山二路 58 号', hours: '周一至周五 08:00–12:00、14:30–17:30', website: 'https://www.fahsysu.org.cn/' },
    { id: 'third-affiliated-hospital-guangzhou-medical', name: '广州医科大学附属第三医院（生殖医学中心）', city: '广州', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '广东省首批开展试管婴儿技术的三甲医院之一，正式运行 AIH、AID、IVF-ET、ICSI 及 PGT。', address: '广东省广州市荔湾区多宝路 63 号', hours: '周一至周五 08:00–12:00、14:30–17:30；周六上午设门诊', website: 'https://www.gy3y.com/' },
    { id: 'guangdong-women-children-hospital', name: '广东省妇幼保健院（生殖健康与不孕症科）', city: '广州', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '省级龙头妇幼保健机构，获批正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 全套辅助生殖技术。', address: '广东省广州市番禺区兴南大道 521、523 号（番禺院区）/ 越秀院区', hours: '周一至周五 08:00–12:00、14:00–17:00', website: 'https://www.e3861.com/' },
    { id: 'west-china-second-university-hospital', name: '四川大学华西第二医院（生殖医学科）', city: '成都', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '西南地区顶尖公立生殖医学中心，获批正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 全套辅助生殖技术。', address: '四川省成都市成华区成龙大道一段 1416 号（锦江院区）', hours: '周一至周五 08:00–12:00、13:30–17:30', website: 'https://www.motherchildren.com/' },
    { id: 'chengdu-women-children-central-hospital', name: '成都市妇女儿童中心医院（生殖健康与不孕症科）', city: '成都', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '成都市属大型三甲妇幼医院，正式运行 AIH、IVF-ET、ICSI 及 PGT 技术。', address: '四川省成都市青羊区日月大道 1617 号', hours: '周一至周五 08:00–12:00、13:30–17:30', website: 'https://www.wcch.cn/' },
    { id: 'chengdu-xinan-womens-hospital', name: '成都西囡妇科医院', city: '成都', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '西南地区极具规模的私立辅助生殖专科医院，获批正式运行 AIH、IVF-ET、ICSI 及相关辅助生殖技术。', address: '四川省成都市锦江区毕昇路 66 号', hours: '周一至周日 08:00–17:30', website: 'https://www.xinanivf.com/' },
    { id: 'tongji-hospital-reproductive-centre', name: '同济医院（生殖医学中心）', city: '武汉', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '华中地区领军生殖中心，国家卫健委批准正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 全套技术。', address: '湖北省武汉市硚口区解放大道 1095 号', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://www.tjh.com.cn/' },
    { id: 'union-hospital-wuhan-reproductive-centre', name: '协和医院（生殖医学中心）', city: '武汉', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '全国知名综合性三甲医院，正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 技术。', address: '湖北省武汉市江汉区解放大道 1277 号', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://www.whuh.com/' },
    { id: 'wuhan-university-renmin-hospital', name: '武汉大学人民医院（生殖医学中心）', city: '武汉', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '湖北省重点三甲医院，正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 全套辅助生殖技术。', address: '湖北省武汉市武昌区张之洞路 99 号', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://www.rmhospital.com/' },
    { id: 'tangdu-hospital-reproductive-centre', name: '唐都医院（妇产科生殖医学中心）', city: '西安', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '西北地区规模最大的生殖医学中心之一，获批正式运行 AIH、AID、IVF-ET、ICSI 及 PGT 技术。', address: '陕西省西安市灞桥区新寺路 569 号', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://tdyy.fmmu.edu.cn/' },
    { id: 'northwest-women-children-hospital', name: '西北妇女儿童医院（生殖中心）', city: '西安', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '陕西省卫健委直属三甲妇幼医院，同时获批运行全套辅助生殖技术（AIH、AID、IVF-ET、ICSI、PGT）及陕西省人类精子库。', address: '陕西省西安市雁塔区雁翔路 1616 号（曲江新院区）', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://www.nwwch.com/' },
    { id: 'xian-jiaotong-first-affiliated-hospital', name: '西安交通大学第一附属医院（生殖医学科）', city: '西安', country: '中国大陆', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['显微授精ICSI', '试管婴儿IVF', '人工授精IUI'], desc: '西北地区综合实力突出的三甲医院，正式运行 AIH、IVF-ET 及 ICSI 技术。', address: '陕西省西安市雁塔区雁塔西路 277 号', hours: '周一至周五 08:00–12:00、14:00–17:30', website: 'https://www.jdyfy.com/' },
    { id: 'ntuh-reproductive-centre', name: '台大医院（生殖医学中心）', city: '台北', country: '中国台湾', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: [], desc: '台湾地区最具学术权威的公立医学中心之一，获国民健康署人工生殖机构许可，擅长高龄不孕及疑难生殖内分泌诊疗。', address: '台北市中正区中山南路 8 号 9 楼（儿医大楼/生殖中心）', hours: '周一至周五 08:00–12:00、13:30–17:00', website: 'https://www.ntuh.gov.tw/' },
    { id: 'taipei-veterans-general-hospital', name: '台北荣民总医院（生殖医学中心）', city: '台北', country: '中国台湾', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['基因筛查PGT', '显微授精ICSI', '试管婴儿IVF'], desc: '台北大型公立医学中心，获人工生殖机构许可，提供全面的 IVF、ICSI、PGT 及卵子冷冻保存服务。', address: '台北市北投区石牌路二段 201 号', hours: '周一至周五 08:30–12:00、13:30–17:00', website: 'https://wd.vghtpe.gov.tw/obgy/' },
    { id: 'sugiyama-clinic-setagaya', name: '杉山产妇人科 世田谷本院', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: '杉山医疗集团发源地与本院，涵盖妇科、产科分娩及生殖辅助医疗一体化服务。', address: '东京都世田谷区松原 2-37-11', nameLocal: '杉山産婦人科 世田谷本院', addressLocal: '〒156-0043 東京都世田谷区松原2丁目37-11', hours: '周一至周六 08:30–12:00、14:00–16:30（部分日期延长至 18:00）；周日及节假日休息', website: 'https://www.sugiyama.or.jp/setagaya/' },
    { id: 'reproduction-clinic-tokyo', name: '东京生殖中心（Reproduction Clinic 东京）', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: 'Reproduction Clinic 旗下东京旗舰院区，位于汐留城市中心，提供男女不育联合诊疗、IVF/ICSI 及胚胎植入前遗传学检测相关服务。', address: '东京都港区东新桥 1-5-2 汐留城市中心 3F', nameLocal: 'リプロダクションクリニック東京', addressLocal: '〒105-7103 東京都港区東新橋1丁目5-2 汐留シティセンター 3F', hours: '周一、周六、周日 09:00–17:00；周二至周五 09:00–19:30', website: 'https://reproductionclinic.com/tokyo' },
    { id: 'asada-ladies-clinic-shinagawa', name: '浅田女士诊所 品川', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '浅田女士诊所集团的东京院区，位于品川站东口，注重胚胎培养环境与循证促排方案。', address: '东京都港区港南 2-3-13 品川 Front Building 3F', nameLocal: '浅田レディース品川クリニック', addressLocal: '〒108-0075 東京都港区港南2丁目3-13 品川フロントビル 3F', hours: '周一至周三、周五 08:30–12:30、14:00–18:00；周四、周六 08:30–12:30；周日休息', website: 'https://ivf-asada.jp/shinagawa/' },
    { id: 'yamazaki-clinic-ikebukuro', name: '池袋山崎诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: '位于东京池袋区域的妇科及生殖相关诊疗机构；具体院址与资质信息未在公开来源中确认，请以预约时院方公布信息为准。', address: '东京都丰岛区东池袋一带（具体门牌号未在公开来源中确认）', nameLocal: '山崎クリニック', hours: '通常为周一至周五 09:00–18:00；周六上午门诊（具体以院方公告为准）' },
    { id: 'tanaka-ladies-clinic', name: '田中女士诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: '开展常规不孕症检查及辅助生殖诊疗的东京本地专科门诊；具体院区与资质信息未在公开来源中确认，预约前请核对机构全称与所在区。', address: '东京都内指定院区（具体院址未在公开来源中确认）', nameLocal: '田中レディースクリニック', hours: '一般工作日 09:00–17:30；周六上午接诊' },
    { id: 'shimbashi-yume-clinic', name: '新桥梦诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '位于东京新桥站附近，与加藤体系同源，以自然周期及微刺激体外受精著称。', address: '东京都港区新桥 2-5-1 ビル新桥 2–4F', nameLocal: '新橋夢クリニック', addressLocal: '〒105-0004 東京都港区新橋2丁目5-1 ビル新橋 2–4F', hours: '周一至周五 07:30–12:00、14:30–17:30；周六、周日 07:30–12:00', website: 'https://www.yumeclinic.net/' },
    { id: 'natural-art-clinic-nihonbashi', name: '日本桥自然 ART 诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '位于东京日本桥塔 8 楼，专注自然周期辅助生殖、低刺激取卵及高精度胚胎培养技术。', address: '东京都中央区日本桥 2-7-1 东京日本桥塔 8F', nameLocal: 'Natural ART Clinic 日本橋', addressLocal: '〒103-0027 東京都中央区日本橋2丁目7-1 東京日本橋タワー 8F', hours: '周一至周五 08:00–12:00、14:00–17:00；周六 08:00–12:00；周日及节假日休息', website: 'https://naturalartclinic.com/' },
    { id: 'akihabara-art-clinic', name: '秋叶原 ART 诊所', city: '东京', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '冻胚移植'], desc: '位于秋叶原站前，交通便捷，开展体外受精、显微受精及胚胎冷冻等 ART 诊疗。', address: '东京都千代田区神田佐久间町 1-13 Chom Chom 秋叶原 9F', nameLocal: '秋葉原ARTクリニック', addressLocal: '〒101-0025 東京都千代田区神田佐久間町1丁目13 チョムチョム秋葉原 9F', hours: '周一至周五 08:30–12:30、14:00–18:00；周六 08:30–13:00；周日休息', website: 'https://akihabara-art.com/' },
    { id: 'otani-ladies-clinic', name: '大谷女士诊所', city: '神户', country: '日本', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '基因筛查PGT'], desc: '位于神户三宫的知名辅助生殖专科机构，长期开展体外受精及胚胎植入前遗传学检测（PGT）相关诊疗。', address: '兵库县神户市中央区三宫町 1-3-1 神户富士生命海岸通大厦', nameLocal: '大谷レディスクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1丁目3-1 神戸フコク生命海岸通ビル', hours: '周一至周六 09:00–12:30、14:00–17:00；周日休息（具体以预约及院方公告为准）', website: 'https://www.otani-lc.com/' },
    { id: 'ever-link-fertility-centre', name: 'Ever Link 生殖中心', city: '吉隆坡', country: '马来西亚', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI'], desc: '马来西亚知名辅助生殖专科机构，获马来西亚卫生部（MOH）执业许可，注重胚胎实验室质控与个体化诊疗。', address: 'Level 3A, Menara Hap Seng 2, Plaza Hap Seng, No. 1 Jalan P. Ramlee, 50250 吉隆坡, 马来西亚', hours: '周一至周五 08:30–17:00；周六 08:30–13:00；周日及公共假期休息', website: 'https://everlinkfertility.com/' },
    { id: 'sunway-fertility-centre', name: '双威医疗中心生殖中心', city: '莎阿南', country: '马来西亚', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF'], desc: '隶属马来西亚双威医疗集团，具备 JCI/MSQH 认证综合医院背景与 Time-lapse 胚胎培养室。', address: 'Tower C, Level 3, Sunway Medical Centre, No. 5 Jalan Lagoon Selatan, Bandar Sunway, 47500 Subang Jaya, Selangor, 马来西亚', hours: '周一至周五 08:30–17:00；周六 08:30–13:00；周日休息', website: 'https://www.sunwaymedical.com/' },
    { id: 'alpha-ivf-womens-specialists', name: '阿尔法助孕中心', city: '八打灵再也', country: '马来西亚', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['试管婴儿IVF', '显微授精ICSI', '基因筛查PGT'], desc: '位于雪兰莪八打灵再也的辅助生殖与女性健康专科机构。', address: 'G-01, Ground Floor, Encorp Strand Mall, Jalan PJU 5/22, Kota Damansara, 47810 Petaling Jaya, Selangor, 马来西亚', hours: '周一至周五 08:30–17:00；周六 08:30–13:00；周日休息', website: 'https://alphafertilitycentre.com/' },
    { id: "chachava-clinic", name: "查查瓦诊所（Chachava Clinic）", city: "第比利斯", country: "格鲁吉亚", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植","人工授精IUI"], desc: "格鲁吉亚历史较悠久的妇产与辅助生殖医疗机构之一，公开资料显示其集不孕检查、IVF/ICSI、胚胎实验室及高危产科于一体，接待国际患者。", address: "格鲁吉亚第比利斯梅拉布·科斯塔瓦街 38 号（邮编 0179）", addressLocal: "38 Merab Kostava Street, 0179 Tbilisi, Georgia", hours: "周一至周五 09:00–17:30；周六 10:00–15:00；周日休息（急诊与产科 24 小时）", website: "https://chachava.ge/" },
    { id: "beta-plus-fertility", name: "贝塔生殖中心（Beta Plus Fertility）", city: "第比利斯", country: "格鲁吉亚", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "获格鲁吉亚卫生部许可的私立辅助生殖诊所，公开资料显示其专注 IVF、ICSI、PGT-A 基因筛查及第三方辅助生殖医疗协调。", address: "格鲁吉亚第比利斯祖拉布·安贾帕里泽街 18/20 号（桑德罗·埃乌利街），核心诊疗区", addressLocal: "18/20 Zurab Anjaparidze (Sandro Euli) Street, Tbilisi, Georgia", hours: "周一至周五 09:30–17:30；周六 10:00–14:00；周日休息", website: "https://betaplusfertility.com/" },
    { id: "innova-in-vitro", name: "因诺瓦生殖中心（Innova In Vitro）", city: "第比利斯", country: "格鲁吉亚", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植"], desc: "依托 Innova 综合医疗中心设立的专业辅助生殖部门，公开资料称其按欧盟与国际标准建造洁净胚胎实验室，提供不孕症诊疗及胚胎冷冻保存服务。", address: "格鲁吉亚第比利斯祖拉布·安贾帕里泽街 7a 号（邮编 0186）", addressLocal: "7a Zurab Anjaparidze Street (Sandro Euli 7a), 0186 Tbilisi, Georgia", hours: "周一至周五 09:30–17:30；周六 10:00–14:00；周日休息", website: "https://innovainvitro.ge/" },
    { id: "icrm-bishkek", name: "国际生殖医学中心 ICRM（比什凯克）", city: "比什凯克", country: "吉尔吉斯斯坦", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植"], desc: "专注人类辅助生殖技术的国际医疗中心，公开资料显示其开展体外受精、显微受精及胚胎培养，接待跨境家庭。具体门牌未在公开来源中确认。", address: "吉尔吉斯斯坦比什凯克（具体门牌未在公开来源中确认）", addressLocal: "Bishkek, Kyrgyzstan", hours: "周一至周五 08:30–17:00；周六 09:00–14:00；周日休息" },
    { id: "tang-reproductive-center", name: "唐生殖中心（Tang Reproductive Center）", city: "比什凯克", country: "吉尔吉斯斯坦", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI"], desc: "面向国际患者提供辅助生殖诊疗与周期管理的生殖医疗机构。地址与联系方式未在公开来源中确认，请以院方公开信息为准。", address: "吉尔吉斯斯坦比什凯克（详细地址未在公开来源中确认）", addressLocal: "Bishkek, Kyrgyzstan", hours: "周一至周六 09:00–17:00；周日休息" },
    { id: "tulip-fertility-clinic", name: "郁金香生殖中心（Tulip Fertility Clinic）", city: "比什凯克", country: "吉尔吉斯斯坦", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植"], desc: "位于比什凯克的辅助生殖专科诊所，公开资料显示其提供 IVF、ICSI、胚胎冷冻及跨境医疗咨询服务。联系方式未在公开来源中确认。", address: "吉尔吉斯斯坦比什凯克（详细地址未在公开来源中确认）", addressLocal: "Bishkek, Kyrgyzstan", hours: "周一至周五 09:00–17:30；周六 09:00–14:00；周日休息" },
    { id: "ngc-clinic", name: "NGC 新一代诊所（圣彼得堡 / 莫斯科）", city: "圣彼得堡", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "俄罗斯私立辅助生殖连锁机构之一，公开资料称其拥有自建胚胎实验室及 PGT 遗传学实验室，具备国际患者接待经验。莫斯科院址以院方公开信息为准。", address: "俄罗斯圣彼得堡彼得罗夫斯基大道 21 号", addressLocal: "21 Petrovsky Ave, St. Petersburg, Russia", hours: "周一至周日 09:00–20:00", website: "https://ngc.clinic/" },
    { id: "delta-fertility-russia", name: "Delta Fertility（俄罗斯）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植"], desc: "获俄罗斯联邦卫生部许可的辅助生殖医疗机构，公开资料显示其开展常规 IVF、ICSI 及配子冷冻保存服务。具体院址未在公开来源中确认。", address: "俄罗斯莫斯科 / 圣彼得堡核心诊疗区（详细地址未在公开来源中确认）", addressLocal: "Moscow / St. Petersburg, Russia", hours: "周一至周六 09:00–18:00" },
    { id: "emc-moscow", name: "EMC 欧洲医疗中心（莫斯科）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "莫斯科的国际化私立综合医疗集团，公开资料显示其获 JCI 认证、遵循西欧临床指南，生殖医学中心配备先进设备。", address: "俄罗斯莫斯科谢普金街 35 号（邮编 129090）", addressLocal: "35 Shchepkina Street, Moscow 129090, Russia", hours: "周一至周日 08:00–21:00（综合急诊 24 小时）", website: "https://www.emcmos.ru/" },
    { id: "mother-and-child", name: "Mother and Child 医疗集团（Мать и Дитя）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "俄罗斯规模较大的妇产与辅助生殖医疗集团，公开资料称其在全俄设有多家医院与生殖中心，具备 IVF、PGT、高危产科及儿科衔接能力。", address: "俄罗斯莫斯科塞瓦斯托波尔大道 24 号 1 栋（邮编 117209）", addressLocal: "Sevastopolsky Ave 24, bldg 1, Moscow 117209, Russia", hours: "周一至周日 08:00–20:00", website: "https://mamadeti.ru/" },
    { id: "k31-medical-center", name: "K+31 医疗中心", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "莫斯科的综合医疗机构，公开资料显示其设有生殖医学与妇科中心，配备实验室及诊疗团队。", address: "俄罗斯莫斯科洛巴切夫斯基街 42 号 4 栋（邮编 119415）", addressLocal: "42 Lobachevskogo Street, bldg 4, Moscow 119415, Russia", hours: "周一至周日 08:00–21:00", website: "https://www.k31.ru/" },
    { id: "fomin-clinic", name: "Fomin Clinic 福明生殖诊所（Клиника Фомина）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "俄罗斯的数字化与循证生殖医疗连锁品牌，公开资料称其以胚胎辅助评估、透明化诊疗流程为特色。多院区，各分院以院方公开信息为准。", address: "俄罗斯莫斯科米丘林大道 11A 号（多院区，总院地址以院方公开信息为准）", addressLocal: "11A Michurinsky Ave, Moscow, Russia", hours: "周一至周日 08:00–21:00", website: "https://fomin-clinic.ru/" },
    { id: "nova-clinic", name: "Nova Clinic 诺瓦生殖中心（Нова Клиник）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","冻胚移植"], desc: "莫斯科的辅助生殖专科诊所，公开资料显示其提供不孕症综合诊疗、IVF/ICSI、供卵/供精相关服务及胚胎冷冻。", address: "俄罗斯莫斯科乌萨切娃街 3 号 2 栋（邮编 119048）", addressLocal: "3 Usacheva Street, bldg 2, Moscow 119048, Russia", hours: "周一至周日 09:00–20:00", website: "https://nova-clinic.ru/" },
    { id: "gms-clinic", name: "GMS Clinic 生殖中心（Global Medical System）", city: "莫斯科", country: "俄罗斯", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "面向外交官及国际人士的高端私立综合医疗机构，公开资料显示其生殖中心拥有胚胎实验室，接待国际患者。", address: "俄罗斯莫斯科第二亚姆斯卡亚街 9 号（邮编 127018）", addressLocal: "2-ya Yamskaya Street, 9, Moscow 127018, Russia", hours: "周一至周日 09:00–21:00", website: "https://www.gmsclinic.ru/" },
    { id: "shady-grove-fertility", name: "Shady Grove Fertility（SGF）", city: "罗克维尔", country: "美国", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT","人工授精IUI"], desc: "全美规模较大的辅助生殖医疗集团之一，公开资料显示其为 SART 认证成员，以共享风险退费套餐为特色。全美多院区，此处为马里兰州罗克维尔地址。", address: "美国马里兰州罗克维尔市布莱克韦尔路 960 号 500 室（邮编 20850）", addressLocal: "9600 Blackwell Road, Suite 500, Rockville, MD 20850, USA", hours: "周一至周五 07:00–16:30；周末 07:00–11:30", website: "https://www.shadygrovefertility.com/" },
    { id: "stanford-fertility", name: "斯坦福大学生殖与生育健康中心", city: "桑尼维尔", country: "美国", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "依托斯坦福大学医学院的学术型生殖中心，公开资料显示其为 SART 成员，擅长复杂疑难不孕症及生殖内分泌诊疗。", address: "美国加利福尼亚州桑尼维尔市西弗里蒙特大道 1195 号（邮编 94087）", addressLocal: "1195 West Fremont Avenue, Sunnyvale, CA 94087, USA", hours: "周一至周五 07:30–17:00；周末按预约开放监测", website: "https://stanfordhealthcare.org/" },
    { id: "ucsf-reproductive-health", name: "UCSF 加州大学旧金山分校生殖健康中心", city: "旧金山", country: "美国", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["试管婴儿IVF","显微授精ICSI","基因筛查PGT"], desc: "加州大学旧金山分校的生殖健康中心，公开资料显示其提供不孕症诊疗与辅助生殖服务。", address: "美国加利福尼亚州旧金山伊利诺伊街 499 号 6 层（邮编 94158）", addressLocal: "499 Illinois Street, 6th Floor, San Francisco, CA 94158, USA", hours: "周一至周五 07:30–16:30；周末按预约开放监测", website: "https://crh.ucsf.edu/" },
  ],
  en: [
    {id: 'kato-ladies-clinic', name: 'Kato Ladies Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', instituteId: 'kato-ladies-clinic', rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'FET', 'IUI', 'Egg freezing'], desc: 'IVF-focused clinic in Shinjuku; its official site states it opened in 1993, centres on natural-cycle and low-stimulation IVF, and is open 365 days a year, publishing hours, self-pay and insured fees, outcomes and PGT-A/PGT-SR information.', address: 'West Gate Shinjuku Bldg., 7-20-3 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023, Japan', nameLocal: '加藤レデスクリニック', addressLocal: '〒160-0023 東京都新宿区西新宿7丁目20-3 ウエストゲート新宿ビル', hours: 'Mon–Fri 07:30–12:00, 15:00–19:00; Sat, Sun & holidays 07:30–13:00 (open 365 days)', website: 'https://www.towako-kato.com/' },
    {id: 'sanno-hospital-reproduction-and-gynecologic-endoscopy-center', name: 'Sanno Hospital — Reproduction & Gynecologic Endoscopy Center', city: 'Tokyo', country: 'Japan', flag: 'jp', instituteId: 'sanno-hospital', rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'FET', 'IUI', 'Egg freezing'], desc: 'Reproductive centre within a general hospital in Akasaka, Minato-ku; its official site states it has provided infertility care since 1996, offering IUI, IVF, ICSI, PGT-A/SR, egg freezing, PRP, ERA, TESE and gynaecologic endoscopic surgery, with published insured/self-pay fees and outcomes.', address: '8-10-16 Akasaka, Minato-ku, Tokyo 107-0052, Japan', nameLocal: '山王病院', addressLocal: '〒107-0052 東京都港区赤坂8丁目10-16', hours: 'Mon–Sat 09:00–12:00, 13:30–17:00; closed Sun, holidays and year-end/new-year', website: 'https://www.sannoclc.or.jp/hospital/repro/' },
    {id: 'sugiyama-clinic-shinjuku', name: 'Sugiyama Clinic Shinjuku', city: 'Tokyo', country: 'Japan', flag: 'jp', instituteId: 'sugiyama-clinic-shinjuku', rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'FET'], desc: 'IVF-focused site about 2 minutes on foot from Shinjuku Station; official site lists IVF, Piezo-ICSI, PGT-A/PGT-SR and FET.', address: 'Yamate Shinjuku Bldg., 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023, Japan', nameLocal: '杉山産婦人科 新宿', addressLocal: '〒160-0023 東京都新宿区西新宿1-19-6 山手新宿ビル', hours: 'Mon/Wed/Fri 08:30–12:00, 15:00–19:00; Tue/Thu/Sat 08:30–12:00, 14:00–16:00; Sun & holidays 08:30–12:00 (selected IVF cycles only)', website: 'https://www.sugiyama.or.jp/shinjuku/' },
    {id: 'sugiyama-clinic-marunouchi', name: 'Sugiyama Clinic Marunouchi', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'Sugiyama Clinic Group site in the Marunouchi district by Tokyo Station, offering assisted reproduction and obstetric-gynaecologic care.', address: 'Shin-Marunouchi Center Bldg. 5F, 1-6-2 Marunouchi, Chiyoda-ku, Tokyo 100-0005, Japan', addressLocal: '〒100-0005 東京都千代田区丸の内1-6-2 新丸の内センタービル5F', hours: 'Mon, Wed, Fri, Sat 08:30–13:00, 14:00–16:30; Tue, Thu 08:30–13:00, 14:00–18:30; Sun 08:30–13:00', website: 'http://www.sugiyama.or.jp/marunouchi/' },
    {id: 'fertility-clinic-tokyo', name: 'Fertility Clinic Tokyo', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI'], desc: 'Fertility check-up and assisted reproduction clinic in the Ebisu area of Shibuya-ku.', address: '1F (former Frontier Ebisu), 3-13-11 Higashi, Shibuya-ku, Tokyo 150-0011, Japan', addressLocal: '〒150-0011 東京都渋谷区東3-13-11 1F（旧フロンティア恵比寿）', hours: 'Mon–Wed, Fri 09:00–12:30, 15:00–18:00; Thu 09:30–12:30; Sat, Sun 09:00–12:30', website: 'https://fert-tokyo.jp/' },
    {id: 'umegaoka-ladies-clinic', name: 'Umegaoka Ladies Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI'], desc: 'Obstetrics, gynaecology and assisted reproduction clinic in Umegaoka, Setagaya-ku, with evening hours on some weekdays.', address: '1-33-3 Umegaoka, Setagaya-ku, Tokyo 154-0022, Japan', addressLocal: '〒154-0022 東京都世田谷区梅丘1-33-3', hours: 'Mon, Wed, Fri 08:00–13:00, 15:30–20:00; Tue, Thu 08:00–13:00, 15:30–17:00; Sat 08:00–13:00; closed Sun', website: 'https://www.u-m-e.com/' },
    {id: 'matsumoto-ladies-ivf-clinic', name: 'Matsumoto Ladies IVF Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'IVF and infertility clinic in the Ikebukuro East area.', address: 'Rokumaru Gate Ikebukuro 5F–6F, 1-13-6 Higashi-Ikebukuro, Toshima-ku, Tokyo 170-0013, Japan', nameLocal: '松本レディースIVFクリニック', addressLocal: '〒170-0013 東京都豊島区東池袋1-13-6 ロクマルゲートIKEBUKURO 5F・6F', hours: 'Mon, Tue, Thu, Fri 08:30–12:30, 14:30–18:30; Wed 08:30–12:30; Sat 08:30–11:30, 14:00–16:00; closed Sun', website: 'https://www.matsumoto-ladies.com/' },
    {id: 'kiba-park-clinic', name: 'Kiba Park Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'Male fertility'], desc: 'Clinic in Kiba, Koto-ku, offering comprehensive infertility testing and assisted reproduction for women and men.', address: 'Kamei Bldg. 5F–7F, 2-17-13 Kiba, Koto-ku, Tokyo 135-0042, Japan', addressLocal: '〒135-0042 東京都江東区木場2-17-13 亀井ビル 5・6・7階', hours: 'Mon, Wed, Fri 08:30–12:00, 13:30–16:30; Tue, Thu 08:30–12:00, 13:30–18:00; Sat 09:00–14:00; closed Sun', website: 'https://kiba-park.jp/' },
    {id: 'roppongi-ladies-clinic-roppongi', name: 'Roppongi Ladies Clinic (Roppongi)', city: 'Tokyo', country: 'Japan', flag: 'jp', instituteId: 'roppongi-ladies-clinic', rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'FET', 'IUI'], desc: 'Specialist clinic in Roppongi, Minato-ku; official site lists infertility workup, IVF/ICSI and FET, weekday hours to 19:30, and weekend/holiday opening.', address: 'Sumitomo Fudosan Roppongi-dori Bldg. 6F, 7-18-18 Roppongi, Minato-ku, Tokyo 106-0032, Japan', nameLocal: '六本木レディースクリニック 六本木院', addressLocal: '〒106-0032 東京都港区六本木7-18-18 住友不動産六本木通ビル6F', hours: 'Weekdays until 19:30; open Saturdays, Sundays and holidays (confirm exact hours on the official site)', website: 'https://www.sbc-ladies.com/clinic/roppongi/' },
    {id: 'ivf-namba-clinic', name: 'IVF Namba Clinic', city: 'Osaka', country: 'Japan', flag: 'jp', instituteId: 'ivf-namba-clinic', rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'FET', 'IUI', 'Egg freezing', 'Male fertility'], desc: 'Large Osaka-Namba reproductive specialty (IVF JAPAN group; relocated to the current site in January 2025); official site lists IVF, ICSI, PGT-A/PGT-M/PGT-SR, male infertility and egg freezing, with 2025 pregnancy rates by age.', address: 'Parks South Square 12F–13F (reception) & 14F, 2-11-18 Nambanaka, Naniwa-ku, Osaka 556-0011, Japan', nameLocal: 'IVFなんばクリニック', addressLocal: '〒556-0011 大阪府大阪市浪速区難波中2丁目11-18 パークスサウススクエア 12・13・14階', hours: 'Mon–Sat 09:00–17:00 (Tue, Thu until 20:00); Sun 09:00–12:00 for egg retrieval / embryo transfer only', website: 'https://www.ivfnamba.com/' },
    {id: 'reproduction-clinic-osaka', name: 'Reproduction Clinic Osaka', city: 'Osaka', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'Male fertility'], desc: 'Joint female-male infertility care and assisted reproduction specialty on the 15th floor of Grand Front Osaka Tower A, Umeda.', address: 'Grand Front Osaka Tower A 15F, 4-20 Ofukacho, Kita-ku, Osaka 530-0011, Japan', nameLocal: 'リプロダクションクリニック大阪', addressLocal: '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪タワーA 15F', hours: 'Mon, Sat, Sun 09:00–17:00; Tue–Thu 09:00–19:30; Fri 10:00–19:30', website: 'https://reproductionclinic.com/osaka' },
    {id: 'ivf-osaka-clinic', name: 'IVF Osaka Clinic', city: 'Osaka', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'Comprehensive assisted reproduction clinic in Nagatahigashi, Higashiosaka.', address: '1-1-14 Nagatahigashi, Higashiosaka, Osaka 577-0012, Japan', addressLocal: '〒577-0012 大阪府東大阪市長田東1-1-14', hours: 'Mon, Wed, Fri, Sat 09:00–17:00; Tue, Thu 09:00–19:00; Sun 09:00–12:00', website: 'https://www.ivfosaka.com/' },
    {id: 'horac-grand-front-osaka-clinic', name: 'HORAC Grand Front Osaka Clinic', city: 'Osaka', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI'], desc: 'Assisted reproduction and integrative fertility care on the 15th floor of Grand Front Osaka Tower B, Umeda.', address: 'Grand Front Osaka Tower B 15F, 3-1 Ofukacho, Kita-ku, Osaka 530-0011, Japan', nameLocal: 'HORACグランフロント大阪クリニック', addressLocal: '〒530-0011 大阪府大阪市北区大深町3-1 グランフロント大阪タワーB 15F', hours: 'Mon, Wed, Fri, Sat 09:00–17:00; Tue, Thu 09:00–20:00; Sun 09:00–12:00', website: 'https://www.ivfhorac.com/' },
    {id: 'nishitan-art-clinic-osaka', name: 'Nishitan ART Clinic Osaka', city: 'Osaka', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI', 'Egg freezing'], desc: 'Assisted reproduction clinic in Umeda, Kita-ku, Osaka, open until 22:00 on weekdays.', address: 'Osaka Dai-ichi Seimei Bldg. MB1F, 1-8-17 Umeda, Kita-ku, Osaka 530-0001, Japan', nameLocal: 'にしたんARTクリニック 大阪院', addressLocal: '〒530-0001 大阪府大阪市北区梅田1-8-17 大阪第一生命ビル MB1階', hours: 'Mon–Fri 09:00–22:00; Sat, Sun 09:00–18:00', website: 'https://nishitan-art.jp/branch/osaka/' },
    {id: 'nishitan-art-clinic-umekita', name: 'Nishitan ART Clinic Umekita', city: 'Osaka', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI', 'Egg freezing'], desc: 'Assisted reproduction clinic in the South Building of Grand Green Osaka, Umekita.', address: 'Grand Green Osaka South Bldg., Gate Tower 6F, 5-54 Ofukacho, Kita-ku, Osaka 530-0011, Japan', nameLocal: 'にしたんARTクリニック うめきた院', addressLocal: '〒530-0011 大阪府大阪市北区大深町5-54 グラングリーン大阪南館 ゲートタワ 6階', hours: 'Mon–Fri 09:00–22:00; Sat, Sun 09:00–18:00', website: 'https://nishitan-art.jp/branch/umekita/' },
    {id: 'hanabusa-women-s-clinic', name: 'Hanabusa Women\'s Clinic', city: 'Kobe', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI'], desc: 'One of the larger women\'s reproductive and infertility clinics in the Kansai region, in Sannomiya, Kobe.', address: 'Sannomiya Central Bldg. 2F, 7F & 8F, 1-1-2 Sannomiyacho, Chuo-ku, Kobe, Hyogo 650-0021, Japan', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル 2・7・8階', hours: 'Mon, Wed, Fri 08:30–19:30; Tue, Thu 08:30–16:00; Sat, Sun 08:30–15:00', website: 'http://www.hanabusaclinic.com/' },
    {id: 'hanabusa-men-s-clinic', name: 'Hanabusa Men\'s Clinic', city: 'Kobe', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['Male fertility'], desc: 'Men\'s infertility clinic in the same building as Hanabusa Women\'s Clinic, coordinating micro-TESE and assisted reproduction.', address: 'Sannomiya Central Bldg. 4F, 1-1-2 Sannomiyacho, Chuo-ku, Kobe, Hyogo 650-0021, Japan', nameLocal: '英メンズクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル4階', hours: 'Wed 17:30–20:00; Fri 17:00–19:00; Sat 10:00–15:30; Sun 10:00–14:00; closed Mon, Tue, Thu', website: 'https://mens.hanabusaclinic.com/' },
    {id: 'kuala-lumpur-fertility-center-sample', name: 'Kuala Lumpur Fertility Center (Sample)', city: 'Kuala Lumpur', country: 'Malaysia', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['IVF', 'IUI', 'FET'], tags: ['Budget friendly', 'Clear rules'], desc: 'Transparent processes and accessible costs for careful budget planning.' },
    {id: 'penang-reproductive-medicine-sample', name: 'Penang Reproductive Medicine (Sample)', city: 'Penang', country: 'Malaysia', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['IVF', 'Egg freezing'], tags: ['Transparent cost', 'Clear rules'], desc: 'Clear cost structures, with consultants explaining each step and document.' },
    {id: 'peking-university-third-hospital-reproductive-medicine-centre', name: 'Peking University Third Hospital — Reproductive Medicine Centre', city: 'Beijing', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'IUI'], desc: 'Birthplace of mainland China’s first IVF baby; public information states its reproductive medicine centre is approved for AIH/AID, IVF-ET, ICSI and PGT and operates a human sperm bank.', address: 'No. 49 Huayuan North Road, Haidian District, Beijing, China', nameLocal: '北京大学第三医院', addressLocal: '北京市海淀区花园北路49号', hours: 'Mon–Fri 08:00–12:00, 13:30–17:00 (specialist clinics on weekends and holidays; by appointment)' },
    {id: 'citic-xiangya-reproductive-and-genetic-hospital', name: 'CITIC-Xiangya Reproductive & Genetic Hospital', city: 'Changsha', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'IUI'], desc: 'A reproductive and genetics specialty hospital; public information states it is approved for the full range of assisted reproductive technologies and PGT.', address: 'No. 84 Xiangya Road, Kaifu District, Changsha, Hunan, China (Lugu campus: No. 567 Tongzipo West Road, Hi-Tech Zone, Changsha)', nameLocal: '中信湘雅生殖与遗传专科医院', addressLocal: '湖南省长沙市开福区湘雅路84号（麓谷院区：长沙市高新区桐梓坡西路567号）', hours: 'Mon–Sun 07:30–17:00' },
    {id: 'hong-kong-sanatorium-and-hospital-ivf-centre', name: 'Hong Kong Sanatorium & Hospital — IVF Centre', city: 'Happy Valley', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'Egg freezing'], desc: 'A licensed reproductive technology treatment centre in Hong Kong; public information states it offers IVF, ICSI, PGT and egg freezing.', address: '8/F, Li Shu Pui Block, Hong Kong Sanatorium & Hospital, 2 Village Road, Happy Valley, Hong Kong, China', nameLocal: '養和醫院', addressLocal: '香港跑馬地山村道2號養和醫院李樹培院8樓', hours: 'Mon–Fri 09:00–17:00; Sat 09:00–13:00; closed Sun & public holidays', website: 'https://www.puh3.net.cn/' },
    {id: 'union-hospital-union-reproductive-medicine-centre', name: 'Union Hospital — Union Reproductive Medicine Centre', city: 'Sha Tin', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI', 'Male fertility'], desc: 'A reproductive medicine centre inside a private hospital in the New Territories; public information states it offers female and male infertility work-ups, assisted reproduction and obstetric follow-through.', address: '2/F, Union Hospital, 18 Fu Kin Street, Tai Wai, Sha Tin, New Territories, Hong Kong, China', nameLocal: '仁安醫院', addressLocal: '香港新界沙田大圍富健街18號仁安醫院2樓', hours: 'Mon–Fri 09:00–17:00; Sat 09:00–13:00; closed Sun', website: 'https://www.zxxyyy.cn/' },
    {id: 'the-women-s-clinic-group', name: 'The Women\'s Clinic Group', city: 'Central', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A private assisted-reproduction practice in Central; public information states it focuses on individualised stimulation protocols and care for older patients.', address: '12/F, Entertainment Building, 30 Queen\'s Road Central, Central, Hong Kong, China', nameLocal: '寶德醫務集團', addressLocal: '香港中環皇后大道中30號娛樂行12樓', hours: 'Mon–Fri 09:00–18:00; Sat 09:00–13:00; closed Sun', website: 'https://www.hksh-hospital.com/' },
    {id: 'lee-women-s-hospital', name: 'Lee Women\'s Hospital', city: 'Taichung', country: 'Taiwan, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A licensed artificial reproduction institution; public information states it is known for time-lapse embryo monitoring and for treating older patients and repeated implantation failure.', address: 'No. 30-6, Sec. 1, Changping Road, Beitun District, Taichung, Taiwan, China', nameLocal: '茂盛醫院', addressLocal: '台中市北屯區昌平路一段30-6號', hours: 'Mon–Sat 08:30–21:30; Sun 08:30–12:00 (subject to official booking slots)', website: 'https://www.union.org/' },
    {id: 'stork-fertility-center-hsinchu-taipei', name: 'Stork Fertility Center (Hsinchu / Taipei)', city: 'Hsinchu', country: 'Taiwan, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'Egg freezing'], desc: 'A licensed artificial reproduction centre; public information states it runs an egg bank and a standardised embryology laboratory, covering IVF, PGT-A and cross-border coordination.', address: 'No. 80 Zhongxiao Road, East District, Hsinchu, Taiwan, China (Taipei branch: No. 189 Lequn 2nd Road, Zhongshan District, Taipei)', nameLocal: '送子鳥生殖中心', addressLocal: '新竹市東區忠孝路80號（台北院區：台北市中山區樂群二路189號）', hours: 'Mon–Sat 09:00–21:00; Sun 09:00–17:00 (Taipei branch +886 2-2532-3355)', website: 'https://twcg.com.hk/' },
    {id: 'nuwa-fertility-center', name: 'NUWA Fertility Center', city: 'Taipei', country: 'Taiwan, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A licensed artificial reproduction institution; public information states it combines obstetrics and gynaecology, reproductive endocrinology and Chinese medicine in a multidisciplinary service.', address: '14F–15F, No. 149, Sec. 3, Xinyi Road, Da\'an District, Taipei, Taiwan, China', nameLocal: '禾馨宜蘊生殖中心', addressLocal: '台北市大安區信義路三段149號14–15樓', hours: 'Mon–Sat 08:00–21:00; closed Sun', website: 'https://www.ivftaiwan.com/' },
    {id: 'ccrm-fertility-new-york', name: 'CCRM Fertility — New York', city: 'New York', country: 'United States', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A North American fertility group; public information states it is a SART member known for blastocyst culture and genetic screening.', address: '810 7th Ave, 21st Floor, New York, NY 10019, USA', addressLocal: '810 7th Ave, 21st Floor, New York, NY 10019, USA', hours: 'Mon–Fri 07:00–17:00; weekends & holidays 08:00–10:00 (monitoring only)', website: 'https://www.e-stork.com.tw/' },
    {id: 'rma-of-new-york', name: 'RMA of New York', city: 'New York', country: 'United States', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'Egg freezing'], desc: 'A New York reproductive medicine centre; public information states it is a SART member with an international patient team.', address: '635 Madison Avenue, 10th Floor, New York, NY 10022, USA', addressLocal: '635 Madison Avenue, 10th Floor, New York, NY 10022, USA', hours: 'Mon–Fri 07:00–17:00; weekends 07:00–12:00', website: 'https://www.nuwacare.com/' },
    {id: 'hrc-fertility-pasadena', name: 'HRC Fertility — Pasadena', city: 'Pasadena', country: 'United States', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'Egg freezing'], desc: 'A California fertility group; public information states it has extensive experience in international patient services and preimplantation genetic testing.', address: '55 S. Lake Ave, Suite 900, Pasadena, CA 91101, USA', addressLocal: '55 S. Lake Ave, Suite 900, Pasadena, CA 91101, USA', hours: 'Mon–Fri 07:30–16:30; weekend monitoring by appointment', website: 'https://www.ccrmivf.com/' },
    {id: 'trio-fertility', name: 'TRIO Fertility', city: 'Toronto', country: 'Canada', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI', 'Egg freezing'], desc: 'A Toronto reproductive medicine centre; public information states it is among the largest in Canada and participates in Ontario\'s publicly funded programme.', address: '655 Bay Street, 11th & 18th Floors, Toronto, ON M5G 2K4, Canada', addressLocal: '655 Bay Street, 11th & 18th Floors, Toronto, ON M5G 2K4, Canada', hours: 'Mon–Fri 07:00–16:30; weekends 07:00–12:00', website: 'https://www.rmany.com/' },
    {id: 'olive-fertility-centre', name: 'Olive Fertility Centre', city: 'Vancouver', country: 'Canada', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'A Vancouver fertility centre; public information states it uses time-lapse embryo culture.', address: '300-555 West 12th Avenue, East Tower, Vancouver, BC V5Z 3X7, Canada', addressLocal: '300-555 West 12th Avenue, East Tower, Vancouver, BC V5Z 3X7, Canada', hours: 'Mon–Fri 07:30–16:30; weekends 08:00–12:00', website: 'https://www.havingbabies.com/' },
    {id: 'jetanin-hospital', name: 'Jetanin Hospital', city: 'Bangkok', country: 'Thailand', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A Bangkok hospital dedicated to assisted reproduction.', address: '5 Soi Chidlom, Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330, Thailand', addressLocal: '5 Soi Chidlom, Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330, Thailand', hours: 'Mon–Sun 08:00–17:00', website: 'https://triofertility.com/' },
    {id: 'bnh-hospital-bangkok-international-fertility-centre', name: 'BNH Hospital — Bangkok International Fertility Centre', city: 'Bangkok', country: 'Thailand', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A general hospital in Bangkok; public information states its fertility centre offers embryo culture with integrated obstetric follow-through.', address: '9/1 Convent Road, Silom, Bang Rak, Bangkok 10500, Thailand', addressLocal: '9/1 Convent Road, Silom, Bang Rak, Bangkok 10500, Thailand', hours: 'Mon–Sun 08:00–17:00 (24-hour emergency)', website: 'https://www.olivefertility.com/' },
    {id: 'ecomed-clinic', name: 'Ecomed Clinic', city: 'Almaty', country: 'Kazakhstan', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'A fertility institution in Almaty; public information states it is one of the earliest assisted-reproduction providers in Kazakhstan.', address: '78 Gagarin Avenue, Almaty 050000, Kazakhstan', addressLocal: '78 Gagarin Avenue, Almaty 050000, Kazakhstan', hours: 'Mon–Fri 08:00–18:00; Sat 09:00–14:00; closed Sun', website: 'https://jetanin.com/' },
    {id: 'irm-institute-of-reproductive-medicine', name: 'IRM — Institute of Reproductive Medicine', city: 'Almaty', country: 'Kazakhstan', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A private reproductive specialty institution in Almaty; public information states it has a genetics laboratory and an international patient coordination desk.', address: '99 Tole Bi Street, Almaty 050012, Kazakhstan', addressLocal: '99 Tole Bi Street, Almaty 050012, Kazakhstan', hours: 'Mon–Fri 08:00–18:00; Sat 09:00–15:00; closed Sun', website: 'https://www.bnhhospital.com/' },
    {id: 'kyrgyz-research-center-of-human-reproduction', name: 'Kyrgyz Research Center of Human Reproduction', city: 'Bishkek', country: 'Kyrgyzstan', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A public reproductive medicine and research institution in Bishkek; public information states it contributes to national clinical and technical standards for assisted reproduction.', address: '188 Baitik Baatyr Street, Bishkek 720005, Kyrgyzstan', addressLocal: '188 Baitik Baatyr Street, Bishkek 720005, Kyrgyzstan', hours: 'Mon–Fri 08:00–16:00; closed weekends', website: 'https://ecomed.kz/' },
    {id: 'delta-med-fertility-clinic', name: 'Delta Med Fertility Clinic', city: 'Bishkek', country: 'Kyrgyzstan', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'A private fertility clinic in Bishkek; public information states it offers IVF, ICSI, gamete cryopreservation and international medical consultation.', address: '124/1 Toktogul Street, Bishkek, Kyrgyzstan', addressLocal: '124/1 Toktogul Street, Bishkek, Kyrgyzstan', hours: 'Mon–Sat 08:30–17:30; closed Sun', website: 'https://irm.kz/' },
    {id: 'reproart-georgian-american-center-for-reproductive-medicine', name: 'ReproART — Georgian-American Center for Reproductive Medicine', city: 'Tbilisi', country: 'Georgia', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A reproductive centre in Tbilisi; public information states it operates according to ASRM standards.', address: '36 Sulkhan Tsintsadze Street, 0160 Tbilisi, Georgia', addressLocal: '36 Sulkhan Tsintsadze Street, 0160 Tbilisi, Georgia', hours: 'Mon–Fri 09:30–17:30; Sat 10:00–14:00; closed Sun', website: 'https://reproart.ge/' },
    {id: 'zhordania-medical-centre', name: 'Zhordania Medical Centre', city: 'Tbilisi', country: 'Georgia', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A human reproduction and gynaecology institution in Tbilisi; public information states it offers infertility care and embryo culture.', address: '2/6 Ljubljana Street, Digomi, 0159 Tbilisi, Georgia', addressLocal: '2/6 Ljubljana Street, Digomi, 0159 Tbilisi, Georgia', hours: 'Mon–Fri 09:30–17:30; Sat 09:00–15:00; closed Sun', website: 'https://www.zhordaniaclinic.ge/' },
    {id: 'fertility-center-armenia', name: 'Fertility Center Armenia', city: 'Yerevan', country: 'Armenia', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A fertility clinic in Yerevan; public information states it follows ESHRE clinical guidelines and has an embryology laboratory.', address: '24/1 Mashtots Avenue, Yerevan 0002, Armenia', addressLocal: '24/1 Mashtots Avenue, Yerevan 0002, Armenia', hours: 'Mon–Fri 09:00–17:00; Sat 09:30–14:00; closed Sun', website: 'https://fertilitycenter.am/' },
    {id: 'astghik-medical-center-reproductive-medicine', name: 'Astghik Medical Center — Reproductive Medicine', city: 'Yerevan', country: 'Armenia', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A private general hospital in Yerevan; public information states its reproductive department can provide care from IVF cycles through to delivery.', address: '28/1 Daniel Varuzhan Street, Yerevan 0032, Armenia', addressLocal: '28/1 Daniel Varuzhan Street, Yerevan 0032, Armenia', hours: 'Mon–Fri 09:00–17:00; Sat 09:00–14:00; closed Sun', website: 'https://astghikmc.am/' },
    {id: 'isida-clinic', name: 'ISIDA Clinic', city: 'Kyiv', country: 'Ukraine', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'An obstetrics, gynaecology and assisted reproduction centre in Kyiv; public information states it has many years of clinical experience in ART.', address: '65 Vatslava Havela Blvd, Kyiv 03126, Ukraine', addressLocal: '65 Vatslava Havela Blvd, Kyiv 03126, Ukraine', hours: 'Mon–Sun 08:00–20:00', website: 'https://isida.ua/' },
    {id: 'intersono-medicover-group', name: 'Intersono Medicover Group', city: 'Lviv', country: 'Ukraine', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A reproductive centre in Lviv; public information states it belongs to a European hospital group and supports international patients.', address: '18 Antonovycha Street, Lviv 79057, Ukraine', addressLocal: '18 Antonovycha Street, Lviv 79057, Ukraine', hours: 'Mon–Fri 08:00–20:00; Sat 09:00–17:00; closed Sun', website: 'https://intersono-ivf.com/' },
    {id: 'institute-of-life-iaso', name: 'Institute of Life – IASO', city: 'Athens', country: 'Greece', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A reproductive centre inside the IASO maternity hospital in Athens; public information states it has embryo monitoring systems and an international coordination desk.', address: '37-39 Kifisias Avenue, Marousi, 15123 Athens, Greece', addressLocal: '37-39 Kifisias Avenue, Marousi, 15123 Athens, Greece', hours: 'Mon–Fri 08:00–20:00; Sat 08:00–15:00; closed Sun', website: 'https://www.iolife.eu/' },
    {id: 'newlife-ivf-greece', name: 'Newlife IVF Greece', city: 'Thessaloniki', country: 'Greece', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'A fertility clinic in northern Greece; public information states it has long served European and international cross-border patients.', address: '191 Ethnikis Antistaseos, Kalamaria, 55134 Thessaloniki, Greece', addressLocal: '191 Ethnikis Antistaseos, Kalamaria, 55134 Thessaloniki, Greece', hours: 'Mon–Fri 08:30–17:00; Sat 09:00–14:00; closed Sun', website: 'https://www.newlife-ivf.co.uk/' },
    {id: 'isis-clinic', name: 'ISIS Clinic', city: 'Nicosia', country: 'Cyprus (South)', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A fertility centre in the Republic of Cyprus (EU); public information states its laboratory is built to EU tissue-directive standards.', address: '24 Achaion Street, Engomi, 2413 Nicosia, Cyprus', addressLocal: '24 Achaion Street, Engomi, 2413 Nicosia, Cyprus', hours: 'Mon–Fri 08:00–17:00; Sat 08:30–13:00; closed Sun', website: 'https://isisclinic.com/' },
    {id: 'dunya-ivf-clinic', name: 'Dunya IVF Clinic', city: 'Kyrenia', country: 'Cyprus (North)', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT', 'Egg freezing'], desc: 'A private fertility clinic in northern Cyprus; public information states it serves European and Middle Eastern patients. The area is outside the EU legal jurisdiction — verify cross-border documents in advance.', address: '23 Kadife Sokak, Ozanköy, Kyrenia (Girne), Cyprus', addressLocal: '23 Kadife Sokak, Ozanköy, Kyrenia (Girne), Cyprus', hours: 'Mon–Fri 08:30–17:30; Sat 08:30–14:00; closed Sun', website: 'https://www.dunyaivf.com/' },
    {id: 'american-hospital-tirana-fertility-centre', name: 'American Hospital Tirana — Fertility Centre', city: 'Tirana', country: 'Albania', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A private general hospital group in Tirana; public information states its fertility department serves patients in English and Italian.', address: 'Rr. Lord Bajron, Laprakë, 1026 Tirana, Albania', addressLocal: 'Rr. Lord Bajron, Laprakë, 1026 Tirana, Albania', hours: 'Mon–Sat 08:00–20:00 (24-hour emergency)', website: 'https://spitaliamerikan.com/' },
    {id: 'hygeia-hospital-tirana-ivf-department', name: 'Hygeia Hospital Tirana — IVF Department', city: 'Tirana', country: 'Albania', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A general hospital in Tirana; public information states it has a fertility clinic and laboratory offering IVF, ICSI and preimplantation genetic diagnosis.', address: 'Fushë-Mëmez, Kashar, Km 01 Autostrada Tiranë-Durrës, Tirana, Albania', addressLocal: 'Fushë-Mëmez, Kashar, Km 01 Autostrada Tiranë-Durrës, Tirana, Albania', hours: 'Mon–Sat 08:00–19:00 (hospital open 24 hours)', website: 'https://hygeia.al/' },
    {id: 'ingenes', name: 'Ingenes', city: 'Mexico City', country: 'Mexico', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A fertility group in Mexico City; public information states it offers multi-cycle packages and international patient coordination.', address: 'Carretera México-Toluca 5420, Piso 6, El Yaqui, Cuajimalpa, 05320 Ciudad de México, Mexico', addressLocal: 'Carretera México-Toluca 5420, Piso 6, El Yaqui, Cuajimalpa, 05320 Ciudad de México, Mexico', hours: 'Mon–Fri 07:30–18:00; Sat 07:30–14:00; closed Sun', website: 'https://www.ingenes.com/' },
    {id: 'ur-crea-medicina-reproductiva', name: 'UR Crea Medicina Reproductiva', city: 'Mexico City', country: 'Mexico', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A reproductive medicine centre in Mexico City; public information states it belongs to a Spanish international fertility group.', address: 'Vasco de Quiroga 4001, Torre A Piso 10, Santa Fe, 05348 Ciudad de México, Mexico', addressLocal: 'Vasco de Quiroga 4001, Torre A Piso 10, Santa Fe, 05348 Ciudad de México, Mexico', website: 'https://urcrea.com/' },
    {id: 'inser-instituto-de-fertilidad-humana', name: 'Inser — Instituto de Fertilidad Humana', city: 'Medellín', country: 'Colombia', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A specialist fertility centre in Colombia; public information states it is a REDLARA-accredited member with experience in international patients.', address: 'Calle 12 # 39-60, El Poblado, Medellín, Antioquia, Colombia', addressLocal: 'Calle 12 # 39-60, El Poblado, Medellín, Antioquia, Colombia', hours: 'Mon–Fri 07:00–18:00; Sat 07:00–13:00; closed Sun', website: 'https://www.inser.com.co/' },
    {id: 'profamilia-fertilidad', name: 'Profamilia Fertilidad', city: 'Bogotá', country: 'Colombia', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A non-profit reproductive health organisation in Bogotá; public information states it offers IVF and genetic diagnosis.', address: 'Calle 34 # 14-52, Teusaquillo, Bogotá, Colombia', addressLocal: 'Calle 34 # 14-52, Teusaquillo, Bogotá, Colombia', hours: 'Mon–Fri 07:00–19:00; Sat 07:00–16:30; closed Sun', website: 'https://profamilia.org.co/' },
    {id: 'cegyr-centro-de-estudios-en-ginecolog-a-y-reproducci-n', name: 'CEGyR — Centro de Estudios en Ginecología y Reproducción', city: 'Buenos Aires', country: 'Argentina', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'A fertility centre in Buenos Aires; public information states it was among the first in South America to offer preimplantation genetic testing.', address: 'Viamonte 1432, C1055ABB Buenos Aires, Argentina', addressLocal: 'Viamonte 1432, C1055ABB Buenos Aires, Argentina', hours: 'Mon–Fri 08:00–19:00; Sat 08:00–13:00; closed Sun', website: 'https://www.cegyr.com/' },
    {id: 'halitus-instituto-m-dico', name: 'Halitus Instituto Médico', city: 'Buenos Aires', country: 'Argentina', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'Egg freezing'], desc: 'A reproductive medicine and reproductive immunology institution in Buenos Aires; public information states it offers ART, a gamete bank and genetic counselling.', address: 'Marcelo T. de Alvear 2084, C1122AAF Buenos Aires, Argentina', addressLocal: 'Marcelo T. de Alvear 2084, C1122AAF Buenos Aires, Argentina', hours: 'Mon–Fri 08:00–20:00; Sat 08:00–13:00; closed Sun', website: 'https://halitus.com/' },
    {id: 'lister-hospital-and-fertility-centre', name: 'Lister Hospital and Fertility Centre', city: 'Accra', country: 'Ghana', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'IUI'], desc: 'A private hospital and fertility centre in Accra; public information states it serves local and international patients.', address: 'No. 1 Finali Drive, Airport Hills Estate, East Airport, Accra, Ghana', addressLocal: 'No. 1 Finali Drive, Airport Hills Estate, East Airport, Accra, Ghana', hours: 'Mon–Fri 08:00–17:00; Sat 08:00–14:00; 24-hour emergency', website: 'https://www.listerhospital.com.gh/' },
    {id: 'pro-vita-specialist-hospital', name: 'Pro-Vita Specialist Hospital', city: 'Tema', country: 'Ghana', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A specialist hospital in Tema; public information states it focuses on infertility, IVF/ICSI and high-risk obstetrics.', address: 'Nana Prempeh Street, Community 6, Tema (Greater Accra), Ghana', addressLocal: 'Nana Prempeh Street, Community 6, Tema (Greater Accra), Ghana', hours: 'Mon–Fri 08:00–17:00; Sat 08:00–13:00; 24-hour emergency', website: 'https://www.provitaspecialisthospital.com/' },
    { id: 'heal-fertility-centre', name: 'HEAL Fertility Centre', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF'], desc: 'A modern private reproductive medicine centre in Central, Hong Kong, offering fertility assessment, IVF, ICSI, embryo freezing and individualised treatment plans.', address: '10/F, One Chinachem Central, 22 Des Voeux Road Central, Central, Hong Kong, China', nameLocal: '希愈生殖医学中心', hours: 'Mon–Fri 09:00–18:00；Sat 09:00–13:00；closed Sun & public holidays' },
    { id: 'hong-kong-reproductive-health-centre', name: 'Hong Kong Reproductive Health Centre (HKRMC)', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF', 'IUI'], desc: 'A private reproductive medicine specialist in Tsim Sha Tsui focused on infertility testing, IUI, IVF/ICSI and assisted reproduction.', address: 'Suite 1228–1230, 12/F, Ocean Centre, Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong, China', nameLocal: '香港生殖医疗中心', hours: 'Mon–Fri 09:00–13:00、15:00–18:00；Sat 09:00–13:00；closed Sun & public holidays', website: 'https://www.fertility.com.hk/' },
    { id: 'gleneagles-hospital-hong-kong', name: 'Gleneagles Hospital Hong Kong — Obstetrics & Gynaecology', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'A large private general hospital in Hong Kong with obstetrics, gynaecology and reproductive assessment clinics; public information describes cooperation with University of Hong Kong specialists for infertility evaluation and endocrine care.', address: '1/F, Clinic N, Tower A, Gleneagles Hospital, 1 Nam Fung Path, Wong Chuk Hang; 2008B, 20/F, New World Tower 1, 16–18 Queen\'s Road Central, Hong Kong, China', nameLocal: '港怡医院（妇产科门诊）', hours: 'Mon–Fri 09:00–18:00；Sat 09:00–13:00；closed Sun & public holidays', website: 'https://gleneagles.hk/' },
    { id: 'queen-mary-hospital-hku-ivf-centre', name: 'Queen Mary Hospital — HKU Assisted Reproduction Centre', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'One of Hong Kong\'s longest-established public assisted reproduction centres; a doctor\'s referral is required. Public waiting lists are long, and eligible patients may use the HKU private clinic service.', address: 'S5, 5/F, Block S, Queen Mary Hospital, Pok Fu Lam Road; IVF Centre / private enquiries: Room 528, 5/F, Block K, Hong Kong, China', nameLocal: '玛丽医院（香港大学辅助生育中心）', hours: 'Mon–Fri 09:00–17:00；Sat 09:00–13:00；closed Sun & public holidays', website: 'https://hkuivf.hku.hk/' },
    { id: 'prince-of-wales-hospital-cuhk-ivf-centre', name: 'Prince of Wales Hospital — CUHK Assisted Reproduction Centre', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI', 'Egg freezing'], desc: 'A public teaching hospital assisted reproduction centre in Sha Tin, affiliated with the Chinese University of Hong Kong; public sources list IUI, IVF, ICSI, PGT and gamete freezing.', address: '9/F, Block EF, Old Block, Prince of Wales Hospital, 30–32 Ngan Shing Street, Sha Tin, New Territories, Hong Kong, China', nameLocal: '威尔斯亲王医院（中大辅助生育技术中心）', hours: 'Mon–Fri 08:30–17:00（appointment and egg retrieval times per clinic）；Sat、closed Sun & public holidays', website: 'https://ivfhk.com/' },
    { id: 'pumch-reproductive-centre', name: 'Peking Union Medical College Hospital — Reproductive Centre', city: 'Beijing', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'IUI'], desc: 'A hospital formally approved by the national health authority for AIH, conventional IVF-ET and ICSI, with particular strength in complex reproductive endocrinology.', address: 'No. 1 Shuaifuyuan, Wangfujing, Dongcheng District, Beijing, China', nameLocal: '北京协和医院（生殖中心）', hours: 'Mon–Fri 08:00–12:00、13:30–17:00', website: 'https://www.pumch.cn/' },
    { id: 'beijing-obstetrics-gynecology-hospital', name: 'Beijing Obstetrics and Gynecology Hospital — Reproductive Medicine', city: 'Beijing', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF', 'IUI'], desc: 'A well-known tertiary obstetrics and gynaecology hospital in Beijing; public sources list AIH, IVF-ET and ICSI as formally operating techniques.', address: 'No. 251 Yaojiayuan Road, Chaoyang District, Beijing, China', nameLocal: '北京妇产医院（生殖医学科）', hours: 'Mon–Fri 08:00–12:00、13:00–17:00', website: 'https://www.bjogh.com.cn/' },
    { id: 'beijing-jedy-hospital', name: 'Beijing JEDY Hospital', city: 'Beijing', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF', 'IUI'], desc: 'A private reproductive specialist hospital formally approved by the national health authority for AIH, IVF-ET and ICSI.', address: 'Building 11, No. 29 Zhichun Road, Haidian District, Beijing, China', nameLocal: '北京家恩德运医院', hours: 'Daily 08:00–17:00', website: 'https://www.jedy.com.cn/' },
    { id: 'renji-hospital-reproductive-centre', name: 'Renji Hospital — Reproductive Medicine Centre', city: 'Shanghai', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'One of Shanghai\'s largest assisted reproduction centres, formally approved for AIH, AID, IVF-ET, ICSI and PGT, and operating the Shanghai human sperm bank.', address: 'No. 845 Lingshan Road, Pudong New Area, Shanghai, China (North Campus / Reproductive Centre)', nameLocal: '仁济医院（生殖医学中心）', hours: 'Mon–Sat 08:00–11:30、13:30–17:00', website: 'https://www.renji.com/' },
    { id: 'fudan-obgyn-ji-ai-centre', name: 'Fudan University Obstetrics & Gynaecology Hospital — Ji Ai Centre', city: 'Shanghai', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A well-known Sino-US collaborative reproductive and genetics centre formally approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 352 Dalin Road, Huangpu District, Shanghai, China (Ji Ai Centre)', nameLocal: '复旦大学附属妇产科医院（集爱中心）', hours: 'Mon–Fri 08:00–11:30、13:00–16:30；morning clinic on Sat', website: 'https://www.jiai.com/' },
    { id: 'international-peace-maternity-hospital', name: 'International Peace Maternity & Child Health Hospital — Reproductive Medicine', city: 'Shanghai', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A leading tertiary maternity hospital in Shanghai, approved to formally operate AIH, IVF-ET, ICSI and PGT.', address: 'No. 910 Hengshan Road, Xuhui District, Shanghai, China', nameLocal: '国际和平妇幼保健院（生殖医学科）', hours: 'Mon–Fri 08:00–11:30、13:30–17:00', website: 'https://www.ipmch.com.cn/' },
    { id: 'first-affiliated-hospital-sun-yat-sen', name: 'First Affiliated Hospital of Sun Yat-sen University — Reproductive Centre', city: 'Guangzhou', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A leading reproductive centre in South China, approved for the full range of AIH, IVF-ET, ICSI and PGT techniques.', address: 'No. 58 Zhongshan 2nd Road, Yuexiu District, Guangzhou, Guangdong, China', nameLocal: '中山大学附属第一医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:30–17:30', website: 'https://www.fahsysu.org.cn/' },
    { id: 'third-affiliated-hospital-guangzhou-medical', name: 'Third Affiliated Hospital of Guangzhou Medical University — Reproductive Centre', city: 'Guangzhou', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'One of Guangdong\'s first tertiary hospitals to perform IVF; formally approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 63 Duobao Road, Liwan District, Guangzhou, Guangdong, China', nameLocal: '广州医科大学附属第三医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:30–17:30；morning clinic on Sat', website: 'https://www.gy3y.com/' },
    { id: 'guangdong-women-children-hospital', name: 'Guangdong Women and Children Hospital — Reproductive Health', city: 'Guangzhou', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A provincial-level leading maternity hospital, approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 521 & 523 Xingnan Avenue, Panyu District, Guangzhou, Guangdong, China (Panyu campus; also Yuexiu campus)', nameLocal: '广东省妇幼保健院（生殖健康与不孕症科）', hours: 'Mon–Fri 08:00–12:00、14:00–17:00', website: 'https://www.e3861.com/' },
    { id: 'west-china-second-university-hospital', name: 'West China Second University Hospital — Reproductive Medicine', city: 'Chengdu', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A leading public reproductive medicine centre in South West China, approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 1416, Section 1 Chenglong Avenue, Chenghua District, Chengdu, Sichuan, China (Jinjiang campus)', nameLocal: '四川大学华西第二医院（生殖医学科）', hours: 'Mon–Fri 08:00–12:00、13:30–17:30', website: 'https://www.motherchildren.com/' },
    { id: 'chengdu-women-children-central-hospital', name: 'Chengdu Women\'s and Children\'s Central Hospital — Reproductive Health', city: 'Chengdu', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A large tertiary maternity hospital in Chengdu, formally operating AIH, IVF-ET, ICSI and PGT.', address: 'No. 1617 Riyue Avenue, Qingyang District, Chengdu, Sichuan, China', nameLocal: '成都市妇女儿童中心医院（生殖健康与不孕症科）', hours: 'Mon–Fri 08:00–12:00、13:30–17:30', website: 'https://www.wcch.cn/' },
    { id: 'chengdu-xinan-womens-hospital', name: 'Chengdu Xinan Women\'s Hospital', city: 'Chengdu', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF', 'IUI'], desc: 'A large private assisted reproduction specialist hospital in South West China, approved for AIH, IVF-ET, ICSI and related techniques.', address: 'No. 66 Bisheng Road, Jinjiang District, Chengdu, Sichuan, China', nameLocal: '成都西囡妇科医院', hours: 'Daily 08:00–17:30', website: 'https://www.xinanivf.com/' },
    { id: 'tongji-hospital-reproductive-centre', name: 'Tongji Hospital — Reproductive Medicine Centre', city: 'Wuhan', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A leading reproductive centre in Central China, formally approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 1095 Jiefang Avenue, Qiaokou District, Wuhan, Hubei, China', nameLocal: '同济医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://www.tjh.com.cn/' },
    { id: 'union-hospital-wuhan-reproductive-centre', name: 'Union Hospital, Tongji Medical College — Reproductive Centre', city: 'Wuhan', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A nationally known tertiary general hospital formally operating AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 1277 Jiefang Avenue, Jianghan District, Wuhan, Hubei, China', nameLocal: '协和医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://www.whuh.com/' },
    { id: 'wuhan-university-renmin-hospital', name: 'Renmin Hospital of Wuhan University — Reproductive Centre', city: 'Wuhan', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A key tertiary hospital in Hubei Province, formally operating AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 99 Zhangzhidong Road, Wuchang District, Wuhan, Hubei, China', nameLocal: '武汉大学人民医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://www.rmhospital.com/' },
    { id: 'tangdu-hospital-reproductive-centre', name: 'Tangdu Hospital — Reproductive Medicine Centre', city: 'Xi\'an', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'One of North West China\'s largest reproductive medicine centres, approved for AIH, AID, IVF-ET, ICSI and PGT.', address: 'No. 569 Xinshi Road, Baqiao District, Xi\'an, Shaanxi, China', nameLocal: '唐都医院（妇产科生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://tdyy.fmmu.edu.cn/' },
    { id: 'northwest-women-children-hospital', name: 'Northwest Women\'s and Children\'s Hospital — Reproductive Centre', city: 'Xi\'an', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF', 'IUI'], desc: 'A tertiary maternity hospital directly administered by the Shaanxi health authority, approved for AIH, AID, IVF-ET, ICSI, PGT and the Shaanxi human sperm bank.', address: 'No. 1616 Yanxiang Road, Yanta District, Xi\'an, Shaanxi, China (Qujiang campus)', nameLocal: '西北妇女儿童医院（生殖中心）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://www.nwwch.com/' },
    { id: 'xian-jiaotong-first-affiliated-hospital', name: 'First Affiliated Hospital of Xi\'an Jiaotong University — Reproductive Medicine', city: 'Xi\'an', country: 'Mainland China', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'IVF', 'IUI'], desc: 'A tertiary hospital with strong comprehensive capabilities in North West China, formally operating AIH, IVF-ET and ICSI.', address: 'No. 277 Yanta West Road, Yanta District, Xi\'an, Shaanxi, China', nameLocal: '西安交通大学第一附属医院（生殖医学科）', hours: 'Mon–Fri 08:00–12:00、14:00–17:30', website: 'https://www.jdyfy.com/' },
    { id: 'ntuh-reproductive-centre', name: 'National Taiwan University Hospital — Reproductive Medicine Centre', city: 'Taipei', country: 'Taiwan, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'One of the most academically authoritative public medical centres in Taiwan, China, licensed for artificial reproduction and noted for advanced-age infertility and complex reproductive endocrinology.', address: '9/F, No. 8 Zhongshan South Road, Zhongzheng District, Taipei, Taiwan, China', nameLocal: '台大医院（生殖医学中心）', hours: 'Mon–Fri 08:00–12:00、13:30–17:00', website: 'https://www.ntuh.gov.tw/' },
    { id: 'taipei-veterans-general-hospital', name: 'Taipei Veterans General Hospital — Reproductive Centre', city: 'Taipei', country: 'Taiwan, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'IVF'], desc: 'A large public medical centre in Taipei licensed for artificial reproduction, offering IVF, ICSI, PGT and egg freezing.', address: 'No. 201, Sec. 2 Shipai Road, Beitou District, Taipei, Taiwan, China', nameLocal: '台北荣民总医院（生殖医学中心）', hours: 'Mon–Fri 08:30–12:00、13:30–17:00', website: 'https://wd.vghtpe.gov.tw/obgy/' },
    { id: 'sugiyama-clinic-setagaya', name: 'Sugiyama Ob-Gyn Clinic, Setagaya', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'The founding hospital of the Sugiyama Medical Group, offering integrated gynecology, maternity and assisted reproductive services.', address: '2-37-11 Matsubara, Setagaya-ku, Tokyo 156-0043, Japan', nameLocal: '杉山産婦人科 世田谷本院', addressLocal: '〒156-0043 東京都世田谷区松原2丁目37-11', hours: 'Mon–Sat 08:30–12:00, 14:00–16:30 (some days until 18:00); closed Sun & holidays', website: 'https://www.sugiyama.or.jp/setagaya/' },
    { id: 'reproduction-clinic-tokyo', name: 'Reproduction Clinic Tokyo', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'The group\'s flagship Tokyo clinic in Shiodome City Center, offering joint male-and-female infertility care, IVF/ICSI and preimplantation genetic testing.', address: '3F, Shiodome City Center, 1-5-2 Higashi-Shinbashi, Minato-ku, Tokyo 105-7103, Japan', nameLocal: 'リプロダクションクリニック東京', addressLocal: '〒105-7103 東京都港区東新橋1丁目5-2 汐留シティセンター 3F', hours: 'Mon, Sat, Sun 09:00–17:00; Tue–Fri 09:00–19:30', website: 'https://reproductionclinic.com/tokyo' },
    { id: 'asada-ladies-clinic-shinagawa', name: 'Asada Ladies Shinagawa Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'The Tokyo clinic of the Asada Ladies group, located at Shinagawa Station\'s east exit, with a focus on embryo culture and evidence-based stimulation protocols.', address: '3F, Shinagawa Front Building, 2-3-13 Konan, Minato-ku, Tokyo 108-0075, Japan', nameLocal: '浅田レディース品川クリニック', addressLocal: '〒108-0075 東京都港区港南2丁目3-13 品川フロントビル 3F', hours: 'Mon–Wed, Fri 08:30–12:30, 14:00–18:00; Thu, Sat 08:30–12:30; closed Sun', website: 'https://ivf-asada.jp/shinagawa/' },
    { id: 'yamazaki-clinic-ikebukuro', name: 'Yamazaki Clinic (Ikebukuro)', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'A gynecology and reproductive care provider in the Ikebukuro area of Tokyo; the exact address and credentials are not confirmed in public sources — please check the clinic information when booking.', address: 'East Ikebukuro area, Toshima-ku, Tokyo (exact street address not confirmed in public sources)', nameLocal: '山崎クリニック', hours: 'Typically Mon–Fri 09:00–18:00; Sat morning clinic (per clinic notice)' },
    { id: 'tanaka-ladies-clinic', name: 'Tanaka Ladies Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'A local Tokyo clinic providing routine infertility testing and assisted reproductive care; the exact location and credentials are not confirmed in public sources — verify the full name and district before booking.', address: 'Within Tokyo (exact address not confirmed in public sources)', nameLocal: '田中レディースクリニック', hours: 'Typical weekdays 09:00–17:30; Sat mornings' },
    { id: 'shimbashi-yume-clinic', name: 'Shimbashi Yume Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'Near Shimbashi Station in Tokyo, sharing its origins with the Kato group and known for natural-cycle and mild-stimulation IVF.', address: '2–4F, Bldg Shinbashi, 2-5-1 Shinbashi, Minato-ku, Tokyo 105-0004, Japan', nameLocal: '新橋夢クリニック', addressLocal: '〒105-0004 東京都港区新橋2丁目5-1 ビル新橋 2–4F', hours: 'Mon–Fri 07:30–12:00, 14:30–17:30; Sat, Sun 07:30–12:00', website: 'https://www.yumeclinic.net/' },
    { id: 'natural-art-clinic-nihonbashi', name: 'Natural ART Clinic Nihonbashi', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'On the 8th floor of Tokyo Nihonbashi Tower, focused on natural-cycle assisted reproduction, low-stimulation egg retrieval and high-precision embryo culture.', address: '8F, Tokyo Nihonbashi Tower, 2-7-1 Nihonbashi, Chuo-ku, Tokyo 103-0027, Japan', nameLocal: 'Natural ART Clinic 日本橋', addressLocal: '〒103-0027 東京都中央区日本橋2丁目7-1 東京日本橋タワー 8F', hours: 'Mon–Fri 08:00–12:00, 14:00–17:00; Sat 08:00–12:00; closed Sun & holidays', website: 'https://naturalartclinic.com/' },
    { id: 'akihabara-art-clinic', name: 'Akihabara ART Clinic', city: 'Tokyo', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'FET'], desc: 'In front of Akihabara Station with convenient access, providing IVF, ICSI and embryo freezing as part of ART care.', address: '9F, Chom Chom Akihabara, 1-13 Kandasakumacho, Chiyoda-ku, Tokyo 101-0025, Japan', nameLocal: '秋葉原ARTクリニック', addressLocal: '〒101-0025 東京都千代田区神田佐久間町1丁目13 チョムチョム秋葉原 9F', hours: 'Mon–Fri 08:30–12:30, 14:00–18:00; Sat 08:30–13:00; closed Sun', website: 'https://akihabara-art.com/' },
    { id: 'otani-ladies-clinic', name: 'Otani Ladies Clinic', city: 'Kobe', country: 'Japan', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'PGT'], desc: 'A well-known assisted reproduction clinic in Sannomiya, Kobe, with long-standing work in IVF and preimplantation genetic testing (PGT).', address: '1-3-1 Sannomiya-cho, Chuo-ku, Kobe, Hyogo 650-0021, Japan', nameLocal: '大谷レディスクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1丁目3-1 神戸フコク生命海岸通ビル', hours: 'Mon–Sat 09:00–12:30, 14:00–17:00; closed Sun (per booking and clinic notice)', website: 'https://www.otani-lc.com/' },
    { id: 'ever-link-fertility-centre', name: 'Ever Link Fertility Centre', city: 'Kuala Lumpur', country: 'Malaysia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI'], desc: 'A well-known Malaysian assisted reproduction centre licensed by the Ministry of Health (MOH), with a focus on embryo lab quality control and individualised care.', address: 'Level 3A, Menara Hap Seng 2, Plaza Hap Seng, No. 1 Jalan P. Ramlee, 50250 Kuala Lumpur, Malaysia', hours: 'Mon–Fri 08:30–17:00; Sat 08:30–13:00; closed Sun & public holidays', website: 'https://everlinkfertility.com/' },
    { id: 'sunway-fertility-centre', name: 'Sunway Fertility Centre', city: 'Subang Jaya', country: 'Malaysia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['IVF'], desc: 'Part of Malaysia’s Sunway Healthcare group, backed by a JCI/MSQH-accredited general hospital and a time-lapse embryo culture lab.', address: 'Tower C, Level 3, Sunway Medical Centre, No. 5 Jalan Lagoon Selatan, Bandar Sunway, 47500 Subang Jaya, Selangor, Malaysia', hours: 'Mon–Fri 08:30–17:00; Sat 08:30–13:00; closed Sun', website: 'https://www.sunwaymedical.com/' },
    { id: 'alpha-ivf-womens-specialists', name: 'Alpha IVF & Women\'s Specialists', city: 'Petaling Jaya', country: 'Malaysia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['IVF', 'ICSI', 'PGT'], desc: 'An assisted reproduction and women’s health specialist in Petaling Jaya, Selangor.', address: 'G-01, Ground Floor, Encorp Strand Mall, Jalan PJU 5/22, Kota Damansara, 47810 Petaling Jaya, Selangor, Malaysia', hours: 'Mon–Fri 08:30–17:00; Sat 08:30–13:00; closed Sun', website: 'https://alphafertilitycentre.com/' },
    { id: "chachava-clinic", name: "Chachava Clinic", city: "Tbilisi", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET","IUI"], desc: "One of Georgia’s longer-established obstetrics and assisted reproduction institutions; public information describes infertility workup, IVF/ICSI, an embryo laboratory and high-risk obstetrics, with international patients.", address: "38 Merab Kostava Street, 0179 Tbilisi, Georgia", hours: "Mon–Fri 09:00–17:30; Sat 10:00–15:00; Sun closed (24-hour emergency and maternity)", website: "https://chachava.ge/" },
    { id: "beta-plus-fertility", name: "Beta Plus Fertility", city: "Tbilisi", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "A private assisted reproduction clinic licensed by Georgia’s Ministry of Health; public information describes IVF, ICSI, PGT-A screening and third-party reproductive coordination.", address: "18/20 Zurab Anjaparidze (Sandro Euli) Street, Tbilisi, Georgia", hours: "Mon–Fri 09:30–17:30; Sat 10:00–14:00; Sun closed", website: "https://betaplusfertility.com/" },
    { id: "innova-in-vitro", name: "Innova In Vitro", city: "Tbilisi", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET"], desc: "A dedicated assisted reproduction unit within the Innova medical centre; public information describes a cleanroom embryo laboratory built to EU and international standards, infertility treatment and embryo cryopreservation.", address: "7a Zurab Anjaparidze Street (Sandro Euli 7a), 0186 Tbilisi, Georgia", hours: "Mon–Fri 09:30–17:30; Sat 10:00–14:00; Sun closed", website: "https://innovainvitro.ge/" },
    { id: "icrm-bishkek", name: "ICRM (International Center for Reproductive Medicine), Bishkek", city: "Bishkek", country: "Kyrgyzstan", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET"], desc: "An international medical centre focused on assisted reproduction; public information describes IVF, ICSI and embryo culture, serving cross-border families. The exact street address was not confirmed in public sources.", address: "Bishkek, Kyrgyzstan (exact street address not confirmed in public sources)", hours: "Mon–Fri 08:30–17:00; Sat 09:00–14:00; Sun closed" },
    { id: "tang-reproductive-center", name: "Tang Reproductive Center", city: "Bishkek", country: "Kyrgyzstan", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI"], desc: "A reproductive medical institution serving international patients with assisted reproduction treatment and cycle management. Address and contact details were not confirmed in public sources; please check the institution’s public information.", address: "Bishkek, Kyrgyzstan (detailed address not confirmed in public sources)", hours: "Mon–Sat 09:00–17:00; Sun closed" },
    { id: "tulip-fertility-clinic", name: "Tulip Fertility Clinic", city: "Bishkek", country: "Kyrgyzstan", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET"], desc: "An assisted reproduction clinic in Bishkek; public information describes IVF, ICSI, embryo freezing and cross-border medical consultation. Contact details were not confirmed in public sources.", address: "Bishkek, Kyrgyzstan (detailed address not confirmed in public sources)", hours: "Mon–Fri 09:00–17:30; Sat 09:00–14:00; Sun closed" },
    { id: "ngc-clinic", name: "NGC (Next Generation Clinic), St. Petersburg / Moscow", city: "St. Petersburg", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "One of Russia’s private assisted reproduction chains; public information describes in-house embryo and PGT genetics laboratories and experience with international patients. The Moscow address follows the institution’s public information.", address: "21 Petrovsky Ave, St. Petersburg, Russia", hours: "Mon–Sun 09:00–20:00", website: "https://ngc.clinic/" },
    { id: "delta-fertility-russia", name: "Delta Fertility (Russia)", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET"], desc: "An assisted reproduction institution licensed by Russia’s Federal Ministry of Health; public information describes IVF, ICSI and gamete cryopreservation. The exact address was not confirmed in public sources.", address: "Moscow / St. Petersburg, Russia (detailed address not confirmed in public sources)", hours: "Mon–Sat 09:00–18:00" },
    { id: "emc-moscow", name: "EMC (European Medical Center), Moscow", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "An international private multi-specialty medical group in Moscow; public information describes JCI accreditation, Western European clinical guidelines and a well-equipped reproductive medicine centre.", address: "35 Shchepkina Street, Moscow 129090, Russia", hours: "Mon–Sun 08:00–21:00 (24-hour general emergency)", website: "https://www.emcmos.ru/" },
    { id: "mother-and-child", name: "Mother and Child (Мать и Дитя) Medical Group", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "A large Russian obstetrics and assisted reproduction medical group; public information describes hospitals and reproductive centres across Russia, with IVF, PGT, high-risk obstetrics and paediatric continuity.", address: "Sevastopolsky Ave 24, bldg 1, Moscow 117209, Russia", hours: "Mon–Sun 08:00–20:00", website: "https://mamadeti.ru/" },
    { id: "k31-medical-center", name: "K+31 Medical Center", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "A multi-specialty medical institution in Moscow; public information describes a reproductive medicine and gynaecology centre with laboratories and clinical teams.", address: "42 Lobachevskogo Street, bldg 4, Moscow 119415, Russia", hours: "Mon–Sun 08:00–21:00", website: "https://www.k31.ru/" },
    { id: "fomin-clinic", name: "Fomin Clinic (Клиника Фомина)", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "A Russian digital, evidence-based reproductive medicine chain; public information describes embryo-assisted assessment and transparent clinical processes. Multiple sites; see the institution’s public information for each location.", address: "11A Michurinsky Ave, Moscow, Russia (multiple sites; see the institution’s public information)", hours: "Mon–Sun 08:00–21:00", website: "https://fomin-clinic.ru/" },
    { id: "nova-clinic", name: "Nova Clinic (Нова Клиник)", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","FET"], desc: "An assisted reproduction clinic in Moscow; public information describes comprehensive infertility care, IVF/ICSI, donor egg/sperm related services and embryo freezing.", address: "3 Usacheva Street, bldg 2, Moscow 119048, Russia", hours: "Mon–Sun 09:00–20:00", website: "https://nova-clinic.ru/" },
    { id: "gms-clinic", name: "GMS Clinic Reproductive Center (Global Medical System)", city: "Moscow", country: "Russia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "A high-end private multi-specialty institution serving diplomats and international clients; public information describes an embryo laboratory and care for international patients.", address: "2-ya Yamskaya Street, 9, Moscow 127018, Russia", hours: "Mon–Sun 09:00–21:00", website: "https://www.gmsclinic.ru/" },
    { id: "shady-grove-fertility", name: "Shady Grove Fertility (SGF)", city: "Rockville", country: "United States", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT","IUI"], desc: "One of the largest assisted reproduction medical groups in the United States; public information describes SART certification and shared-risk refund programmes. Multiple sites nationwide; this is the Rockville, Maryland location.", address: "9600 Blackwell Road, Suite 500, Rockville, MD 20850, USA", hours: "Mon–Fri 07:00–16:30; Sat–Sun 07:00–11:30", website: "https://www.shadygrovefertility.com/" },
    { id: "stanford-fertility", name: "Stanford Fertility and Reproductive Health", city: "Sunnyvale", country: "United States", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "An academic reproductive centre affiliated with Stanford University School of Medicine; public information describes SART membership and expertise in complex infertility and reproductive endocrinology.", address: "1195 West Fremont Avenue, Sunnyvale, CA 94087, USA", hours: "Mon–Fri 07:30–17:00; weekends monitoring by appointment", website: "https://stanfordhealthcare.org/" },
    { id: "ucsf-reproductive-health", name: "UCSF Center for Reproductive Health", city: "San Francisco", country: "United States", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["IVF","ICSI","PGT"], desc: "The reproductive health centre of the University of California, San Francisco; public information describes infertility care and assisted reproduction services.", address: "499 Illinois Street, 6th Floor, San Francisco, CA 94158, USA", hours: "Mon–Fri 07:30–16:30; weekends monitoring by appointment", website: "https://crh.ucsf.edu/" },
  ],
  es: [
    {id: 'kato-ladies-clinic', name: 'Clínica Kato Ladies', city: 'Tokio', country: 'Japón', flag: 'jp', instituteId: 'kato-ladies-clinic', rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Transferencia', 'IUI', 'Congelación de óvulos'], desc: 'Clínica especializada en FIV en Shinjuku; su web oficial indica que abrió en 1993, se centra en FIV en ciclo natural y baja estimulación y atiende 365 días al año; publica horarios, tarifas privadas y con seguro, resultados e información de PGT-A/PGT-SR.', address: 'Edificio West Gate Shinjuku, 7-20-3 Nishi-Shinjuku, Shinjuku-ku, Tokio 160-0023, Japón', nameLocal: '加藤レデスクリニック', addressLocal: '〒160-0023 東京都新宿区西新宿7丁目20-3 ウエストゲート新宿ビル', hours: 'Lun–Vie 07:30–12:00, 15:00–19:00; sáb., dom. y festivos 07:30–13:00 (abierto 365 días)', website: 'https://www.towako-kato.com/' },
    {id: 'sanno-hospital-reproduction-and-gynecologic-endoscopy-center', name: 'Hospital Sanno — Centro de Reproducción y Endoscopia Ginecológica', city: 'Tokio', country: 'Japón', flag: 'jp', instituteId: 'sanno-hospital', rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Transferencia', 'IUI', 'Congelación de óvulos'], desc: 'Centro de reproducción dentro de un hospital general en Akasaka (Minato-ku); su web indica que atiende infertilidad desde 1996 y ofrece IUI, FIV, ICSI, PGT-A/SR, congelación de óvulos, PRP, ERA, TESE y cirugía endoscópica ginecológica, con tarifas y resultados publicados.', address: '8-10-16 Akasaka, Minato-ku, Tokio 107-0052, Japón', nameLocal: '山王病院', addressLocal: '〒107-0052 東京都港区赤坂8丁目10-16', hours: 'Lun–Sáb 09:00–12:00, 13:30–17:00; cerrado dom., festivos y fin de año', website: 'https://www.sannoclc.or.jp/hospital/repro/' },
    {id: 'sugiyama-clinic-shinjuku', name: 'Clínica Sugiyama Shinjuku', city: 'Tokio', country: 'Japón', flag: 'jp', instituteId: 'sugiyama-clinic-shinjuku', rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Transferencia'], desc: 'Sede de medicina reproductiva a unos 2 minutos a pie de la estación de Shinjuku; su web oficial incluye FIV, Piezo-ICSI, PGT-A/PGT-SR y transferencia de embriones congelados.', address: 'Edificio Yamate Shinjuku, 1-19-6 Nishi-Shinjuku, Shinjuku-ku, Tokio 160-0023, Japón', nameLocal: '杉山産婦人科 新宿', addressLocal: '〒160-0023 東京都新宿区西新宿1-19-6 山手新宿ビル', hours: 'Lun/Mié/Vie 08:30–12:00, 15:00–19:00; Mar/Jue/Sáb 08:30–12:00, 14:00–16:00; dom. y festivos 08:30–12:00 (solo ciclos de FIV seleccionados)', website: 'https://www.sugiyama.or.jp/shinjuku/' },
    {id: 'sugiyama-clinic-marunouchi', name: 'Clínica Sugiyama Marunouchi', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Sede del Grupo Sugiyama en la zona de Marunouchi, junto a la estación de Tokio, con reproducción asistida y atención obstétrico-ginecológica.', address: 'Edificio Shin-Marunouchi Center, 5.ª planta, 1-6-2 Marunouchi, Chiyoda-ku, Tokio 100-0005, Japón', addressLocal: '〒100-0005 東京都千代田区丸の内1-6-2 新丸の内センタービル5F', hours: 'Lun, mié, vie y sáb 08:30–13:00, 14:00–16:30; mar y jue 08:30–13:00, 14:00–18:30; dom 08:30–13:00', website: 'http://www.sugiyama.or.jp/marunouchi/' },
    {id: 'fertility-clinic-tokyo', name: 'Fertility Clinic Tokyo', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI'], desc: 'Clínica de estudio de infertilidad y reproducción asistida en la zona de Ebisu (Shibuya-ku).', address: '1.ª planta (antiguo Frontier Ebisu), 3-13-11 Higashi, Shibuya-ku, Tokio 150-0011, Japón', addressLocal: '〒150-0011 東京都渋谷区東3-13-11 1F（旧フロンティア恵比寿）', hours: 'Lun–Mié, Vie 09:00–12:30, 15:00–18:00; Jue 09:30–12:30; Sáb, Dom 09:00–12:30', website: 'https://fert-tokyo.jp/' },
    {id: 'umegaoka-ladies-clinic', name: 'Clínica Umegaoka Ladies', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI'], desc: 'Clínica de obstetricia, ginecología y reproducción asistida en Umegaoka (Setagaya-ku), con horario vespertino algunos días laborables.', address: '1-33-3 Umegaoka, Setagaya-ku, Tokio 154-0022, Japón', addressLocal: '〒154-0022 東京都世田谷区梅丘1-33-3', hours: 'Lun, mié, vie 08:00–13:00, 15:30–20:00; mar, jue 08:00–13:00, 15:30–17:00; sáb 08:00–13:00; cerrado dom.', website: 'https://www.u-m-e.com/' },
    {id: 'matsumoto-ladies-ivf-clinic', name: 'Clínica Matsumoto Ladies IVF', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Clínica de FIV e infertilidad en la zona este de Ikebukuro.', address: 'Rokumaru Gate Ikebukuro, plantas 5–6, 1-13-6 Higashi-Ikebukuro, Toshima-ku, Tokio 170-0013, Japón', nameLocal: '松本レディースIVFクリニック', addressLocal: '〒170-0013 東京都豊島区東池袋1-13-6 ロクマルゲートIKEBUKURO 5F・6F', hours: 'Lun, mar, jue, vie 08:30–12:30, 14:30–18:30; mié 08:30–12:30; sáb 08:30–11:30, 14:00–16:00; cerrado dom.', website: 'https://www.matsumoto-ladies.com/' },
    {id: 'kiba-park-clinic', name: 'Clínica Kiba Park', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'Fertilidad masculina'], desc: 'Clínica en Kiba (Koto-ku) con estudio integral de infertilidad y reproducción asistida para mujeres y hombres.', address: 'Edificio Kamei, plantas 5–7, 2-17-13 Kiba, Koto-ku, Tokio 135-0042, Japón', addressLocal: '〒135-0042 東京都江東区木場2-17-13 亀井ビル 5・6・7階', hours: 'Lun, mié, vie 08:30–12:00, 13:30–16:30; mar, jue 08:30–12:00, 13:30–18:00; sáb 09:00–14:00; cerrado dom.', website: 'https://kiba-park.jp/' },
    {id: 'roppongi-ladies-clinic-roppongi', name: 'Clínica Roppongi Ladies (Roppongi)', city: 'Tokio', country: 'Japón', flag: 'jp', instituteId: 'roppongi-ladies-clinic', rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Transferencia', 'IUI'], desc: 'Clínica especializada en Roppongi (Minato-ku); su web oficial incluye estudio de infertilidad, FIV/ICSI y transferencia, horario entre semana hasta las 19:30 y apertura en fines de semana y festivos.', address: 'Edificio Sumitomo Fudosan Roppongi-dori, 6.ª planta, 7-18-18 Roppongi, Minato-ku, Tokio 106-0032, Japón', nameLocal: '六本木レディースクリニック 六本木院', addressLocal: '〒106-0032 東京都港区六本木7-18-18 住友不動産六本木通ビル6F', hours: 'Entre semana hasta las 19:30; abre sábados, domingos y festivos (confirmar horario exacto en la web oficial)', website: 'https://www.sbc-ladies.com/clinic/roppongi/' },
    {id: 'ivf-namba-clinic', name: 'Clínica IVF Namba', city: 'Osaka', country: 'Japón', flag: 'jp', instituteId: 'ivf-namba-clinic', rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Transferencia', 'IUI', 'Congelación de óvulos', 'Fertilidad masculina'], desc: 'Especialidad reproductiva de gran tamaño en Namba (grupo IVF JAPAN; trasladada a su sede actual en enero de 2025); su web incluye FIV, ICSI, PGT-A/PGT-M/PGT-SR, infertilidad masculina y congelación de óvulos, con tasas de embarazo 2025 por edad.', address: 'Parks South Square, plantas 12–13 (recepción) y 14, 2-11-18 Nambanaka, Naniwa-ku, Osaka 556-0011, Japón', nameLocal: 'IVFなんばクリニック', addressLocal: '〒556-0011 大阪府大阪市浪速区難波中2丁目11-18 パークスサウススクエア 12・13・14階', hours: 'Lun–Sáb 09:00–17:00 (mar y jue hasta las 20:00); dom 09:00–12:00 solo punción / transferencia de embriones', website: 'https://www.ivfnamba.com/' },
    {id: 'reproduction-clinic-osaka', name: 'Clínica Reproduction Osaka', city: 'Osaka', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'Fertilidad masculina'], desc: 'Especialidad de reproducción asistida y atención conjunta de infertilidad femenina y masculina en la planta 15 de Grand Front Osaka Tower A (Umeda).', address: 'Grand Front Osaka, Torre A, 15.ª planta, 4-20 Ofukacho, Kita-ku, Osaka 530-0011, Japón', nameLocal: 'リプロダクションクリニック大阪', addressLocal: '〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪タワーA 15F', hours: 'Lun, sáb, dom 09:00–17:00; mar–jue 09:00–19:30; vie 10:00–19:30', website: 'https://reproductionclinic.com/osaka' },
    {id: 'ivf-osaka-clinic', name: 'Clínica IVF Osaka', city: 'Osaka', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Clínica integral de reproducción asistida en Nagatahigashi (Higashiosaka).', address: '1-1-14 Nagatahigashi, Higashiosaka, Osaka 577-0012, Japón', addressLocal: '〒577-0012 大阪府東大阪市長田東1-1-14', hours: 'Lun, mié, vie, sáb 09:00–17:00; mar, jue 09:00–19:00; dom 09:00–12:00', website: 'https://www.ivfosaka.com/' },
    {id: 'horac-grand-front-osaka-clinic', name: 'Clínica HORAC Grand Front Osaka', city: 'Osaka', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI'], desc: 'Reproducción asistida y atención integral de fertilidad en la planta 15 de Grand Front Osaka Tower B (Umeda).', address: 'Grand Front Osaka, Torre B, 15.ª planta, 3-1 Ofukacho, Kita-ku, Osaka 530-0011, Japón', nameLocal: 'HORACグランフロント大阪クリニック', addressLocal: '〒530-0011 大阪府大阪市北区大深町3-1 グランフロント大阪タワーB 15F', hours: 'Lun, mié, vie, sáb 09:00–17:00; mar, jue 09:00–20:00; dom 09:00–12:00', website: 'https://www.ivfhorac.com/' },
    {id: 'nishitan-art-clinic-osaka', name: 'Clínica Nishitan ART Osaka', city: 'Osaka', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI', 'Congelación de óvulos'], desc: 'Clínica de reproducción asistida en Umeda (Kita-ku, Osaka), abierta hasta las 22:00 entre semana.', address: 'Edificio Osaka Dai-ichi Seimei, planta MB1, 1-8-17 Umeda, Kita-ku, Osaka 530-0001, Japón', nameLocal: 'にしたんARTクリニック 大阪院', addressLocal: '〒530-0001 大阪府大阪市北区梅田1-8-17 大阪第一生命ビル MB1階', hours: 'Lun–Vie 09:00–22:00; Sáb, Dom 09:00–18:00', website: 'https://nishitan-art.jp/branch/osaka/' },
    {id: 'nishitan-art-clinic-umekita', name: 'Clínica Nishitan ART Umekita', city: 'Osaka', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI', 'Congelación de óvulos'], desc: 'Clínica de reproducción asistida en el edificio sur de Grand Green Osaka (Umekita).', address: 'Grand Green Osaka, edificio sur, Gate Tower, 6.ª planta, 5-54 Ofukacho, Kita-ku, Osaka 530-0011, Japón', nameLocal: 'にしたんARTクリニック うめきた院', addressLocal: '〒530-0011 大阪府大阪市北区大深町5-54 グラングリーン大阪南館 ゲートタワ 6階', hours: 'Lun–Vie 09:00–22:00; Sáb, Dom 09:00–18:00', website: 'https://nishitan-art.jp/branch/umekita/' },
    {id: 'hanabusa-women-s-clinic', name: 'Clínica Hanabusa Women\'s', city: 'Kobe', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI'], desc: 'Una de las clínicas de salud reproductiva e infertilidad femenina más grandes de Kansai, en Sannomiya (Kobe).', address: 'Edificio Sannomiya Central, plantas 2, 7 y 8, 1-1-2 Sannomiyacho, Chuo-ku, Kobe, Hyogo 650-0021, Japón', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル 2・7・8階', hours: 'Lun, mié, vie 08:30–19:30; mar, jue 08:30–16:00; sáb, dom 08:30–15:00', website: 'http://www.hanabusaclinic.com/' },
    {id: 'hanabusa-men-s-clinic', name: 'Clínica Hanabusa Men\'s', city: 'Kobe', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['Fertilidad masculina'], desc: 'Clínica de infertilidad masculina en el mismo edificio que Hanabusa Women\'s Clinic, con coordinación de micro-TESE y reproducción asistida.', address: 'Edificio Sannomiya Central, 4.ª planta, 1-1-2 Sannomiyacho, Chuo-ku, Kobe, Hyogo 650-0021, Japón', nameLocal: '英メンズクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1-1-2 三宮セントラルビル4階', hours: 'Mié 17:30–20:00; vie 17:00–19:00; sáb 10:00–15:30; dom 10:00–14:00; cerrado lun, mar y jue', website: 'https://mens.hanabusaclinic.com/' },
    {id: 'kuala-lumpur-fertility-center-sample', name: 'Centro de Fertilidad de Kuala Lumpur (Ejemplo)', city: 'Kuala Lumpur', country: 'Malasia', flag: 'my', rating: '4.7', reviews: '152', success: '55%', services: ['FIV', 'IUI', 'Transferencia'], tags: ['Presupuesto', 'Normas claras'], desc: 'Procesos transparentes y costes accesibles para una planificación cuidadosa.' },
    {id: 'penang-reproductive-medicine-sample', name: 'Medicina Reproductiva de Penang (Ejemplo)', city: 'Penang', country: 'Malasia', flag: 'my', rating: '4.6', reviews: '64', success: '54%', services: ['FIV', 'Crioconservación'], tags: ['Coste transparente', 'Normas claras'], desc: 'Estructuras de coste claras, con asesores que explican cada paso y documento.' },
    {id: 'peking-university-third-hospital-reproductive-medicine-centre', name: 'Hospital Tercer de la Universidad de Pekín — Centro de Medicina Reproductiva', city: 'Pekín', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'IUI'], desc: 'Cuna del primer bebé por FIV de China continental; la información pública indica que su centro está autorizado para IUI, FIV-ET, ICSI y PGT y gestiona un banco de semen humano.', address: 'N.º 49 de Huayuan North Road, distrito de Haidian, Pekín, China', nameLocal: '北京大学第三医院', addressLocal: '北京市海淀区花园北路49号', hours: 'Lun–Vie 08:00–12:00, 13:30–17:00 (consultas especializadas fines de semana y festivos; con cita previa)' },
    {id: 'citic-xiangya-reproductive-and-genetic-hospital', name: 'Hospital Especializado en Reproducción y Genética CITIC-Xiangya', city: 'Changsha', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'IUI'], desc: 'Hospital especializado en reproducción y genética; la información pública indica que está autorizado para todas las técnicas de reproducción asistida y para PGT.', address: 'N.º 84 de Xiangya Road, distrito de Kaifu, Changsha, Hunan, China (sede Lugu: N.º 567 de Tongzipo West Road, zona de alta tecnología, Changsha)', nameLocal: '中信湘雅生殖与遗传专科医院', addressLocal: '湖南省长沙市开福区湘雅路84号（麓谷院区：长沙市高新区桐梓坡西路567号）', hours: 'Lun–Dom 07:30–17:00' },
    {id: 'hong-kong-sanatorium-and-hospital-ivf-centre', name: 'Hong Kong Sanatorium & Hospital — Centro de FIV', city: 'Happy Valley', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Congelación de óvulos'], desc: 'Centro de tratamiento de tecnología reproductiva con licencia en Hong Kong; la información pública indica que ofrece FIV, ICSI, PGT y congelación de óvulos.', address: '8.ª planta, bloque Li Shu Pui, Hong Kong Sanatorium & Hospital, 2 Village Road, Happy Valley, Hong Kong, China', nameLocal: '養和醫院', addressLocal: '香港跑馬地山村道2號養和醫院李樹培院8樓', hours: 'Lun–Vie 09:00–17:00; sáb. 09:00–13:00; cerrado dom. y festivos', website: 'https://www.puh3.net.cn/' },
    {id: 'union-hospital-union-reproductive-medicine-centre', name: 'Union Hospital — Centro de Medicina Reproductiva Union', city: 'Sha Tin', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI', 'Fertilidad masculina'], desc: 'Centro de medicina reproductiva dentro de un hospital privado en los Nuevos Territorios; la información pública indica que ofrece estudios de infertilidad femenina y masculina, reproducción asistida y continuidad obstétrica.', address: '2.ª planta, Union Hospital, 18 Fu Kin Street, Tai Wai, Sha Tin, Nuevos Territorios, Hong Kong, China', nameLocal: '仁安醫院', addressLocal: '香港新界沙田大圍富健街18號仁安醫院2樓', hours: 'Lun–Vie 09:00–17:00; sáb. 09:00–13:00; cerrado dom.', website: 'https://www.zxxyyy.cn/' },
    {id: 'the-women-s-clinic-group', name: 'The Women\'s Clinic Group', city: 'Central', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Centro privado de reproducción asistida en Central; la información pública indica que se centra en protocolos de estimulación individualizados y en pacientes de mayor edad.', address: '12.ª planta, Entertainment Building, 30 Queen\'s Road Central, Central, Hong Kong, China', nameLocal: '寶德醫務集團', addressLocal: '香港中環皇后大道中30號娛樂行12樓', hours: 'Lun–Vie 09:00–18:00; sáb. 09:00–13:00; cerrado dom.', website: 'https://www.hksh-hospital.com/' },
    {id: 'lee-women-s-hospital', name: 'Lee Women\'s Hospital', city: 'Taichung', country: 'Taiwán, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Institución autorizada para reproducción artificial; la información pública indica que destaca por la monitorización embrionaria time-lapse y por tratar a pacientes de mayor edad y con fallos repetidos de implantación.', address: 'N.º 30-6, Sec. 1, Changping Road, distrito de Beitun, Taichung, Taiwán, China', nameLocal: '茂盛醫院', addressLocal: '台中市北屯區昌平路一段30-6號', hours: 'Lun–Sáb 08:30–21:30; dom. 08:30–12:00 (según los horarios oficiales de cita)', website: 'https://www.union.org/' },
    {id: 'stork-fertility-center-hsinchu-taipei', name: 'Stork Fertility Center (Hsinchu / Taipéi)', city: 'Hsinchu', country: 'Taiwán, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Congelación de óvulos'], desc: 'Centro autorizado de reproducción artificial; la información pública indica que cuenta con banco de óvulos y laboratorio de embriología estandarizado, con FIV, PGT-A y coordinación transfronteriza.', address: 'N.º 80 de Zhongxiao Road, distrito Este, Hsinchu, Taiwán, China (sede de Taipéi: N.º 189 de Lequn 2nd Road, distrito de Zhongshan, Taipéi)', nameLocal: '送子鳥生殖中心', addressLocal: '新竹市東區忠孝路80號（台北院區：台北市中山區樂群二路189號）', hours: 'Lun–Sáb 09:00–21:00; dom. 09:00–17:00 (sede de Taipéi +886 2-2532-3355)', website: 'https://twcg.com.hk/' },
    {id: 'nuwa-fertility-center', name: 'NUWA Fertility Center', city: 'Taipéi', country: 'Taiwán, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Institución autorizada de reproducción artificial; la información pública indica que combina obstetricia y ginecología, endocrinología reproductiva y medicina china en un servicio multidisciplinar.', address: 'Plantas 14–15, N.º 149, Sec. 3, Xinyi Road, distrito de Da\'an, Taipéi, Taiwán, China', nameLocal: '禾馨宜蘊生殖中心', addressLocal: '台北市大安區信義路三段149號14–15樓', hours: 'Lun–Sáb 08:00–21:00; cerrado dom.', website: 'https://www.ivftaiwan.com/' },
    {id: 'ccrm-fertility-new-york', name: 'CCRM Fertility — Nueva York', city: 'Nueva York', country: 'Estados Unidos', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Grupo de fertilidad norteamericano; la información pública indica que es miembro de SART y destaca por el cultivo de blastocistos y el cribado genético.', address: '810 Seventh Avenue, planta 21, Nueva York, NY 10019, EE. UU.', addressLocal: '810 7th Ave, 21st Floor, New York, NY 10019, USA', hours: 'Lun–Vie 07:00–17:00; fines de semana y festivos 08:00–10:00 (solo monitorización)', website: 'https://www.e-stork.com.tw/' },
    {id: 'rma-of-new-york', name: 'RMA de Nueva York', city: 'Nueva York', country: 'Estados Unidos', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Congelación de óvulos'], desc: 'Centro de medicina reproductiva en Nueva York; la información pública indica que es miembro de SART y cuenta con equipo para pacientes internacionales.', address: '635 Madison Avenue, planta 10, Nueva York, NY 10022, EE. UU.', addressLocal: '635 Madison Avenue, 10th Floor, New York, NY 10022, USA', hours: 'Lun–Vie 07:00–17:00; fines de semana 07:00–12:00', website: 'https://www.nuwacare.com/' },
    {id: 'hrc-fertility-pasadena', name: 'HRC Fertility — Pasadena', city: 'Pasadena', country: 'Estados Unidos', flag: 'us', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Congelación de óvulos'], desc: 'Grupo de fertilidad de California; la información pública indica amplia experiencia en pacientes internacionales y en pruebas genéticas preimplantacionales.', address: '55 S. Lake Ave, Suite 900, Pasadena, CA 91101, EE. UU.', addressLocal: '55 S. Lake Ave, Suite 900, Pasadena, CA 91101, USA', hours: 'Lun–Vie 07:30–16:30; monitorización de fin de semana con cita', website: 'https://www.ccrmivf.com/' },
    {id: 'trio-fertility', name: 'TRIO Fertility', city: 'Toronto', country: 'Canadá', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI', 'Congelación de óvulos'], desc: 'Centro de medicina reproductiva en Toronto; la información pública indica que es de los mayores de Canadá y participa en el programa público de Ontario.', address: '655 Bay Street, plantas 11 y 18, Toronto, ON M5G 2K4, Canadá', addressLocal: '655 Bay Street, 11th & 18th Floors, Toronto, ON M5G 2K4, Canada', hours: 'Lun–Vie 07:00–16:30; fines de semana 07:00–12:00', website: 'https://www.rmany.com/' },
    {id: 'olive-fertility-centre', name: 'Olive Fertility Centre', city: 'Vancouver', country: 'Canadá', flag: 'ca', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Centro de fertilidad en Vancouver; la información pública indica que usa cultivo embrionario time-lapse.', address: '300-555 West 12th Avenue, Torre Este, Vancouver, BC V5Z 3X7, Canadá', addressLocal: '300-555 West 12th Avenue, East Tower, Vancouver, BC V5Z 3X7, Canada', hours: 'Lun–Vie 07:30–16:30; fines de semana 08:00–12:00', website: 'https://www.havingbabies.com/' },
    {id: 'jetanin-hospital', name: 'Hospital Jetanin', city: 'Bangkok', country: 'Tailandia', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Hospital de Bangkok dedicado a la reproducción asistida.', address: '5 Soi Chidlom, Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330, Tailandia', addressLocal: '5 Soi Chidlom, Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330, Thailand', hours: 'Lun–Dom 08:00–17:00', website: 'https://triofertility.com/' },
    {id: 'bnh-hospital-bangkok-international-fertility-centre', name: 'BNH Hospital — Centro Internacional de Fertilidad de Bangkok', city: 'Bangkok', country: 'Tailandia', flag: 'th', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Hospital general en Bangkok; la información pública indica que su centro de fertilidad ofrece cultivo embrionario con continuidad obstétrica integrada.', address: '9/1 Convent Road, Silom, Bang Rak, Bangkok 10500, Tailandia', addressLocal: '9/1 Convent Road, Silom, Bang Rak, Bangkok 10500, Thailand', hours: 'Lun–Dom 08:00–17:00 (urgencias 24 h)', website: 'https://www.olivefertility.com/' },
    {id: 'ecomed-clinic', name: 'Clínica Ecomed', city: 'Almatý', country: 'Kazajistán', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Institución de fertilidad en Almatý; la información pública indica que es uno de los primeros centros de reproducción asistida de Kazajistán.', address: '78 Avenida Gagarin, Almatý 050000, Kazajistán', addressLocal: '78 Gagarin Avenue, Almaty 050000, Kazakhstan', hours: 'Lun–Vie 08:00–18:00; sáb. 09:00–14:00; cerrado dom.', website: 'https://jetanin.com/' },
    {id: 'irm-institute-of-reproductive-medicine', name: 'IRM — Instituto de Medicina Reproductiva', city: 'Almatý', country: 'Kazajistán', flag: 'kz', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Institución privada especializada en reproducción en Almatý; la información pública indica que dispone de laboratorio de genética y coordinación para pacientes internacionales.', address: '99 Calle Tole Bi, Almatý 050012, Kazajistán', addressLocal: '99 Tole Bi Street, Almaty 050012, Kazakhstan', hours: 'Lun–Vie 08:00–18:00; sáb. 09:00–15:00; cerrado dom.', website: 'https://www.bnhhospital.com/' },
    {id: 'kyrgyz-research-center-of-human-reproduction', name: 'Centro Kyrgyz de Investigación de Reproducción Humana', city: 'Biskek', country: 'Kirguistán', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Institución pública de medicina reproductiva e investigación en Biskek; la información pública indica que contribuye a los estándares clínicos y técnicos nacionales de reproducción asistida.', address: '188 Calle Baitik Baatyr, Biskek 720005, Kirguistán', addressLocal: '188 Baitik Baatyr Street, Bishkek 720005, Kyrgyzstan', hours: 'Lun–Vie 08:00–16:00; cerrado fines de semana', website: 'https://ecomed.kz/' },
    {id: 'delta-med-fertility-clinic', name: 'Delta Med Fertility Clinic', city: 'Biskek', country: 'Kirguistán', flag: 'kg', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Clínica privada de fertilidad en Biskek; la información pública indica que ofrece FIV, ICSI, crioconservación de gametos y consulta médica internacional.', address: '124/1 Calle Toktogul, Biskek, Kirguistán', addressLocal: '124/1 Toktogul Street, Bishkek, Kyrgyzstan', hours: 'Lun–Sáb 08:30–17:30; cerrado dom.', website: 'https://irm.kz/' },
    {id: 'reproart-georgian-american-center-for-reproductive-medicine', name: 'ReproART — Centro Georgiano-Estadounidense de Medicina Reproductiva', city: 'Tiflis', country: 'Georgia', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro de reproducción en Tiflis; la información pública indica que opera conforme a los estándares de la ASRM.', address: '36 Calle Sulkhan Tsintsadze, 0160 Tiflis, Georgia', addressLocal: '36 Sulkhan Tsintsadze Street, 0160 Tbilisi, Georgia', hours: 'Lun–Vie 09:30–17:30; sáb. 10:00–14:00; cerrado dom.', website: 'https://reproart.ge/' },
    {id: 'zhordania-medical-centre', name: 'Centro Médico Zhordania', city: 'Tiflis', country: 'Georgia', flag: 'ge', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Institución de reproducción humana y ginecología en Tiflis; la información pública indica que ofrece atención de infertilidad y cultivo embrionario.', address: '2/6 Calle Ljubljana, Digomi, 0159 Tiflis, Georgia', addressLocal: '2/6 Ljubljana Street, Digomi, 0159 Tbilisi, Georgia', hours: 'Lun–Vie 09:30–17:30; sáb. 09:00–15:00; cerrado dom.', website: 'https://www.zhordaniaclinic.ge/' },
    {id: 'fertility-center-armenia', name: 'Fertility Center Armenia', city: 'Ereván', country: 'Armenia', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Clínica de fertilidad en Ereván; la información pública indica que sigue las guías clínicas de ESHRE y cuenta con laboratorio de embriología.', address: '24/1 Avenida Mashtots, Ereván 0002, Armenia', addressLocal: '24/1 Mashtots Avenue, Yerevan 0002, Armenia', hours: 'Lun–Vie 09:00–17:00; sáb. 09:30–14:00; cerrado dom.', website: 'https://fertilitycenter.am/' },
    {id: 'astghik-medical-center-reproductive-medicine', name: 'Centro Médico Astghik — Medicina Reproductiva', city: 'Ereván', country: 'Armenia', flag: 'am', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Hospital general privado en Ereván; la información pública indica que su servicio de reproducción cubre desde el ciclo de FIV hasta el parto.', address: '28/1 Calle Daniel Varuzhan, Ereván 0032, Armenia', addressLocal: '28/1 Daniel Varuzhan Street, Yerevan 0032, Armenia', hours: 'Lun–Vie 09:00–17:00; sáb. 09:00–14:00; cerrado dom.', website: 'https://astghikmc.am/' },
    {id: 'isida-clinic', name: 'Clínica ISIDA', city: 'Kiev', country: 'Ucrania', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Centro de obstetricia, ginecología y reproducción asistida en Kiev; la información pública indica que acumula muchos años de experiencia clínica en TRA.', address: '65 Bulevar Václav Havel, Kiev 03126, Ucrania', addressLocal: '65 Vatslava Havela Blvd, Kyiv 03126, Ukraine', hours: 'Lun–Dom 08:00–20:00', website: 'https://isida.ua/' },
    {id: 'intersono-medicover-group', name: 'Intersono Medicover Group', city: 'Leópolis', country: 'Ucrania', flag: 'ua', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro de reproducción en Leópolis; la información pública indica que pertenece a un grupo sanitario europeo y atiende a pacientes internacionales.', address: '18 Calle Antonovycha, Leópolis 79057, Ucrania', addressLocal: '18 Antonovycha Street, Lviv 79057, Ukraine', hours: 'Lun–Vie 08:00–20:00; sáb. 09:00–17:00; cerrado dom.', website: 'https://intersono-ivf.com/' },
    {id: 'institute-of-life-iaso', name: 'Institute of Life – IASO', city: 'Atenas', country: 'Grecia', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro de reproducción dentro del hospital materno IASO de Atenas; la información pública indica que cuenta con sistemas de monitorización embrionaria y coordinación internacional.', address: '37-39 Avenida Kifisias, Marousi, 15123 Atenas, Grecia', addressLocal: '37-39 Kifisias Avenue, Marousi, 15123 Athens, Greece', hours: 'Lun–Vie 08:00–20:00; sáb. 08:00–15:00; cerrado dom.', website: 'https://www.iolife.eu/' },
    {id: 'newlife-ivf-greece', name: 'Newlife IVF Greece', city: 'Tesalónica', country: 'Grecia', flag: 'gr', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Clínica de fertilidad en el norte de Grecia; la información pública indica que atiende desde hace años a pacientes europeos e internacionales.', address: '191 Ethnikis Antistaseos, Kalamaria, 55134 Tesalónica, Grecia', addressLocal: '191 Ethnikis Antistaseos, Kalamaria, 55134 Thessaloniki, Greece', hours: 'Lun–Vie 08:30–17:00; sáb. 09:00–14:00; cerrado dom.', website: 'https://www.newlife-ivf.co.uk/' },
    {id: 'isis-clinic', name: 'Clínica ISIS', city: 'Nicosia', country: 'Chipre (sur)', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Centro de fertilidad en la República de Chipre (UE); la información pública indica que su laboratorio sigue la directiva europea de tejidos.', address: '24 Calle Achaion, Engomi, 2413 Nicosia, Chipre', addressLocal: '24 Achaion Street, Engomi, 2413 Nicosia, Cyprus', hours: 'Lun–Vie 08:00–17:00; sáb. 08:30–13:00; cerrado dom.', website: 'https://isisclinic.com/' },
    {id: 'dunya-ivf-clinic', name: 'Clínica Dunya IVF', city: 'Kirenia', country: 'Chipre (norte)', flag: 'cy', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT', 'Congelación de óvulos'], desc: 'Clínica privada de fertilidad en el norte de Chipre; la información pública indica que atiende a pacientes europeos y de Oriente Medio. La zona queda fuera de la jurisdicción de la UE: verifica antes la documentación transfronteriza.', address: '23 Kadife Sokak, Ozanköy, Kirenia (Girne), Chipre', addressLocal: '23 Kadife Sokak, Ozanköy, Kyrenia (Girne), Cyprus', hours: 'Lun–Vie 08:30–17:30; sáb. 08:30–14:00; cerrado dom.', website: 'https://www.dunyaivf.com/' },
    {id: 'american-hospital-tirana-fertility-centre', name: 'American Hospital Tirana — Centro de Fertilidad', city: 'Tirana', country: 'Albania', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Grupo hospitalario general privado en Tirana; la información pública indica que su servicio de fertilidad atiende en inglés e italiano.', address: 'Rr. Lord Bajron, Laprakë, 1026 Tirana, Albania', addressLocal: 'Rr. Lord Bajron, Laprakë, 1026 Tirana, Albania', hours: 'Lun–Sáb 08:00–20:00 (urgencias 24 h)', website: 'https://spitaliamerikan.com/' },
    {id: 'hygeia-hospital-tirana-ivf-department', name: 'Hygeia Hospital Tirana — Servicio de FIV', city: 'Tirana', country: 'Albania', flag: 'al', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Hospital general en Tirana; la información pública indica que dispone de consulta y laboratorio de fertilidad con FIV, ICSI y diagnóstico genético preimplantacional.', address: 'Fushë-Mëmez, Kashar, Km 01 Autopista Tiranë-Durrës, Tirana, Albania', addressLocal: 'Fushë-Mëmez, Kashar, Km 01 Autostrada Tiranë-Durrës, Tirana, Albania', hours: 'Lun–Sáb 08:00–19:00 (hospital abierto 24 h)', website: 'https://hygeia.al/' },
    {id: 'ingenes', name: 'Ingenes', city: 'Ciudad de México', country: 'México', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Grupo de fertilidad en Ciudad de México; la información pública indica que ofrece paquetes de varios ciclos y coordinación para pacientes internacionales.', address: 'Carretera México-Toluca 5420, piso 6, El Yaqui, Cuajimalpa, 05320 Ciudad de México, México', addressLocal: 'Carretera México-Toluca 5420, Piso 6, El Yaqui, Cuajimalpa, 05320 Ciudad de México, Mexico', hours: 'Lun–Vie 07:30–18:00; sáb. 07:30–14:00; cerrado dom.', website: 'https://www.ingenes.com/' },
    {id: 'ur-crea-medicina-reproductiva', name: 'UR Crea Medicina Reproductiva', city: 'Ciudad de México', country: 'México', flag: 'mx', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro de medicina reproductiva en Ciudad de México; la información pública indica que pertenece a un grupo internacional español de fertilidad.', address: 'Vasco de Quiroga 4001, Torre A, piso 10, Santa Fe, 05348 Ciudad de México, México', addressLocal: 'Vasco de Quiroga 4001, Torre A Piso 10, Santa Fe, 05348 Ciudad de México, Mexico', website: 'https://urcrea.com/' },
    {id: 'inser-instituto-de-fertilidad-humana', name: 'Inser — Instituto de Fertilidad Humana', city: 'Medellín', country: 'Colombia', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro especializado de fertilidad en Colombia; la información pública indica que está acreditado por REDLARA y tiene experiencia con pacientes internacionales.', address: 'Calle 12 # 39-60, El Poblado, Medellín, Antioquia, Colombia', addressLocal: 'Calle 12 # 39-60, El Poblado, Medellín, Antioquia, Colombia', hours: 'Lun–Vie 07:00–18:00; sáb. 07:00–13:00; cerrado dom.', website: 'https://www.inser.com.co/' },
    {id: 'profamilia-fertilidad', name: 'Profamilia Fertilidad', city: 'Bogotá', country: 'Colombia', flag: 'co', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Organización sin ánimo de lucro de salud reproductiva en Bogotá; la información pública indica que ofrece FIV y diagnóstico genético.', address: 'Calle 34 # 14-52, Teusaquillo, Bogotá, Colombia', addressLocal: 'Calle 34 # 14-52, Teusaquillo, Bogotá, Colombia', hours: 'Lun–Vie 07:00–19:00; sáb. 07:00–16:30; cerrado dom.', website: 'https://profamilia.org.co/' },
    {id: 'cegyr-centro-de-estudios-en-ginecolog-a-y-reproducci-n', name: 'CEGyR — Centro de Estudios en Ginecología y Reproducción', city: 'Buenos Aires', country: 'Argentina', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro de fertilidad en Buenos Aires; la información pública indica que fue de los primeros de Sudamérica en ofrecer pruebas genéticas preimplantacionales.', address: 'Viamonte 1432, C1055ABB Buenos Aires, Argentina', addressLocal: 'Viamonte 1432, C1055ABB Buenos Aires, Argentina', hours: 'Lun–Vie 08:00–19:00; sáb. 08:00–13:00; cerrado dom.', website: 'https://www.cegyr.com/' },
    {id: 'halitus-instituto-m-dico', name: 'Halitus Instituto Médico', city: 'Buenos Aires', country: 'Argentina', flag: 'ar', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Congelación de óvulos'], desc: 'Institución de medicina reproductiva e inmunología reproductiva en Buenos Aires; la información pública indica que ofrece TRA, banco de gametos y asesoramiento genético.', address: 'Marcelo T. de Alvear 2084, C1122AAF Buenos Aires, Argentina', addressLocal: 'Marcelo T. de Alvear 2084, C1122AAF Buenos Aires, Argentina', hours: 'Lun–Vie 08:00–20:00; sáb. 08:00–13:00; cerrado dom.', website: 'https://halitus.com/' },
    {id: 'lister-hospital-and-fertility-centre', name: 'Lister Hospital and Fertility Centre', city: 'Acra', country: 'Ghana', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'IUI'], desc: 'Hospital privado y centro de fertilidad en Acra; la información pública indica que atiende a pacientes locales e internacionales.', address: 'No. 1 Finali Drive, Airport Hills Estate, East Airport, Acra, Ghana', addressLocal: 'No. 1 Finali Drive, Airport Hills Estate, East Airport, Accra, Ghana', hours: 'Lun–Vie 08:00–17:00; sáb. 08:00–14:00; urgencias 24 h', website: 'https://www.listerhospital.com.gh/' },
    {id: 'pro-vita-specialist-hospital', name: 'Pro-Vita Specialist Hospital', city: 'Tema', country: 'Ghana', flag: 'gh', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Hospital especializado en Tema; la información pública indica que se centra en infertilidad, FIV/ICSI y obstetricia de alto riesgo.', address: 'Nana Prempeh Street, Community 6, Tema (Gran Acra), Ghana', addressLocal: 'Nana Prempeh Street, Community 6, Tema (Greater Accra), Ghana', hours: 'Lun–Vie 08:00–17:00; sáb. 08:00–13:00; urgencias 24 h', website: 'https://www.provitaspecialisthospital.com/' },
    { id: 'heal-fertility-centre', name: 'Centro de Fertilidad HEAL', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV'], desc: 'Centro privado moderno de medicina reproductiva en el centro de Hong Kong; ofrece evaluación de fertilidad, FIV, ICSI, congelación de embriones y planes de tratamiento individualizados.', address: '10/F, One Chinachem Central, 22 Des Voeux Road Central, Central, Hong Kong, China', nameLocal: '希愈生殖医学中心', hours: 'Lun–Vie 09:00–18:00；Sáb 09:00–13:00；cerrado domingos y festivos' },
    { id: 'hong-kong-reproductive-health-centre', name: 'Centro de Salud Reproductiva de Hong Kong (HKRMC)', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV', 'IUI'], desc: 'Centro privado especializado en medicina reproductiva en Tsim Sha Tsui; ofrece pruebas de infertilidad, IUI, FIV/ICSI y tratamiento de reproducción asistida.', address: 'Suite 1228–1230, 12/F, Ocean Centre, Canton Road, Tsim Sha Tsui, Kowloon, Hong Kong, China', nameLocal: '香港生殖医疗中心', hours: 'Lun–Vie 09:00–13:00、15:00–18:00；Sáb 09:00–13:00；cerrado domingos y festivos', website: 'https://www.fertility.com.hk/' },
    { id: 'gleneagles-hospital-hong-kong', name: 'Hospital Gleneagles Hong Kong — Obstetricia y Ginecología', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Gran hospital privado general de Hong Kong con consultas de obstetricia, ginecología y evaluación reproductiva; según fuentes públicas colabora con especialistas de la Universidad de Hong Kong.', address: '1/F, Clinic N, Tower A, Gleneagles Hospital, 1 Nam Fung Path, Wong Chuk Hang; 2008B, 20/F, New World Tower 1, 16–18 Queen\'s Road Central, Hong Kong, China', nameLocal: '港怡医院（妇产科门诊）', hours: 'Lun–Vie 09:00–18:00；Sáb 09:00–13:00；cerrado domingos y festivos', website: 'https://gleneagles.hk/' },
    { id: 'queen-mary-hospital-hku-ivf-centre', name: 'Hospital Queen Mary — Centro de Reproducción Asistida de HKU', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Uno de los centros públicos de reproducción asistida más antiguos de Hong Kong; requiere derivación médica. La lista de espera pública es larga y los pacientes elegibles pueden usar la consulta privada de HKU.', address: 'S5, 5/F, Block S, Queen Mary Hospital, Pok Fu Lam Road; Centro de FIV / consultas privadas: habitación 528, 5/F, Bloque K, Hong Kong, China', nameLocal: '玛丽医院（香港大学辅助生育中心）', hours: 'Lun–Vie 09:00–17:00；Sáb 09:00–13:00；cerrado domingos y festivos', website: 'https://hkuivf.hku.hk/' },
    { id: 'prince-of-wales-hospital-cuhk-ivf-centre', name: 'Hospital Príncipe de Gales — Centro de Reproducción Asistida de CUHK', city: 'Hong Kong', country: 'Hong Kong, China', flag: 'hk', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI', 'Criopreservación de óvulos'], desc: 'Centro público universitario de reproducción asistida en Sha Tin, vinculado a la Universidad China de Hong Kong; fuentes públicas enumeran IUI, FIV, ICSI, PGT y crioconservación de gametos.', address: '9/F, Bloque EF, Edificio Antiguo, Hospital Príncipe de Gales, 30–32 Ngan Shing Street, Sha Tin, Nuevos Territorios, Hong Kong, China', nameLocal: '威尔斯亲王医院（中大辅助生育技术中心）', hours: 'Lun–Vie 08:30–17:00（horarios de cita y extracción según la clínica）；Sáb、cerrado domingos y festivos', website: 'https://ivfhk.com/' },
    { id: 'pumch-reproductive-centre', name: 'Hospital de Medicina de Pekín — Centro Reproductivo', city: 'Pekín', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'IUI'], desc: 'Hospital autorizado formalmente para IAI, FIV-ET convencional e ICSI, con experiencia destacada en endocrinología reproductiva compleja.', address: 'No. 1 Shuaifuyuan, Wangfujing, Distrito de Dongcheng, Pekín, China', nameLocal: '北京协和医院（生殖中心）', hours: 'Lun–Vie 08:00–12:00、13:30–17:00', website: 'https://www.pumch.cn/' },
    { id: 'beijing-obstetrics-gynecology-hospital', name: 'Hospital de Obstetricia y Ginecología de Pekín — Medicina Reproductiva', city: 'Pekín', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV', 'IUI'], desc: 'Conocido hospital terciario de obstetricia y ginecología de Pekín; fuentes públicas enumeran IAI, FIV-ET e ICSI como técnicas autorizadas.', address: 'No. 251 Yaojiayuan Road, Distrito de Chaoyang, Pekín, China', nameLocal: '北京妇产医院（生殖医学科）', hours: 'Lun–Vie 08:00–12:00、13:00–17:00', website: 'https://www.bjogh.com.cn/' },
    { id: 'beijing-jedy-hospital', name: 'Hospital JEDY de Pekín', city: 'Pekín', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV', 'IUI'], desc: 'Hospital privado especializado en reproducción, autorizado formalmente para IAI, FIV-ET e ICSI.', address: 'Edificio 11, No. 29 Zhichun Road, Distrito de Haidian, Pekín, China', nameLocal: '北京家恩德运医院', hours: 'Todos los días 08:00–17:00', website: 'https://www.jedy.com.cn/' },
    { id: 'renji-hospital-reproductive-centre', name: 'Hospital Renji — Centro de Medicina Reproductiva', city: 'Shanghái', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Uno de los mayores centros de reproducción asistida de Shanghái, autorizado para IAI, IAD, FIV-ET, ICSI y PGT, y sede del banco de esperma humano de Shanghái.', address: 'No. 845 Lingshan Road, Pudong, Shanghái, China (sede norte / Centro Reproductivo)', nameLocal: '仁济医院（生殖医学中心）', hours: 'Lun–Sáb 08:00–11:30、13:30–17:00', website: 'https://www.renji.com/' },
    { id: 'fudan-obgyn-ji-ai-centre', name: 'Hospital de Obstetricia y Ginecología de Fudan — Centro Ji Ai', city: 'Shanghái', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Conocido centro sinoestadounidense de reproducción y genética, autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 352 Dalin Road, Distrito de Huangpu, Shanghái, China (Centro Ji Ai)', nameLocal: '复旦大学附属妇产科医院（集爱中心）', hours: 'Lun–Vie 08:00–11:30、13:00–16:30；consulta matutina los sábados', website: 'https://www.jiai.com/' },
    { id: 'international-peace-maternity-hospital', name: 'Hospital Internacional de Paz para Madres y Niños — Medicina Reproductiva', city: 'Shanghái', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Hospital terciario de maternidad líder en Shanghái, autorizado para IAI, FIV-ET, ICSI y PGT.', address: 'No. 910 Hengshan Road, Distrito de Xuhui, Shanghái, China', nameLocal: '国际和平妇幼保健院（生殖医学科）', hours: 'Lun–Vie 08:00–11:30、13:30–17:00', website: 'https://www.ipmch.com.cn/' },
    { id: 'first-affiliated-hospital-sun-yat-sen', name: 'Primer Hospital Afiliado de la Universidad Sun Yat-sen — Centro Reproductivo', city: 'Guangzhou', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Centro reproductivo líder del sur de China, autorizado para IAI, FIV-ET, ICSI y PGT.', address: 'No. 58 Zhongshan 2nd Road, Distrito de Yuexiu, Guangzhou, Guangdong, China', nameLocal: '中山大学附属第一医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:30–17:30', website: 'https://www.fahsysu.org.cn/' },
    { id: 'third-affiliated-hospital-guangzhou-medical', name: 'Tercer Hospital Afiliado de la Universidad Médica de Guangzhou — Centro Reproductivo', city: 'Guangzhou', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Uno de los primeros hospitales terciarios de Guangdong en realizar FIV; autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 63 Duobao Road, Distrito de Liwan, Guangzhou, Guangdong, China', nameLocal: '广州医科大学附属第三医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:30–17:30；consulta matutina los sábados', website: 'https://www.gy3y.com/' },
    { id: 'guangdong-women-children-hospital', name: 'Hospital de Mujeres y Niños de Guangdong — Salud Reproductiva', city: 'Guangzhou', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Hospital de maternidad líder a nivel provincial, autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 521 y 523 Xingnan Avenue, Distrito de Panyu, Guangzhou, Guangdong, China (sede Panyu; también sede Yuexiu)', nameLocal: '广东省妇幼保健院（生殖健康与不孕症科）', hours: 'Lun–Vie 08:00–12:00、14:00–17:00', website: 'https://www.e3861.com/' },
    { id: 'west-china-second-university-hospital', name: 'Segundo Hospital Universitario de China Occidental — Medicina Reproductiva', city: 'Chengdu', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Centro público líder de medicina reproductiva del suroeste de China, autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 1416, Sección 1 de Chenglong Avenue, Distrito de Chenghua, Chengdu, Sichuan, China (sede Jinjiang)', nameLocal: '四川大学华西第二医院（生殖医学科）', hours: 'Lun–Vie 08:00–12:00、13:30–17:30', website: 'https://www.motherchildren.com/' },
    { id: 'chengdu-women-children-central-hospital', name: 'Hospital Central de Mujeres y Niños de Chengdu — Salud Reproductiva', city: 'Chengdu', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Gran hospital terciario de maternidad de Chengdu, con IAI, FIV-ET, ICSI y PGT en funcionamiento.', address: 'No. 1617 Riyue Avenue, Distrito de Qingyang, Chengdu, Sichuan, China', nameLocal: '成都市妇女儿童中心医院（生殖健康与不孕症科）', hours: 'Lun–Vie 08:00–12:00、13:30–17:30', website: 'https://www.wcch.cn/' },
    { id: 'chengdu-xinan-womens-hospital', name: 'Hospital de Mujeres Xinan de Chengdu', city: 'Chengdu', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV', 'IUI'], desc: 'Gran hospital privado especializado en reproducción asistida del suroeste de China, autorizado para IAI, FIV-ET, ICSI y técnicas relacionadas.', address: 'No. 66 Bisheng Road, Distrito de Jinjiang, Chengdu, Sichuan, China', nameLocal: '成都西囡妇科医院', hours: 'Todos los días 08:00–17:30', website: 'https://www.xinanivf.com/' },
    { id: 'tongji-hospital-reproductive-centre', name: 'Hospital Tongji — Centro de Medicina Reproductiva', city: 'Wuhan', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Centro reproductivo líder del centro de China, autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 1095 Jiefang Avenue, Distrito de Qiaokou, Wuhan, Hubei, China', nameLocal: '同济医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://www.tjh.com.cn/' },
    { id: 'union-hospital-wuhan-reproductive-centre', name: 'Hospital Union del Colegio Médico Tongji — Centro Reproductivo', city: 'Wuhan', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Hospital general terciario de reconocimiento nacional, con IAI, IAD, FIV-ET, ICSI y PGT en funcionamiento.', address: 'No. 1277 Jiefang Avenue, Distrito de Jianghan, Wuhan, Hubei, China', nameLocal: '协和医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://www.whuh.com/' },
    { id: 'wuhan-university-renmin-hospital', name: 'Hospital Renmin de la Universidad de Wuhan — Centro Reproductivo', city: 'Wuhan', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Hospital terciario clave de la provincia de Hubei, con IAI, IAD, FIV-ET, ICSI y PGT en funcionamiento.', address: 'No. 99 Zhangzhidong Road, Distrito de Wuchang, Wuhan, Hubei, China', nameLocal: '武汉大学人民医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://www.rmhospital.com/' },
    { id: 'tangdu-hospital-reproductive-centre', name: 'Hospital Tangdu — Centro de Medicina Reproductiva', city: 'Xi\'an', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Uno de los mayores centros de medicina reproductiva del noroeste de China, autorizado para IAI, IAD, FIV-ET, ICSI y PGT.', address: 'No. 569 Xinshi Road, Distrito de Baqiao, Xi\'an, Shaanxi, China', nameLocal: '唐都医院（妇产科生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://tdyy.fmmu.edu.cn/' },
    { id: 'northwest-women-children-hospital', name: 'Hospital de Mujeres y Niños del Noroeste — Centro Reproductivo', city: 'Xi\'an', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV', 'IUI'], desc: 'Hospital terciario de maternidad administrado por la autoridad sanitaria de Shaanxi, autorizado para IAI, IAD, FIV-ET, ICSI, PGT y el banco de esperma de Shaanxi.', address: 'No. 1616 Yanxiang Road, Distrito de Yanta, Xi\'an, Shaanxi, China (sede Qujiang)', nameLocal: '西北妇女儿童医院（生殖中心）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://www.nwwch.com/' },
    { id: 'xian-jiaotong-first-affiliated-hospital', name: 'Primer Hospital Afiliado de la Universidad Jiaotong de Xi\'an — Medicina Reproductiva', city: 'Xi\'an', country: 'China continental', flag: 'cn', directory: true, rating: '', reviews: '', success: '', services: ['ICSI', 'FIV', 'IUI'], desc: 'Hospital terciario de gran capacidad del noroeste de China, con IAI, FIV-ET e ICSI en funcionamiento.', address: 'No. 277 Yanta West Road, Distrito de Yanta, Xi\'an, Shaanxi, China', nameLocal: '西安交通大学第一附属医院（生殖医学科）', hours: 'Lun–Vie 08:00–12:00、14:00–17:30', website: 'https://www.jdyfy.com/' },
    { id: 'ntuh-reproductive-centre', name: 'Hospital Universitario Nacional de Taiwán — Centro de Medicina Reproductiva', city: 'Taipéi', country: 'Taiwán, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Uno de los centros médicos públicos de mayor autoridad académica de Taiwán, China; autorizado para reproducción artificial y destacado en infertilidad de edad avanzada y endocrinología reproductiva compleja.', address: '9/F, No. 8 Zhongshan South Road, Distrito de Zhongzheng, Taipéi, Taiwán, China', nameLocal: '台大医院（生殖医学中心）', hours: 'Lun–Vie 08:00–12:00、13:30–17:00', website: 'https://www.ntuh.gov.tw/' },
    { id: 'taipei-veterans-general-hospital', name: 'Hospital General de los Veteranos de Taipéi — Centro Reproductivo', city: 'Taipéi', country: 'Taiwán, China', flag: 'tw', directory: true, rating: '', reviews: '', success: '', services: ['PGT', 'ICSI', 'FIV'], desc: 'Gran centro médico público de Taipéi autorizado para reproducción artificial; ofrece FIV, ICSI, PGT y congelación de óvulos.', address: 'No. 201, Sec. 2 Shipai Road, Distrito de Beitou, Taipéi, Taiwán, China', nameLocal: '台北荣民总医院（生殖医学中心）', hours: 'Lun–Vie 08:30–12:00、13:30–17:00', website: 'https://wd.vghtpe.gov.tw/obgy/' },
    { id: 'sugiyama-clinic-setagaya', name: 'Clínica Obstétrica Sugiyama, Setagaya', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'Hospital fundacional del Grupo Médico Sugiyama, con servicios integrados de ginecología, maternidad y reproducción asistida.', address: '2-37-11 Matsubara, Setagaya-ku, Tokio 156-0043, Japón', nameLocal: '杉山産婦人科 世田谷本院', addressLocal: '〒156-0043 東京都世田谷区松原2丁目37-11', hours: 'Lun–Sáb 08:30–12:00, 14:00–16:30 (algunos días hasta 18:00); cerrado domingos y festivos', website: 'https://www.sugiyama.or.jp/setagaya/' },
    { id: 'reproduction-clinic-tokyo', name: 'Reproduction Clinic Tokio', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Clínica insignia del grupo en Tokio, en Shiodome City Center; ofrece diagnóstico conjunto de infertilidad masculina y femenina, FIV/ICSI y pruebas genéticas preimplantatorias.', address: '3F, Shiodome City Center, 1-5-2 Higashi-Shinbashi, Minato-ku, Tokio 105-7103, Japón', nameLocal: 'リプロダクションクリニック東京', addressLocal: '〒105-7103 東京都港区東新橋1丁目5-2 汐留シティセンター 3F', hours: 'Lun, Sáb, Dom 09:00–17:00; Mar–Vie 09:00–19:30', website: 'https://reproductionclinic.com/tokyo' },
    { id: 'asada-ladies-clinic-shinagawa', name: 'Clínica de Mujeres Asada, Shinagawa', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Clínica del grupo Asada en Tokio, junto a la salida este de la estación de Shinagawa, centrada en el cultivo embrionario y protocolos de estimulación basados en evidencia.', address: '3F, Shinagawa Front Building, 2-3-13 Konan, Minato-ku, Tokio 108-0075, Japón', nameLocal: '浅田レディース品川クリニック', addressLocal: '〒108-0075 東京都港区港南2丁目3-13 品川フロントビル 3F', hours: 'Lun–Mié, Vie 08:30–12:30, 14:00–18:00; Jue, Sáb 08:30–12:30; cerrado domingos', website: 'https://ivf-asada.jp/shinagawa/' },
    { id: 'yamazaki-clinic-ikebukuro', name: 'Clínica Yamazaki (Ikebukuro)', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'Centro de ginecología y atención reproductiva en la zona de Ikebukuro, Tokio; la dirección exacta y las credenciales no están confirmadas en fuentes públicas: consulta la información de la clínica al reservar.', address: 'Zona de Higashi-Ikebukuro, Toshima-ku, Tokio (dirección exacta no confirmada en fuentes públicas)', nameLocal: '山崎クリニック', hours: 'Normalmente Lun–Vie 09:00–18:00; consulta sábados por la mañana (según aviso de la clínica)' },
    { id: 'tanaka-ladies-clinic', name: 'Clínica de Mujeres Tanaka', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: [], desc: 'Clínica local de Tokio que ofrece pruebas de infertilidad y reproducción asistida; la ubicación exacta y las credenciales no están confirmadas en fuentes públicas: verifica el nombre completo y el distrito antes de reservar.', address: 'En Tokio (dirección exacta no confirmada en fuentes públicas)', nameLocal: '田中レディースクリニック', hours: 'Días laborables 09:00–17:30; sábados por la mañana' },
    { id: 'shimbashi-yume-clinic', name: 'Clínica Yume de Shimbashi', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Cerca de la estación de Shimbashi en Tokio, con origen común con el grupo Kato y conocida por la FIV en ciclo natural y estimulación suave.', address: '2–4F, Bldg Shinbashi, 2-5-1 Shinbashi, Minato-ku, Tokio 105-0004, Japón', nameLocal: '新橋夢クリニック', addressLocal: '〒105-0004 東京都港区新橋2丁目5-1 ビル新橋 2–4F', hours: 'Lun–Vie 07:30–12:00, 14:30–17:30; Sáb, Dom 07:30–12:00', website: 'https://www.yumeclinic.net/' },
    { id: 'natural-art-clinic-nihonbashi', name: 'Clínica Natural ART Nihonbashi', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'En la planta 8 de Tokyo Nihonbashi Tower, centrada en reproducción asistida en ciclo natural, extracción de óvulos con baja estimulación y cultivo embrionario de alta precisión.', address: '8F, Tokyo Nihonbashi Tower, 2-7-1 Nihonbashi, Chuo-ku, Tokio 103-0027, Japón', nameLocal: 'Natural ART Clinic 日本橋', addressLocal: '〒103-0027 東京都中央区日本橋2丁目7-1 東京日本橋タワー 8F', hours: 'Lun–Vie 08:00–12:00, 14:00–17:00; Sáb 08:00–12:00; cerrado domingos y festivos', website: 'https://naturalartclinic.com/' },
    { id: 'akihabara-art-clinic', name: 'Clínica ART de Akihabara', city: 'Tokio', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'Transferencia'], desc: 'Frente a la estación de Akihabara, con fácil acceso; ofrece FIV, ICSI y congelación de embriones dentro de la atención ART.', address: '9F, Chom Chom Akihabara, 1-13 Kandasakumacho, Chiyoda-ku, Tokio 101-0025, Japón', nameLocal: '秋葉原ARTクリニック', addressLocal: '〒101-0025 東京都千代田区神田佐久間町1丁目13 チョムチョム秋葉原 9F', hours: 'Lun–Vie 08:30–12:30, 14:00–18:00; Sáb 08:30–13:00; cerrado domingos', website: 'https://akihabara-art.com/' },
    { id: 'otani-ladies-clinic', name: 'Clínica de Mujeres Otani', city: 'Kobe', country: 'Japón', flag: 'jp', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'PGT'], desc: 'Conocida clínica de reproducción asistida en Sannomiya, Kobe, con amplia trayectoria en FIV y pruebas genéticas preimplantatorias (PGT).', address: '1-3-1 Sannomiya-cho, Chuo-ku, Kobe, Hyogo 650-0021, Japón', nameLocal: '大谷レディスクリニック', addressLocal: '〒650-0021 兵庫県神戸市中央区三宮町1丁目3-1 神戸フコク生命海岸通ビル', hours: 'Lun–Sáb 09:00–12:30, 14:00–17:00; cerrado domingos (según reserva y aviso de la clínica)', website: 'https://www.otani-lc.com/' },
    { id: 'ever-link-fertility-centre', name: 'Centro de Fertilidad Ever Link', city: 'Kuala Lumpur', country: 'Malasia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI'], desc: 'Conocido centro de reproducción asistida de Malasia, con licencia del Ministerio de Salud (MOH) y enfoque en el control de calidad del laboratorio embrionario y la atención individualizada.', address: 'Level 3A, Menara Hap Seng 2, Plaza Hap Seng, No. 1 Jalan P. Ramlee, 50250 Kuala Lumpur, Malasia', hours: 'Lun–Vie 08:30–17:00; Sáb 08:30–13:00; cerrado domingos y festivos', website: 'https://everlinkfertility.com/' },
    { id: 'sunway-fertility-centre', name: 'Centro de Fertilidad Sunway', city: 'Subang Jaya', country: 'Malasia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['FIV'], desc: 'Parte del grupo sanitario Sunway de Malasia, respaldado por un hospital general acreditado por JCI/MSQH y un laboratorio de cultivo embrionario time-lapse.', address: 'Tower C, Level 3, Sunway Medical Centre, No. 5 Jalan Lagoon Selatan, Bandar Sunway, 47500 Subang Jaya, Selangor, Malasia', hours: 'Lun–Vie 08:30–17:00; Sáb 08:30–13:00; cerrado domingos', website: 'https://www.sunwaymedical.com/' },
    { id: 'alpha-ivf-womens-specialists', name: 'Centro Alpha de Fertilidad y Salud Femenina', city: 'Petaling Jaya', country: 'Malasia', flag: 'my', directory: true, rating: '', reviews: '', success: '', services: ['FIV', 'ICSI', 'PGT'], desc: 'Centro especializado en reproducción asistida y salud femenina en Petaling Jaya, Selangor.', address: 'G-01, Ground Floor, Encorp Strand Mall, Jalan PJU 5/22, Kota Damansara, 47810 Petaling Jaya, Selangor, Malasia', hours: 'Lun–Vie 08:30–17:00; Sáb 08:30–13:00; cerrado domingos', website: 'https://alphafertilitycentre.com/' },
    { id: "chachava-clinic", name: "Chachava Clinic", city: "Tiflis", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia","IUI"], desc: "Una de las instituciones de obstetricia y reproducción asistida con más trayectoria de Georgia; la información pública describe estudio de infertilidad, FIV/ICSI, laboratorio embrionario y obstetricia de alto riesgo, con atención a pacientes internacionales.", address: "38 Merab Kostava Street, 0179 Tbilisi, Georgia", hours: "Lun–Vie 09:00–17:30; Sáb 10:00–15:00; Dom cerrado (urgencias y maternidad 24 h)", website: "https://chachava.ge/" },
    { id: "beta-plus-fertility", name: "Beta Plus Fertility", city: "Tiflis", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Clínica privada de reproducción asistida autorizada por el Ministerio de Salud de Georgia; la información pública describe FIV, ICSI, cribado PGT-A y coordinación reproductiva de terceros.", address: "18/20 Zurab Anjaparidze (Sandro Euli) Street, Tbilisi, Georgia", hours: "Lun–Vie 09:30–17:30; Sáb 10:00–14:00; Dom cerrado", website: "https://betaplusfertility.com/" },
    { id: "innova-in-vitro", name: "Innova In Vitro", city: "Tiflis", country: "Georgia", flag: "ge", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia"], desc: "Unidad especializada de reproducción asistida del centro médico Innova; la información pública describe un laboratorio embrionario de sala limpia construido según estándares de la UE e internacionales, tratamiento de infertilidad y crioconservación de embriones.", address: "7a Zurab Anjaparidze Street (Sandro Euli 7a), 0186 Tbilisi, Georgia", hours: "Lun–Vie 09:30–17:30; Sáb 10:00–14:00; Dom cerrado", website: "https://innovainvitro.ge/" },
    { id: "icrm-bishkek", name: "ICRM (Centro Internacional de Medicina Reproductiva), Biskek", city: "Biskek", country: "Kirguistán", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia"], desc: "Centro médico internacional centrado en reproducción asistida; la información pública describe FIV, ICSI y cultivo embrionario, atendiendo a familias transfronterizas. La dirección exacta no se confirmó en fuentes públicas.", address: "Biskek, Kirguistán (dirección exacta no confirmada en fuentes públicas)", hours: "Lun–Vie 08:30–17:00; Sáb 09:00–14:00; Dom cerrado" },
    { id: "tang-reproductive-center", name: "Tang Reproductive Center", city: "Biskek", country: "Kirguistán", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI"], desc: "Institución médica reproductiva que atiende a pacientes internacionales con tratamiento de reproducción asistida y gestión del ciclo. La dirección y los datos de contacto no se confirmaron en fuentes públicas; consulta la información pública de la institución.", address: "Biskek, Kirguistán (dirección detallada no confirmada en fuentes públicas)", hours: "Lun–Sáb 09:00–17:00; Dom cerrado" },
    { id: "tulip-fertility-clinic", name: "Tulip Fertility Clinic", city: "Biskek", country: "Kirguistán", flag: "kg", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia"], desc: "Clínica de reproducción asistida en Biskek; la información pública describe FIV, ICSI, congelación de embriones y consultoría médica transfronteriza. Los datos de contacto no se confirmaron en fuentes públicas.", address: "Biskek, Kirguistán (dirección detallada no confirmada en fuentes públicas)", hours: "Lun–Vie 09:00–17:30; Sáb 09:00–14:00; Dom cerrado" },
    { id: "ngc-clinic", name: "NGC (Next Generation Clinic), San Petersburgo / Moscú", city: "San Petersburgo", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Una de las cadenas privadas de reproducción asistida de Rusia; la información pública describe laboratorios propios de embriones y genética PGT, con experiencia en pacientes internacionales. La dirección de Moscú sigue la información pública de la institución.", address: "21 Petrovsky Ave, San Petersburgo, Rusia", hours: "Lun–Dom 09:00–20:00", website: "https://ngc.clinic/" },
    { id: "delta-fertility-russia", name: "Delta Fertility (Rusia)", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia"], desc: "Institución de reproducción asistida autorizada por el Ministerio Federal de Salud de Rusia; la información pública describe FIV, ICSI y crioconservación de gametos. La dirección exacta no se confirmó en fuentes públicas.", address: "Moscú / San Petersburgo, Rusia (dirección detallada no confirmada en fuentes públicas)", hours: "Lun–Sáb 09:00–18:00" },
    { id: "emc-moscow", name: "EMC (European Medical Center), Moscú", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Grupo médico privado internacional multiespecialidad en Moscú; la información pública describe acreditación JCI, guías clínicas de Europa occidental y un centro de medicina reproductiva bien equipado.", address: "35 Shchepkina Street, Moscú 129090, Rusia", hours: "Lun–Dom 08:00–21:00 (urgencias generales 24 h)", website: "https://www.emcmos.ru/" },
    { id: "mother-and-child", name: "Mother and Child (Мать и Дитя), Grupo Médico", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Un gran grupo médico ruso de obstetricia y reproducción asistida; la información pública describe hospitales y centros reproductivos en toda Rusia, con FIV, PGT, obstetricia de alto riesgo y continuidad pediátrica.", address: "Sevastopolsky Ave 24, bldg 1, Moscú 117209, Rusia", hours: "Lun–Dom 08:00–20:00", website: "https://mamadeti.ru/" },
    { id: "k31-medical-center", name: "K+31 Medical Center", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Institución médica multiespecialidad en Moscú; la información pública describe un centro de medicina reproductiva y ginecología con laboratorios y equipos clínicos.", address: "42 Lobachevskogo Street, bldg 4, Moscú 119415, Rusia", hours: "Lun–Dom 08:00–21:00", website: "https://www.k31.ru/" },
    { id: "fomin-clinic", name: "Fomin Clinic (Клиника Фомина)", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Cadena rusa de medicina reproductiva digital y basada en evidencia; la información pública describe evaluación embrionaria asistida y procesos clínicos transparentes. Múltiples sedes; consulta la información pública de la institución.", address: "11A Michurinsky Ave, Moscú, Rusia (múltiples sedes; consulta la información pública)", hours: "Lun–Dom 08:00–21:00", website: "https://fomin-clinic.ru/" },
    { id: "nova-clinic", name: "Nova Clinic (Нова Клиник)", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","Transferencia"], desc: "Clínica de reproducción asistida en Moscú; la información pública describe atención integral de infertilidad, FIV/ICSI, servicios relacionados con ovocitos/espermatozoides donados y congelación de embriones.", address: "3 Usacheva Street, bldg 2, Moscú 119048, Rusia", hours: "Lun–Dom 09:00–20:00", website: "https://nova-clinic.ru/" },
    { id: "gms-clinic", name: "GMS Clinic, Centro Reproductivo (Global Medical System)", city: "Moscú", country: "Rusia", flag: "ru", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Institución médica privada de alta gama que atiende a diplomáticos y clientes internacionales; la información pública describe un laboratorio embrionario y atención a pacientes internacionales.", address: "2-ya Yamskaya Street, 9, Moscú 127018, Rusia", hours: "Lun–Dom 09:00–21:00", website: "https://www.gmsclinic.ru/" },
    { id: "shady-grove-fertility", name: "Shady Grove Fertility (SGF)", city: "Rockville", country: "Estados Unidos", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT","IUI"], desc: "Uno de los grupos médicos de reproducción asistida más grandes de Estados Unidos; la información pública describe certificación SART y programas de reembolso de riesgo compartido. Múltiples sedes; esta es la de Rockville, Maryland.", address: "9600 Blackwell Road, Suite 500, Rockville, MD 20850, USA", hours: "Lun–Vie 07:00–16:30; Sáb–Dom 07:00–11:30", website: "https://www.shadygrovefertility.com/" },
    { id: "stanford-fertility", name: "Stanford Fertility and Reproductive Health", city: "Sunnyvale", country: "Estados Unidos", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "Centro reproductivo académico vinculado a la Escuela de Medicina de Stanford; la información pública describe pertenencia a SART y experiencia en infertilidad compleja y endocrinología reproductiva.", address: "1195 West Fremont Avenue, Sunnyvale, CA 94087, USA", hours: "Lun–Vie 07:30–17:00; fines de semana seguimiento con cita", website: "https://stanfordhealthcare.org/" },
    { id: "ucsf-reproductive-health", name: "UCSF Center for Reproductive Health", city: "San Francisco", country: "Estados Unidos", flag: "us", directory: true, rating: "", reviews: "", success: "", services: ["FIV","ICSI","PGT"], desc: "El centro de salud reproductiva de la Universidad de California en San Francisco; la información pública describe atención de infertilidad y servicios de reproducción asistida.", address: "499 Illinois Street, 6th Floor, San Francisco, CA 94158, USA", hours: "Lun–Vie 07:30–16:30; fines de semana seguimiento con cita", website: "https://crh.ucsf.edu/" },
  ]
};

/* 诊所导航「国家 / 地区」完整列表：首页目的地 + 政策速览收录的国家与地区。
   顺序与首页目的地一致，其后为仅在政策速览中收录的国家 / 地区。
   下拉中会按「已收录机构档案 / 档案整理中」分组显示。 */
const CLINIC_COUNTRIES = {
  zh: ['美国', '泰国', '日本', '马来西亚', '俄罗斯', '格鲁吉亚', '吉尔吉斯斯坦', '哥伦比亚', '墨西哥', '中国台湾', '中国香港', '中国大陆',
    '加纳', '亚美尼亚', '哈萨克斯坦', '乌克兰', '塞浦路斯（南部）', '塞浦路斯（北部）', '希腊',
    '阿根廷', '阿尔巴尼亚', '肯尼亚', '南非', '加拿大', '丹麦', '新西兰', '爱尔兰'],
  en: ['United States', 'Thailand', 'Japan', 'Malaysia', 'Russia', 'Georgia', 'Kyrgyzstan', 'Colombia', 'Mexico', 'Taiwan, China', 'Hong Kong, China', 'Mainland China',
    'Ghana', 'Armenia', 'Kazakhstan', 'Ukraine', 'Cyprus (South)', 'Cyprus (North)', 'Greece',
    'Argentina', 'Albania', 'Kenya', 'South Africa', 'Canada', 'Denmark', 'New Zealand', 'Ireland'],
  es: ['Estados Unidos', 'Tailandia', 'Japón', 'Malasia', 'Rusia', 'Georgia', 'Kirguistán', 'Colombia', 'México', 'Taiwán, China', 'Hong Kong, China', 'China continental',
    'Ghana', 'Armenia', 'Kazajistán', 'Ucrania', 'Chipre (sur)', 'Chipre (norte)', 'Grecia',
    'Argentina', 'Albania', 'Kenia', 'Sudáfrica', 'Canadá', 'Dinamarca', 'Nueva Zelanda', 'Irlanda']
};
