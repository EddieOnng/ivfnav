/* ============================================================
   IVFNAV — SEO / GEO metadata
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
      '/': 'IVFNAV | 海外辅助生殖诊所导航与免费咨询',
      '/clinics': '辅助生殖机构资质档案索引：美国/日本/马来西亚/泰国 | IVFNAV',
      '/services': '辅助生殖治疗方案详解：IVF、冻卵、PGT、第三方辅助生殖 | IVFNAV',
      '/about': '关于我们 | IVFNAV 辅助生殖信息导航',
      '/knowledge': '科普知识：试管婴儿流程、PGT 基因筛查与海外就医准备 | IVFNAV',
      '/policy': '各国辅助生殖与代孕法律政策速览（2026）| IVFNAV',
      '/faq': '常见问题：海外试管婴儿咨询、费用与流程 | IVFNAV',
      '/contact': '免费咨询：联系海外辅助生殖顾问 | IVFNAV',
      '/privacy': '隐私政策 | IVFNAV'
    },
    en: {
      '/': 'IVFNAV | IVF Clinic Directory & Free Consultation',
      '/clinics': 'Assisted Reproduction Institution Credential Profiles: USA, Japan, Malaysia | IVFNAV',
      '/services': 'Fertility Treatment Guide: IVF, Egg Freezing, PGT, Third-Party Reproduction | IVFNAV',
      '/about': 'About Us | IVFNAV Fertility Navigation',
      '/knowledge': 'Patient Education: IVF Process, PGT Genetic Screening & Care Abroad | IVFNAV',
      '/policy': 'Assisted Reproduction & Surrogacy Law by Country (2026) | IVFNAV',
      '/faq': 'FAQ: IVF Abroad Consultation, Costs & Process | IVFNAV',
      '/contact': 'Free Consultation: Contact a Fertility Advisor | IVFNAV',
      '/privacy': 'Privacy Policy | IVFNAV'
    },
    es: {
      '/': 'IVFNAV | Directorio de clínicas de FIV y consulta gratuita',
      '/clinics': 'Perfiles de credenciales de instituciones de reproducción asistida: EE. UU., Japón, Malasia | IVFNAV',
      '/services': 'Guía de tratamientos de fertilidad: FIV, crioconservación, PGT, reproducción de terceros | IVFNAV',
      '/about': 'Sobre nosotros | IVFNAV Orientación reproductiva',
      '/knowledge': 'Educación para pacientes: proceso de FIV, cribado genético PGT y tratamiento en el extranjero | IVFNAV',
      '/policy': 'Leyes de reproducción asistida y gestación subrogada por país (2026) | IVFNAV',
      '/faq': 'Preguntas frecuentes: consulta de FIV en el extranjero, costes y proceso | IVFNAV',
      '/contact': 'Consulta gratuita: contacta con un asesor de fertilidad | IVFNAV',
      '/privacy': 'Política de privacidad | IVFNAV'
    }
  };

  const DESCRIPTIONS = {
    zh: {
      '/': 'IVFNAV 提供海外辅助生殖诊所导航、治疗方案对比与免费一对一咨询，覆盖美国、泰国、日本、马来西亚等热门目的地。',
      '/clinics': '可核验的辅助生殖机构资质档案索引。按国家与治疗项目检索，查看机构注册状态、准入规则、实验室认证与成功率数据口径，所有字段标注来源与核验日期。',
      '/services': '了解试管婴儿 IVF、冻卵冻胚、胚胎植入前遗传学检测 PGT、第三方辅助生殖的适用情况、流程、时间与费用。',
      '/about': 'IVFNAV 整理经过核验的海外生殖机构信息与中国顾问服务，帮助家庭在辅助生殖选择中有据可依。',
      '/knowledge': '辅助生殖科普知识库：讲清不孕症评估、试管婴儿流程、促排取卵、胚胎培养与分级、PGT-A/PGT-M/PGT-SR 基因筛查、冻卵、成功率数据读法与海外就医准备。仅作科普，不构成医疗建议。',
      '/policy': '按国家整理的辅助生殖与代孕法律政策速览：哪些地区仍可合法开展、哪些正在收紧，帮助您了解跨境咨询的法律边界。',
      '/faq': '关于海外试管婴儿的常见问题：咨询是否免费、覆盖哪些国家、治疗费用、成功率与隐私保护。',
      '/contact': '填写需求，资深辅助生殖顾问将在 24 小时内通过微信、WhatsApp 或邮箱提供免费初步方案评估。',
      '/privacy': 'IVFNAV 隐私政策说明我们如何收集、使用与保护您的个人信息。'
    },
    en: {
      '/': 'IVFNAV connects you with verified fertility clinics worldwide, clear treatment comparisons, and free one-on-one consultations.',
      '/clinics': 'A verifiable index of assisted-reproduction institution credential profiles. Search by country and treatment to review registration status, eligibility rules, lab accreditation and success-rate definitions — every field with a source and verification date.',
      '/services': 'A clear guide to IVF, egg and embryo freezing, preimplantation genetic testing (PGT) and third-party reproduction — eligibility, process, timeline and cost.',
      '/about': 'IVFNAV organizes verified clinic information and dedicated advisory support so families can make informed fertility decisions.',
      '/knowledge': 'A patient education library on assisted reproduction: infertility assessment, the IVF process, stimulation and egg retrieval, embryo culture and grading, PGT-A / PGT-M / PGT-SR, egg freezing, reading success rates and preparing for care abroad. Educational only, not medical advice.',
      '/policy': 'A country-by-country overview of assisted reproduction and surrogacy law: where it remains available and where it is tightening, to help you understand the legal boundaries.',
      '/faq': 'Common questions about IVF abroad: free consultation, covered countries, treatment costs, success rates and privacy.',
      '/contact': 'Share your needs and a senior fertility advisor will contact you within 24 hours via WeChat, WhatsApp or email for a free assessment.',
      '/privacy': 'How IVFNAV collects, uses and protects your personal information.'
    },
    es: {
      '/': 'IVFNAV te conecta con clínicas de fertilidad verificadas en todo el mundo, comparaciones claras de tratamientos y consultas gratuitas uno a uno en español.',
      '/clinics': 'Un índice verificable de perfiles de credenciales de instituciones de reproducción asistida. Busca por país y tratamiento para revisar estatus de registro, normas de elegibilidad, acreditación de laboratorio y definiciones de tasas de éxito, cada campo con su fuente y fecha de verificación.',
      '/services': 'Una guía clara de FIV, crioconservación de óvulos y embriones, pruebas genéticas preimplantacionales (PGT) y reproducción de terceros: elegibilidad, proceso, duración y coste.',
      '/about': 'IVFNAV organiza información verificada de clínicas y asesoramiento en español para que las familias tomen decisiones reproductivas informadas.',
      '/knowledge': 'Biblioteca de educación para pacientes sobre reproducción asistida: valoración de infertilidad, proceso de FIV, estimulación y punción, cultivo y graduación embrionaria, PGT-A / PGT-M / PGT-SR, congelación de óvulos, lectura de tasas de éxito y preparación del viaje. Solo fines educativos, no es consejo médico.',
      '/policy': 'Panorama país por país de las leyes de reproducción asistida y gestación subrogada: dónde sigue disponible y dónde se está restringiendo, para que conozcas los límites legales.',
      '/faq': 'Preguntas frecuentes sobre la FIV en el extranjero: consulta gratuita, países cubiertos, costes, tasas de éxito y privacidad.',
      '/contact': 'Comparte tus necesidades y un asesor senior de fertilidad te contactará en 24 horas por WeChat, WhatsApp o correo para una evaluación gratuita.',
      '/privacy': 'Cómo IVFNAV recopila, usa y protege tu información personal.'
    }
  };

  /* Institute profiles carry dynamic titles/descriptions from their data. */
  function findInstitute(lang, path) {
    const m = String(path).match(/^\/institutes\/([a-z0-9-]+)$/);
    if (!m || typeof INSTITUTES === 'undefined') return null;
    const p = INSTITUTES.find(x => x.id === m[1]);
    return p ? { profile: p, data: p[lang] || p.zh } : null;
  }

  /* Directory entries carry dynamic titles/descriptions from their data. */
  function findClinic(lang, path) {
    const m = String(path).match(/^\/clinics\/([a-z0-9-]+)$/);
    if (!m || typeof CLINICS === 'undefined') return null;
    const list = CLINICS[lang] || CLINICS.zh || [];
    return list.find(x => x.id === m[1]) || null;
  }

  /* Knowledge articles carry their own title/description. */
  function findArticle(lang, path) {
    const m = String(path).match(/^\/knowledge\/([a-z0-9-]+)$/);
    if (!m) return null;
    const c = t(lang);
    const items = (c.knowledge && c.knowledge.items) || [];
    return items.find(x => x.id === m[1]) || null;
  }

  /* Country policy detail pages carry dynamic titles from the country data. */
  function findPolicyCountry(lang, path) {
    const m = String(path).match(/^\/policy\/([a-z0-9-]+)$/);
    if (!m || typeof PolicyView === 'undefined' || !PolicyView.buildModel) return null;
    const c = t(lang);
    if (!c.policy) return null;
    const item = PolicyView.buildModel(c.policy).find(x => x.slug === m[1]);
    return item || null;
  }
  const POLICY_LABEL = { zh: '辅助生殖与代孕法规', en: 'Assisted Reproduction & Surrogacy Law', es: 'Ley de reproducción asistida y gestación subrogada' };

  const PROFILE_LABEL = { zh: '机构资质档案', en: 'Credential profile', es: 'Perfil de credenciales' };
  const LANG_TAG = { zh: 'zh-CN', en: 'en', es: 'es' };
  const OG_LOCALE = { zh: 'zh_CN', en: 'en_US', es: 'es_ES' };
  const title = (lang, path) => {
    const inst = findInstitute(lang, path);
    if (inst) return inst.data.nameZh + ' — ' + (PROFILE_LABEL[lang] || PROFILE_LABEL.en) + ' | IVFNAV';
    const cl = findClinic(lang, path);
    if (cl) return cl.name + ' — ' + cl.city + ' · ' + cl.country + ' | IVFNAV';
    const art = findArticle(lang, path);
    if (art) return art.title + ' | IVFNAV';
    const pc = findPolicyCountry(lang, path);
    if (pc) return pc.name + ' · ' + (POLICY_LABEL[lang] || POLICY_LABEL.en) + '（2026）| IVFNAV';
    return (TITLES[lang] || TITLES.zh)[path] || (TITLES[lang] || TITLES.zh)['/'];
  };
  const description = (lang, path) => {
    const inst = findInstitute(lang, path);
    if (inst) return (inst.data.tldr || '').slice(0, 160);
    const cl = findClinic(lang, path);
    if (cl) return (cl.desc || '').slice(0, 160);
    const art = findArticle(lang, path);
    if (art) return art.summary || '';
    const pc = findPolicyCountry(lang, path);
    if (pc) return (pc.summary || '').slice(0, 160);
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
      'name': 'IVFNAV', 'url': ORIGIN + '/',
      'description': c.footer ? c.footer.tagline : '',
      'email': 'contact@ivfnav.com',
      'logo': { '@type': 'ImageObject', 'url': ORIGIN + '/assets/img/logo.png', 'width': 666, 'height': 203 },
      'contactPoint': [{ '@type': 'ContactPoint', 'contactType': 'customer support', 'email': 'contact@ivfnav.com', 'availableLanguage': ['Chinese', 'English', 'Spanish'] }]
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
    if (path === '/knowledge' && c.knowledge) {
      const kbCats = {};
      c.knowledge.categories.forEach(x => { kbCats[x.key] = x.name; });
      graph.push({
        '@type': 'ItemList', '@id': cUrl + '#knowledge', 'name': c.knowledge.title,
        'numberOfItems': c.knowledge.items.length,
        'itemListElement': c.knowledge.items.map((k, i) => ({
          '@type': 'ListItem', 'position': i + 1,
          'item': {
            '@type': 'Article',
            'headline': k.title,
            'description': k.summary,
            'articleSection': kbCats[k.cat] || '',
            'url': k.id ? abs(lang, '/knowledge/' + k.id) : undefined,
            'inLanguage': LANG_TAG[lang] || 'zh-CN'
          }
        }))
      });
    }
    if (path === '/policy' && c.policy) {
      const allCountries = c.policy.groups.reduce((a, g) => a.concat(g.countries), []);
      graph.push({
        '@type': 'ItemList', '@id': cUrl + '#policy', 'name': c.policy.title,
        'numberOfItems': allCountries.length,
        'itemListElement': allCountries.map((x, i) => ({
          '@type': 'ListItem', 'position': i + 1,
          'item': { '@type': 'Place', 'name': x.name, 'description': x.summary }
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
            'url': x.id ? abs(lang, '/clinics/' + x.id) : undefined,
            'address': { '@type': 'PostalAddress', 'addressLocality': x.city, 'addressCountry': x.country }
          }
        }))
      });
    }

    /* ---- Country policy detail pages ---- */
    const pc = findPolicyCountry(lang, path);
    if (pc) {
      page.additionalType = 'Article';
      page.about = { '@id': cUrl + '#country-law' };
      page.dateModified = '2026-12-18';
      graph.push({
        '@type': 'Article', '@id': cUrl + '#country-law',
        'headline': pc.name + ' · ' + (POLICY_LABEL[lang] || POLICY_LABEL.en),
        'description': pc.summary,
        'inLanguage': LANG_TAG[lang] || 'zh-CN',
        'mainEntityOfPage': { '@id': cUrl + '#webpage' },
        'isPartOf': { '@id': ORIGIN + '/#website' },
        'publisher': { '@id': orgId }
      });
      const policyUrl = abs(lang, '/policy');
      graph.push({
        '@type': 'BreadcrumbList', '@id': cUrl + '#breadcrumb',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': t(lang).policy ? t(lang).policy.title : 'Policy', 'item': policyUrl },
          { '@type': 'ListItem', 'position': 2, 'name': pc.name, 'item': cUrl }
        ]
      });
    }

    /* ---- Knowledge article pages ---- */
    const art = findArticle(lang, path);
    if (art) {
      page.additionalType = 'Article';
      page.about = { '@id': cUrl + '#article' };
      graph.push({
        '@type': 'Article', '@id': cUrl + '#article',
        'headline': art.title,
        'description': art.summary,
        'articleSection': ((c.knowledge && c.knowledge.categories || []).find(x => x.key === art.cat) || {}).name || '',
        'inLanguage': LANG_TAG[lang] || 'zh-CN',
        'mainEntityOfPage': { '@id': cUrl + '#webpage' },
        'isPartOf': { '@id': ORIGIN + '/#website' },
        'publisher': { '@id': orgId }
      });
    }

    /* ---- Directory entry detail pages ---- */
    const cl = findClinic(lang, path);
    if (cl) {
      page.additionalType = 'MedicalWebPage';
      page.about = { '@id': cUrl + '#clinic' };
      graph.push({
        '@type': 'MedicalClinic', '@id': cUrl + '#clinic',
        'name': cl.name,
        'alternateName': cl.nameLocal || undefined,
        'description': cl.desc || undefined,
        'url': cUrl,
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': cl.address || undefined,
          'addressLocality': cl.city,
          'addressCountry': cl.country
        },
        'medicalSpecialty': 'Reproductive Medicine',
        'availableService': (cl.services || []).map(sv => ({ '@type': 'MedicalProcedure', 'name': sv }))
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
      '<meta property="og:site_name" content="IVFNAV">' + '\n' +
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
  root.SEO_PATHS = ['/', '/clinics', '/services', '/about', '/knowledge', '/policy', '/faq', '/contact', '/privacy',
    '/institutes/tokyo-reproductive-center', '/institutes/kuala-lumpur-fertility-center',
    '/institutes/sugiyama-clinic-shinjuku', '/institutes/roppongi-ladies-clinic'];
})(typeof window !== 'undefined' ? window : globalThis);
