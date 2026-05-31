import React, { useState } from 'react';

const certsData = {
  en: {
    pageHero: { title: 'Certifications & Compliance', sub: 'Global standards, verified quality. Our certifications ensure your products meet every regulatory requirement.' },
    sections: [
      {
        title: 'Quality Management',
        items: [
          {
            name: 'ISO 9001:2015',
            icon: 'shield',
            description: 'Our entire production facility is ISO 9001:2015 certified, covering design, manufacturing, inspection, and logistics processes. Annual third-party audit by SGS.',
            standard: 'Quality Management System',
            valid: 'Valid — Renewed Annually',
          },
        ],
      },
      {
        title: 'Product Safety Certifications',
        items: [
          {
            name: 'FDA (U.S. Food & Drug Administration)',
            icon: 'check',
            description: 'All food-contact products meet FDA 21 CFR requirements. Materials tested for lead, cadmium, and overall migration limits to ensure food safety compliance.',
            standard: 'Food Contact Materials',
            valid: 'Per Product Batch',
          },
          {
            name: 'LFGB (EU Food Contact)',
            icon: 'check',
            description: 'German Food and Feed Code compliance. Products tested to EU Regulation (EC) No 1935/2004 for food contact materials. Test reports available for every product line.',
            standard: 'EU Food Contact Regulation',
            valid: 'Per Product Batch',
          },
          {
            name: 'CE Marking (European Conformity)',
            icon: 'check',
            description: 'All kitchen appliances and electronic products carry CE marking. Compliant with applicable EU directives including LVD, EMC, and RoHS.',
            standard: 'EU Safety, Health & Environmental',
            valid: 'Valid — Renewed As Required',
          },
          {
            name: 'FCC (Federal Communications Commission)',
            icon: 'check',
            description: 'Electronic kitchen appliances tested and certified for FCC Part 15 compliance, ensuring electromagnetic compatibility for the U.S. market.',
            standard: 'Electromagnetic Compatibility (USA)',
            valid: 'Per Product Model',
          },
          {
            name: 'UL (Underwriters Laboratories)',
            icon: 'check',
            description: 'Select kitchen appliance models are UL listed, having passed rigorous safety testing for electrical and fire hazards.',
            standard: 'Product Safety (USA/Canada)',
            valid: 'Per Product Model',
          },
        ],
      },
      {
        title: 'Material & Environmental',
        items: [
          {
            name: 'OEKO-TEX Standard 100',
            icon: 'leaf',
            description: 'Our textile products are OEKO-TEX Standard 100 Class I certified — the strictest class, suitable for products for babies and toddlers. Guarantees no harmful substances.',
            standard: 'Textile Safety & Eco-Label',
            valid: 'Valid — Renewed Annually',
          },
          {
            name: 'RoHS (Restriction of Hazardous Substances)',
            icon: 'leaf',
            description: 'All electronic components in our kitchen appliances comply with EU RoHS Directive 2011/65/EU, restricting lead, mercury, cadmium, and other hazardous substances.',
            standard: 'Hazardous Substance Restriction',
            valid: 'Valid — Per EU Directive',
          },
          {
            name: 'FSC (Forest Stewardship Council)',
            icon: 'leaf',
            description: 'Our paper packaging suppliers are FSC-certified. We offer FSC-certified paper and soy-based ink options for sustainable packaging.',
            standard: 'Sustainable Forestry',
            valid: 'Upon Request',
          },
        ],
      },
      {
        title: 'Testing & Inspection',
        items: [
          {
            name: 'SGS Third-Party Testing',
            icon: 'microscope',
            description: 'We partner with SGS, Bureau Veritas, and Intertek for independent product testing. Test reports available for quality, safety, and regulatory compliance.',
            standard: 'Independent Laboratory',
            valid: 'Per Order / Per Batch',
          },
          {
            name: 'AQL Inspection Standards',
            icon: 'microscope',
            description: 'All outgoing shipments undergo AQL sampling inspection: Level II, AQL 2.5 for major defects, AQL 4.0 for minor defects. Reports provided with each shipment.',
            standard: 'ANSI/ASQ Z1.4',
            valid: 'Standard Practice',
          },
        ],
      },
    ],
    reportTitle: 'Need Test Reports?',
    reportDesc: 'We provide comprehensive test reports and certification documents upon request. Third-party testing from SGS, BV, or Intertek available for any product line.',
    reportBtn: 'Request Test Reports',
  },
  zh: {
    pageHero: { title: '资质认证与合规', sub: '国际标准，品质验证。我们的认证确保产品满足全球各项法规要求。' },
    sections: [
      {
        title: '质量管理体系',
        items: [
          {
            name: 'ISO 9001:2015',
            icon: 'shield',
            description: '全厂通过ISO 9001:2015质量管理体系认证，覆盖设计、制造、检验、物流全流程。每年由SGS进行第三方审核。',
            standard: '质量管理体系标准',
            valid: '有效 — 每年复审',
          },
        ],
      },
      {
        title: '产品安全认证',
        items: [
          {
            name: 'FDA（美国食品药品监督管理局）',
            icon: 'check',
            description: '所有食品接触产品符合FDA 21 CFR要求。材料通过铅、镉和总迁移量测试，确保食品安全合规。',
            standard: '食品接触材料',
            valid: '按批次出具',
          },
          {
            name: 'LFGB（欧盟食品接触材料）',
            icon: 'check',
            description: '符合德国食品和饲料法典要求。产品按EU (EC) No 1935/2004法规测试。每条产品线均备有测试报告。',
            standard: '欧盟食品接触法规',
            valid: '按批次出具',
          },
          {
            name: 'CE认证（欧洲合格认证）',
            icon: 'check',
            description: '所有厨房电器和电子产品均带有CE标志。符合LVD、EMC、RoHS等相关欧盟指令。',
            standard: '欧盟安全、健康、环保',
            valid: '有效 — 按规定更新',
          },
          {
            name: 'FCC认证（联邦通信委员会）',
            icon: 'check',
            description: '电子厨房电器通过FCC Part 15测试认证，确保美国市场电磁兼容性合规。',
            standard: '电磁兼容性（美国）',
            valid: '按产品型号',
          },
          {
            name: 'UL认证（美国保险商实验室）',
            icon: 'check',
            description: '部分厨房电器型号通过UL认证，经过电气和火灾安全隐患严格测试。',
            standard: '产品安全（美国/加拿大）',
            valid: '按产品型号',
          },
        ],
      },
      {
        title: '材料与环保认证',
        items: [
          {
            name: 'OEKO-TEX Standard 100',
            icon: 'leaf',
            description: '纺织品通过OEKO-TEX Standard 100 I级认证 — 最严格等级，适用于婴幼儿产品。确保不含有害物质。',
            standard: '纺织品安全与环保标签',
            valid: '有效 — 每年复审',
          },
          {
            name: 'RoHS（有害物质限用指令）',
            icon: 'leaf',
            description: '厨房电器所有电子元件符合欧盟RoHS指令2011/65/EU，限制铅、汞、镉等有害物质使用。',
            standard: '有害物质限制',
            valid: '有效 — 按欧盟指令',
          },
          {
            name: 'FSC（森林管理委员会）',
            icon: 'leaf',
            description: '包装纸张供应商通过FSC认证。可选用FSC认证纸张和大豆油墨，实现可持续包装。',
            standard: '可持续森林管理',
            valid: '按需提供',
          },
        ],
      },
      {
        title: '检测与验货',
        items: [
          {
            name: 'SGS第三方检测',
            icon: 'microscope',
            description: '与SGS、必维国际（BV）、天祥（Intertek）合作，提供独立产品检测。质量、安全、法规合规报告可供查阅。',
            standard: '独立实验室',
            valid: '按订单/按批次',
          },
          {
            name: 'AQL检验标准',
            icon: 'microscope',
            description: '所有出货执行AQL抽样检验：Level II，主要缺陷AQL 2.5，次要缺陷AQL 4.0。每批出货附检验报告。',
            standard: 'ANSI/ASQ Z1.4',
            valid: '标准作业流程',
          },
        ],
      },
    ],
    reportTitle: '需要检测报告？',
    reportDesc: '我们按需提供完整检测报告和认证文件。任何产品线均可安排SGS、BV或Intertek第三方检测。',
    reportBtn: '索取检测报告',
  },
};

export default function Certificates() {
  const [lang, setLang] = useState(() => {
    return typeof localStorage !== 'undefined' ? (localStorage.getItem('jtyx_lang') || 'en') : 'en';
  });

  React.useEffect(() => {
    const handler = () => {
      const saved = localStorage.getItem('jtyx_lang');
      if (saved) setLang(saved);
    };
    window.addEventListener('storage', handler);
    window.addEventListener('focus', handler);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('focus', handler);
    };
  }, []);

  const d = certsData[lang === 'zh' ? 'zh' : 'en'];

  const iconMap = {
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    leaf: 'M2 22V12a10 10 0 0120 0v10M15 7a3 3 0 01-6 0M9 18h6',
    microscope: 'M6 22h12M11 6h2M2 10h2M14 2v4m-2 0h4M10 11a3 3 0 100 6 3 3 0 000-6zM22 13a3 3 0 01-6 0',
  };

  return (
    <div className="certificates-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>

      {d.sections.map((section, si) => (
        <section key={si} className="section">
          <div className="section-head">
            <span className="tag">{section.title}</span>
          </div>
          <div className="certs-grid">
            {section.items.map((cert, ci) => (
              <div key={ci} className="cert-card">
                <div className="cert-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    width="28" height="28" dangerouslySetInnerHTML={{
                      __html: `<path d="${iconMap[cert.icon] || iconMap.check}"/>`
                    }}>
                  </svg>
                  <div className="cert-badge">✓</div>
                </div>
                <div className="cert-content">
                  <h3>{cert.name}</h3>
                  <p className="cert-standard">{cert.standard}</p>
                  <p className="cert-desc">{cert.description}</p>
                  <span className="cert-valid">{cert.valid}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="section-alt">
        <div className="section" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>
            {d.reportTitle}
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', maxWidth: 500, margin: '0 auto 1.5rem' }}>
            {d.reportDesc}
          </p>
          <a href="#/contact" className="btn-primary btn-lg">{d.reportBtn}</a>
        </div>
      </section>
    </div>
  );
}
