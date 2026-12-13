/* ============================================================
   ivfnav — SEO / GEO metadata
   Single source of truth for canonical, hreflang, Open Graph and
   JSON-LD structured data. Works in the browser and in Node (loaded
   via vm by prerender.js). Depends on global CONTENT / CLINICS.
   ============================================================ */
(function (root) {
  'use strict';

  const ORIGIN = 'https://ivfnav.com';
  const t = (lang) => (typeof CONTENT !== 'undefined' && CONTENT[lang]) ? CONTENT[lang] : (typeof CONTENT !== 'undefined' ? CONTENT.zh : {});
  const abs = (lang, path) => ORIGIN + (lang === 'en' ? '/en' + (path === '/' ? '/' : path) : path);
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const jsonLd = (data) => '<script type="application/ld+json" id="ivfnav-jsonld">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';

  const TITLES = {
    zh: {
      '/': 'ivfnav | 海外辅助生殖诊所导航与免费咨询',
      '/clinics': '海外试管婴儿诊所导航：美国/泰国/日本/马来西亚对比 | ivfnav',
      '/services': '辅助生殖治疗方案详解：IVF、冻卵、PGT、第三方辅助生殖 | ivfnav',
      '/about': '关于我们 | ivfnav 辅助生殖信息导航',
      '/faq': '常见问题：海外试管婴儿咨询、费用与流程 | ivfnav',
      '/contact': '免费咨询：联系海外辅助生殖顾问 | ivfnav',
      '/privacy': '隐私政策 | ivfnav'
    },
    en: {
      '/': 'ivfnav | IVF Clinic Directory & Free Consultation',
      '/clinics': 'IVF Clinic Directory: USA, Thailand, Japan, Malaysia Compared | ivfnav',
      '/services': 'Fertility Treatment Guide: IVF, Egg Freezing, PGT, Third-Party Reproduction | ivfnav',
      '/about': 'About Us | ivfnav Fertility Navigation',
      '/faq': 'FAQ: IVF Abroad Consultation, Costs & Process | ivfnav',
      '/contact': 'Free Consultation: Contact a Fertility Advisor | ivfnav',
      '/privacy': 'Privacy Policy | ivfnav'
    }
  };

  const DESCRIPTIONS = {
    zh: {
      '/': 'ivfnav 提供海外辅助生殖诊所导航、治疗方案对比与免费中文顾问咨询，覆盖美国、泰国、日本、马来西亚等热门目的地。',
      '/clinics': '按国家与治疗项目筛选海外生殖诊所，查看地点、评分、临床妊娠率与患者评价，找到适合您的治疗起点。',
      '/services': '了解试管婴儿 IVF、冻卵冻胚、胚胎植入前遗传学检测 PGT、第三方辅助生殖的适用情况、流程、时间与费用。',
      '/about': 'ivfnav 整理经过核验的海外生殖机构信息与中国顾问服务，帮助家庭在辅助生殖选择中有据可依。',
      '/faq': '关于海外试管婴儿的常见问题：咨询是否免费、覆盖哪些国家、治疗费用、成功率与隐私保护。',
      '/contact': '填写需求，资深辅助生殖顾问将在 24 小时内通过 WhatsApp、微信、LINE、Telegram 或邮箱提供免费初步方案评估。',
      '/privacy': 'ivfnav 隐私政策说明我们如何收集、使用与保护您的个人信息。'
    },
    en: {
      '/': 'ivfnav connects you with verified fertility clinics worldwide, clear treatment comparisons, and free one-on-one Chinese-language consultations.',
      '/clinics': 'Filter fertility clinics abroad by country and treatment. Compare location, ratings, pregnancy rates and patient reviews to find your starting point.',
      '/services': 'A clear guide to IVF, egg and embryo freezing, preimplantation genetic testing (PGT) and third-party reproduction — eligibility, process, timeline and cost.',
      '/about': 'ivfnav organizes verified clinic information and Chinese-language advisory support so families can make informed fertility decisions.',
      '/faq': 'Common questions about IVF abroad: free consultation, covered countries, treatment costs, success rates and privacy.',
      '/contact': 'Share your needs and a senior fertility advisor will contact you within 24 hours via WhatsApp, WeChat, LINE, Telegram or email for a free assessment.',
      '/privacy': 'How ivfnav collects, uses and protects your personal information.'
    }
  };

  const title = (lang, path) => (TITLES[lang] || TITLES.zh)[path] || TITLES[lang].default || TITLES[lang]['/'];
  const description = (lang, path) => (DESCRIPTIONS[lang] || DESCRIPTIONS.zh)[path] || DESCRIPTIONS[lang]['/'];

  const faqEntities = (items) => (items || []).map(x => ({
    '@type': 'Question',
    name: x.q,
    acceptedAnswer: { '@type': 'Answer', text: x.a }
  }));

  function buildJsonLd(lang, path) {
    const c = t(lang), cUrl = abs(lang, path);
    const orgId = ORIGIN + '/#organization';
    const org = {
      '@type': 'Organization', '@id': orgId,
      'name': 'ivfnav', 'url': ORIGIN + '/',
      'description': c.footer ? c.footer.tagline : '',
      'email': 'hello@ivfnav.com',
      'logo': { '@type': 'ImageObject', 'url': ORIGIN + '/assets/img/favicon.svg' },
      'contactPoint': [{ '@type': 'ContactPoint', 'contactType': 'customer support', 'email': 'hello@ivfnav.com', 'availableLanguage': ['Chinese', 'English'] }]
    };
    const webSite = {
      '@type': 'WebSite', '@id': ORIGIN + '/#website', 'url': ORIGIN + '/',
      'name': TITLES[lang]['/'], 'publisher': { '@id': orgId },
      'inLanguage': lang === 'en' ? 'en' : 'zh-CN'
    };
    const pageTypes = { '/about': 'AboutPage', '/contact': 'ContactPage' };
    const page = {
      '@type': pageTypes[path] || 'WebPage', '@id': cUrl + '#webpage',
      'url': cUrl, 'name': title(lang, path), 'description': description(lang, path),
      'isPartOf': { '@id': ORIGIN + '/#website' },
      'inLanguage': lang === 'en' ? 'en' : 'zh-CN',
      'dateModified': '2026-12-13'
    };
    const graph = [org, webSite, page];

    if ((path === '/' || path === '/faq') && c.faqPreview && c.faqPage) {
      const items = path === '/faq' ? c.faqPage.groups.reduce((a, g) => a.concat(g.items), []) : c.faqPreview.items;
      graph.push({ '@type': 'FAQPage', '@id': cUrl + '#faq', 'mainEntity': faqEntities(items) });
    }
    if (path === '/services' && c.servicesPage) {
      graph.push({
        '@type': 'ItemList', '@id': cUrl + '#services', 'name': c.servicesPage.title,
        'numberOfItems': c.servicesPage.items.length,
        'itemListElement': c.servicesPage.items.map((s, i) => ({ '@type': 'ListItem', 'position': i + 1, 'item': { '@type': 'Service', 'name': s.title, 'description': s.desc } }))
      });
      graph.push({ '@type': 'FAQPage', '@id': cUrl + '#faq', 'mainEntity': faqEntities(c.servicesPage.faq) });
    }
    if (path === '/clinics' && typeof CLINICS !== 'undefined' && CLINICS[lang]) {
      const list = CLINICS[lang];
      graph.push({
        '@type': 'ItemList', '@id': cUrl + '#clinics', 'name': c.clinics.title,
        'numberOfItems': list.length,
        'itemListElement': list.map((x, i) => ({
          '@type': 'ListItem', 'position': i + 1,
          'item': {
            '@type': 'MedicalOrganization', 'name': x.name,
            'address': { '@type': 'PostalAddress', 'addressLocality': x.city, 'addressCountry': x.country },
            'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': x.rating, 'reviewCount': x.reviews }
          }
        }))
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  function buildSeo(lang, path) {
    path = path || '/';
    const canonical = abs(lang, path);
    const ttl = title(lang, path), desc = description(lang, path);
    const zhUrl = abs('zh', path), enUrl = abs('en', path);
    const head =
      '<link rel="canonical" href="' + canonical + '">' + '\n' +
      '<link rel="alternate" hreflang="zh-CN" href="' + zhUrl + '">' + '\n' +
      '<link rel="alternate" hreflang="en" href="' + enUrl + '">' + '\n' +
      '<link rel="alternate" hreflang="x-default" href="' + zhUrl + '">' + '\n' +
      '<meta property="og:type" content="website">' + '\n' +
      '<meta property="og:site_name" content="ivfnav">' + '\n' +
      '<meta property="og:locale" content="' + (lang === 'en' ? 'en_US' : 'zh_CN') + '">' + '\n' +
      '<meta property="og:url" content="' + canonical + '">' + '\n' +
      '<meta property="og:title" content="' + esc(ttl) + '">' + '\n' +
      '<meta property="og:description" content="' + esc(desc) + '">' + '\n' +
      '<meta name="twitter:card" content="summary_large_image">' + '\n' +
      jsonLd(buildJsonLd(lang, path));
    return { title: ttl, description: desc, canonical: canonical, head: head, json: buildJsonLd(lang, path) };
  }

  root.buildSeo = buildSeo;
  root.SEO_ORIGIN = ORIGIN;
  root.SEO_PATHS = ['/', '/clinics', '/services', '/about', '/faq', '/contact', '/privacy'];
})(typeof window !== 'undefined' ? window : globalThis);
