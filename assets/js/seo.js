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
  const LANG_PREFIX = (lang) => (lang === 'en' || lang === 'es') ? '/' + lang : '';
  const abs = (lang, path) => ORIGIN + LANG_PREFIX(lang) + (path === '/' ? '/' : path);
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const jsonLd = (data) => '<script type="application/ld+json" id="ivfnav-jsonld">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';

  const TITLES = {
    zh: {
      '/': 'ivfnav | 海外辅助生殖诊所导航与免费咨询',
      '/clinics': '辅助生殖机构资质档案索引：美国/日本/马来西亚/泰国 | ivfnav',
      '/services': '辅助生殖治疗方案详解：IVF、冻卵、PGT、第三方辅助生殖 | ivfnav',
      '/about': '关于我们 | ivfnav 辅助生殖信息导航',
      '/stories': '用户故事：他们的好孕旅程 | ivfnav',
      '/faq': '常见问题：海外试管婴儿咨询、费用与流程 | ivfnav',
      '/contact': '免费咨询：联系海外辅助生殖顾问 | ivfnav',
      '/privacy': '隐私政策 | ivfnav'
    },
    en: {
      '/': 'ivfnav | IVF Clinic Directory & Free Consultation',
      '/clinics': 'Assisted Reproduction Institution Credential Profiles: USA, Japan, Malaysia | ivfnav',
      '/services': 'Fertility Treatment Guide: IVF, Egg Freezing, PGT, Third-Party Reproduction | ivfnav',
      '/about': 'About Us | ivfnav Fertility Navigation',
      '/stories': 'User Stories: Fertility Journeys | ivfnav',
      '/faq': 'FAQ: IVF Abroad Consultation, Costs & Process | ivfnav',
      '/contact': 'Free Consultation: Contact a Fertility Advisor | ivfnav',
      '/privacy': 'Privacy Policy | ivfnav'
    },
    es: {
      '/': 'ivfnav | Directorio de clínicas de FIV y consulta gratuita',
      '/clinics': 'Perfiles de credenciales de instituciones de reproducción asistida: EE. UU., Japón, Malasia | ivfnav',
      '/services': 'Guía de tratamientos de fertilidad: FIV, crioconservación, PGT, reproducción de terceros | ivfnav',
      '/about': 'Sobre nosotros | ivfnav Orientación reproductiva',
      '/stories': 'Historias de usuarios: sus caminos hacia la maternidad | ivfnav',
      '/faq': 'Preguntas frecuentes: consulta de FIV en el extranjero, costes y proceso | ivfnav',
      '/contact': 'Consulta gratuita: contacta con un asesor de fertilidad | ivfnav',
      '/privacy': 'Política de privacidad | ivfnav'
    }
  };

  const DESCRIPTIONS = {
    zh: {
      '/': 'ivfnav 提供海外辅助生殖诊所导航、治疗方案对比与免费中文顾问咨询，覆盖美国、泰国、日本、马来西亚等热门目的地。',
      '/clinics': '可核验的辅助生殖机构资质档案索引。按国家与治疗项目检索，查看机构注册状态、准入规则、实验室认证与成功率数据口径，所有字段标注来源与核验日期。',
      '/services': '了解试管婴儿 IVF、冻卵冻胚、胚胎植入前遗传学检测 PGT、第三方辅助生殖的适用情况、流程、时间与费用。',
      '/about': 'ivfnav 整理经过核验的海外生殖机构信息与中国顾问服务，帮助家庭在辅助生殖选择中有据可依。',
      '/stories': '听听其他家庭的真实声音：从方案对比到海外就诊陪伴，看顾问如何陪伴每一个好孕旅程。',
      '/faq': '关于海外试管婴儿的常见问题：咨询是否免费、覆盖哪些国家、治疗费用、成功率与隐私保护。',
      '/contact': '填写需求，资深辅助生殖顾问将在 24 小时内通过 WhatsApp、微信、LINE、Telegram 或邮箱提供免费初步方案评估。',
      '/privacy': 'ivfnav 隐私政策说明我们如何收集、使用与保护您的个人信息。'
    },
    en: {
      '/': 'ivfnav connects you with verified fertility clinics worldwide, clear treatment comparisons, and free one-on-one Chinese-language consultations.',
      '/clinics': 'A verifiable index of assisted-reproduction institution credential profiles. Search by country and treatment to review registration status, eligibility rules, lab accreditation and success-rate definitions — every field with a source and verification date.',
      '/services': 'A clear guide to IVF, egg and embryo freezing, preimplantation genetic testing (PGT) and third-party reproduction — eligibility, process, timeline and cost.',
      '/about': 'ivfnav organizes verified clinic information and Chinese-language advisory support so families can make informed fertility decisions.',
      '/stories': 'Real voices from other families: from comparing options to treatment support abroad, see how consultants accompany every fertility journey.',
      '/faq': 'Common questions about IVF abroad: free consultation, covered countries, treatment costs, success rates and privacy.',
      '/contact': 'Share your needs and a senior fertility advisor will contact you within 24 hours via WhatsApp, WeChat, LINE, Telegram or email for a free assessment.',
      '/privacy': 'How ivfnav collects, uses and protects your personal information.'
    },
    es: {
      '/': 'ivfnav te conecta con clínicas de fertilidad verificadas en todo el mundo, comparaciones claras de tratamientos y consultas gratuitas uno a uno en español.',
      '/clinics': 'Un índice verificable de perfiles de credenciales de instituciones de reproducción asistida. Busca por país y tratamiento para revisar estatus de registro, normas de elegibilidad, acreditación de laboratorio y definiciones de tasas de éxito, cada campo con su fuente y fecha de verificación.',
      '/services': 'Una guía clara de FIV, crioconservación de óvulos y embriones, pruebas genéticas preimplantacionales (PGT) y reproducción de terceros: elegibilidad, proceso, duración y coste.',
      '/about': 'ivfnav organiza información verificada de clínicas y asesoramiento en español para que las familias tomen decisiones reproductivas informadas.',
      '/stories': 'Voces reales de otras familias: desde comparar opciones hasta el acompañamiento en el extranjero, descubre cómo los asesores acompañan cada camino.',
      '/faq': 'Preguntas frecuentes sobre la FIV en el extranjero: consulta gratuita, países cubiertos, costes, tasas de éxito y privacidad.',
      '/contact': 'Comparte tus necesidades y un asesor senior de fertilidad te contactará en 24 horas por WhatsApp, WeChat, LINE, Telegram o correo para una evaluación gratuita.',
      '/privacy': 'Cómo ivfnav recopila, usa y protege tu información personal.'
    }
  };

  /* Institute profiles carry dynamic titles/descriptions from their data. */
  function findInstitute(lang, path) {
    const m = String(path).match(/^\/institutes\/([a-z0-9-]+)$/);
    if (!m || typeof INSTITUTES === 'undefined') return null;
    const p = INSTITUTES.find(x => x.id === m[1]);
    return p ? { profile: p, data: p[lang] || p.zh } : null;
  }

  const PROFILE_LABEL = { zh: '机构资质档案', en: 'Credential profile', es: 'Perfil de credenciales' };
  const LANG_TAG = { zh: 'zh-CN', en: 'en', es: 'es' };
  const OG_LOCALE = { zh: 'zh_CN', en: 'en_US', es: 'es_ES' };
  const title = (lang, path) => {
    const inst = findInstitute(lang, path);
    if (inst) return inst.data.nameZh + ' — ' + (PROFILE_LABEL[lang] || PROFILE_LABEL.en) + ' | ivfnav';
    return (TITLES[lang] || TITLES.zh)[path] || (TITLES[lang] || TITLES.zh)['/'];
  };
  const description = (lang, path) => {
    const inst = findInstitute(lang, path);
    if (inst) return (inst.data.tldr || '').slice(0, 160);
    return (DESCRIPTIONS[lang] || DESCRIPTIONS.zh)[path] || (DESCRIPTIONS[lang] || DESCRIPTIONS.zh)['/'];
  };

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
      'logo': { '@type': 'ImageObject', 'url': ORIGIN + '/assets/img/logo.png', 'width': 666, 'height': 203 },
      'contactPoint': [{ '@type': 'ContactPoint', 'contactType': 'customer support', 'email': 'hello@ivfnav.com', 'availableLanguage': ['Chinese', 'English', 'Spanish'] }]
    };
    const webSite = {
      '@type': 'WebSite', '@id': ORIGIN + '/#website', 'url': ORIGIN + '/',
      'name': TITLES[lang]['/'], 'publisher': { '@id': orgId },
      'inLanguage': LANG_TAG[lang] || 'zh-CN'
    };
    const pageTypes = { '/about': 'AboutPage', '/contact': 'ContactPage' };
    const page = {
      '@type': pageTypes[path] || 'WebPage', '@id': cUrl + '#webpage',
      'url': cUrl, 'name': title(lang, path), 'description': description(lang, path),
      'isPartOf': { '@id': ORIGIN + '/#website' },
      'inLanguage': LANG_TAG[lang] || 'zh-CN',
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
    if (path === '/stories' && c.stories) {
      graph.push({
        '@type': 'ItemList', '@id': cUrl + '#stories', 'name': c.stories.title,
        'numberOfItems': c.stories.items.length,
        'itemListElement': c.stories.items.map((s, i) => ({
          '@type': 'ListItem', 'position': i + 1,
          'item': { '@type': 'CreativeWork', 'name': s.title, 'description': s.quote }
        }))
      });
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
            'address': { '@type': 'PostalAddress', 'addressLocality': x.city, 'addressCountry': x.country }
          }
        }))
      });
    }

    /* ---- Institution credential profiles ---- */
    const inst = findInstitute(lang, path);
    if (inst) {
      const d = inst.data;
      // WebPage carries lastReviewed + reviewedBy (only fields actually visible on the page).
      page.additionalType = 'MedicalWebPage';
      page.lastReviewed = d.verifiedDate;
      page.dateModified = d.verifiedDate;
      if (d.reviewer && !/待|to be assigned|sample/i.test(d.reviewer)) {
        page.reviewedBy = { '@type': 'Person', 'name': d.reviewer };
      }
      page.about = { '@id': cUrl + '#institution' };
      const org = {
        '@type': 'MedicalOrganization', '@id': cUrl + '#institution',
        'name': d.nameOriginal, 'alternateName': d.nameZh,
        'url': cUrl,
        'address': { '@type': 'PostalAddress', 'addressLocality': d.city, 'addressCountry': d.country },
        'medicalSpecialty': 'Reproductive Medicine',
        'additionalProperty': d.facts.map(f => ({
          '@type': 'PropertyValue', 'name': f.label, 'value': f.value, 'description': f.source
        }))
      };
      graph.push(org);
      // Physicians only when a real registration number is present; sample placeholders are omitted.
      const realPhysicians = d.physicians.filter(p => p.reg && !/未|待|to add|not confirmed/i.test(p.reg) && p.name && !/待|to add|sample/i.test(p.name));
      if (realPhysicians.length) {
        graph.push({
          '@type': 'ItemList', '@id': cUrl + '#physicians', 'name': (typeof INSTITUTE_UI !== 'undefined' ? INSTITUTE_UI[lang].s6 : 'Physicians'),
          'itemListElement': realPhysicians.map((p, i) => ({
            '@type': 'ListItem', 'position': i + 1,
            'item': { '@type': 'Physician', 'name': p.name, 'identifier': p.reg, 'url': p.regLink || undefined, 'worksFor': { '@id': cUrl + '#institution' } }
          }))
        });
      }
      // FAQPage from visible Q&A blocks.
      if (d.faq && d.faq.length) {
        graph.push({ '@type': 'FAQPage', '@id': cUrl + '#faq', 'mainEntity': faqEntities(d.faq) });
      }
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  function buildSeo(lang, path) {
    path = path || '/';
    const canonical = abs(lang, path);
    const ttl = title(lang, path), desc = description(lang, path);
    const head =
      '<link rel="canonical" href="' + canonical + '">' + '\n' +
      '<link rel="alternate" hreflang="zh-CN" href="' + abs('zh', path) + '">' + '\n' +
      '<link rel="alternate" hreflang="en" href="' + abs('en', path) + '">' + '\n' +
      '<link rel="alternate" hreflang="es" href="' + abs('es', path) + '">' + '\n' +
      '<link rel="alternate" hreflang="x-default" href="' + abs('zh', path) + '">' + '\n' +
      '<meta property="og:type" content="website">' + '\n' +
      '<meta property="og:site_name" content="ivfnav">' + '\n' +
      '<meta property="og:locale" content="' + (OG_LOCALE[lang] || 'zh_CN') + '">' + '\n' +
      '<meta property="og:url" content="' + canonical + '">' + '\n' +
      '<meta property="og:title" content="' + esc(ttl) + '">' + '\n' +
      '<meta property="og:description" content="' + esc(desc) + '">' + '\n' +
      '<meta name="twitter:card" content="summary_large_image">' + '\n' +
      jsonLd(buildJsonLd(lang, path));
    return { title: ttl, description: desc, canonical: canonical, head: head, json: buildJsonLd(lang, path) };
  }

  root.buildSeo = buildSeo;
  root.SEO_ORIGIN = ORIGIN;
  root.SEO_PATHS = ['/', '/clinics', '/services', '/about', '/stories', '/faq', '/contact', '/privacy',
    '/institutes/tokyo-reproductive-center', '/institutes/kuala-lumpur-fertility-center'];
})(typeof window !== 'undefined' ? window : globalThis);
