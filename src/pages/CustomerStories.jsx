import React, { useState } from 'react';

const storiesData = {
  en: {
    pageHero: { title: 'Customer Success Stories', sub: 'Trusted by 300+ global brands. See how we help businesses worldwide.' },
    statsSection: { title: 'By the Numbers', stats: [
      { value: '300+', label: 'Enterprise Clients' },
      { value: '45+', label: 'Countries Served' },
      { value: '5,000+', label: 'Projects Delivered' },
      { value: '98.5%', label: 'On-Time Delivery' },
    ]},
    clientsTitle: 'Trusted Partners Worldwide',
    clientDesc: 'We are proud to collaborate with leading brands, distributors, and retailers across the globe.',
    logos: [
      { name: 'Walmart (USA)', region: 'North America', desc: 'Private-label tableware supplier since 2019. 300K+ units annually.' },
      { name: 'Carrefour (France)', region: 'Europe', desc: 'Exclusive corporate gift box program. 150K+ sets delivered in 2025.' },
      { name: 'AEON (Japan)', region: 'Asia Pacific', desc: 'Custom ceramic dinnerware line. Passed stringent JIS quality standards.' },
      { name: 'Costco (USA)', region: 'North America', desc: 'Seasonal kitchen appliance collection. CE/FCC/UL triple certified.' },
      { name: 'Mercadona (Spain)', region: 'Europe', desc: 'Home textile and décor range. OEKO-TEX Class I certified materials.' },
      { name: 'Woolworths (Australia)', region: 'Oceania', desc: 'Premium gift hamper program for holiday seasons. 200K+ units annually.' },
      { name: 'Lotte (Korea)', region: 'Asia Pacific', desc: 'Branded tableware collection. Custom packaging with Korean labeling.' },
      { name: 'Target (USA)', region: 'North America', desc: 'Exclusive home living product line. Full private label development.' },
    ],
    caseStudiesTitle: 'Featured Case Studies',
    caseStudies: [
      {
        title: 'German Luxury Brand — Bone China Dinner Set',
        category: 'Tableware',
        orderQty: '50,000 sets',
        leadTime: '45 days',
        challenge: 'A Berlin-based luxury brand needed a 100% custom bone china dinner set that met European LFGB food safety standards with unique reactive glaze finish.',
        solution: 'We developed 6 custom glaze formulas and produced 12 prototype iterations. Our QC team conducted 100% pre-shipment inspection with SGS third-party verification.',
        result: '5-star customer rating on Amazon.de. Reorder rate of 3x per year. Zero quality complaints across 50,000 units.',
        highlights: ['Custom reactive glaze R&D', 'LFGB/FDA dual certified', '100% pre-shipment inspection', '3x annual reorder rate'],
      },
      {
        title: 'Dubai Hotel Chain — Corporate Gift Program',
        category: 'Corporate Gifts',
        orderQty: '100,000 sets',
        leadTime: '30 days',
        challenge: 'A 5-star hotel group in UAE required premium welcome gift sets for VIP guests, with luxury packaging and multiple SKU variations for different tier rooms.',
        solution: 'Designed 3-tier gift configurations. Developed custom rigid boxes with magnetic closure, gold foil stamping, and satin lining. Coordinated just-in-time delivery to 12 properties.',
        result: 'Guest satisfaction score increased 22%. Extended to 8 additional properties. Annual contract renewed for 3 consecutive years.',
        highlights: ['3-tier luxury packaging', 'Gold foil + embossing', 'Multi-SKU management', 'JIT to 12 properties'],
      },
      {
        title: 'US E-Commerce Brand — Kitchen Appliance Line',
        category: 'Kitchen Appliances',
        orderQty: '30,000 units',
        leadTime: '60 days',
        challenge: 'A DTC brand on Amazon.com needed a private-label cold brew coffee maker with US UL safety certification, branded packaging, and competitive FBA-ready pricing.',
        solution: 'Full ODM development from concept sketch. Achieved UL certification in 3 weeks. Designed Amazon-optimized packaging (ISTA 6-Amazon certified). Provided FBA barcode labeling.',
        result: 'Amazon Best Seller badge in "Cold Brew Coffee Makers" category within 3 months. 4.7-star average rating. Repeat order within 60 days.',
        highlights: ['ODM product development', 'UL certified in 3 weeks', 'FBA-ready packaging', 'Amazon Best Seller'],
      },
    ],
    ctaTitle: 'Ready to Be Our Next Success Story?',
    ctaDesc: 'Join 300+ brands that trust us for their custom manufacturing needs.',
    ctaBtn: 'Start Your Project',
  },
  zh: {
    pageHero: { title: '客户成功案例', sub: '300+全球品牌信赖之选。了解我们如何助力全球企业发展。' },
    statsSection: { title: '数据一览', stats: [
      { value: '300+', label: '企业客户' },
      { value: '45+', label: '服务国家' },
      { value: '5,000+', label: '交付项目' },
      { value: '98.5%', label: '准时交付率' },
    ]},
    clientsTitle: '全球信赖伙伴',
    clientDesc: '我们为全球领先品牌、经销商和零售商提供定制制造服务。',
    logos: [
      { name: '沃尔玛 (美国)', region: '北美', desc: '2019年起供应自有品牌餐具，年供货30万+件。' },
      { name: '家乐福 (法国)', region: '欧洲', desc: '独家企业礼盒项目，2025年交付15万+套。' },
      { name: '永旺 (日本)', region: '亚太', desc: '定制陶瓷餐具系列，通过严格的JIS质量标准。' },
      { name: 'Costco (美国)', region: '北美', desc: '季节性厨房电器系列，CE/FCC/UL三重认证。' },
      { name: 'Mercadona (西班牙)', region: '欧洲', desc: '家居纺织及装饰系列，OEKO-TEX I级认证材料。' },
      { name: 'Woolworths (澳大利亚)', region: '大洋洲', desc: '节日高级礼品篮项目，年供应20万+件。' },
      { name: '乐天 (韩国)', region: '亚太', desc: '品牌餐具系列，含韩文标签定制包装。' },
      { name: 'Target (美国)', region: '北美', desc: '独家家居生活产品线，全自有品牌开发。' },
    ],
    caseStudiesTitle: '精选案例',
    caseStudies: [
      {
        title: '德国奢侈品牌 — 骨瓷餐具套装',
        category: '餐具定制',
        orderQty: '50,000套',
        leadTime: '45天',
        challenge: '柏林奢侈品牌需100%定制骨瓷餐具，需符合欧盟LFGB食品安全标准，并要求独特反应釉表面效果。',
        solution: '开发6种定制釉料配方，经历12轮打样。QC团队执行100%出货前检验，SGS第三方验证。',
        result: 'Amazon.de五星好评。年均复购3次。50,000件零质量投诉。',
        highlights: ['定制反应釉研发', 'LFGB/FDA双认证', '100%出货前检验', '年均3次复购'],
      },
      {
        title: '迪拜酒店集团 — 企业礼品方案',
        category: '企业礼品',
        orderQty: '100,000套',
        leadTime: '30天',
        challenge: '阿联酋五星级酒店集团需VIP入住欢迎礼品套装，需奢华包装，不同房型多SKU配置。',
        solution: '设计3档礼品配置。开发磁吸翻盖硬盒，烫金logo+缎面内衬。协调12家酒店准时配送。',
        result: '住客满意度提升22%。扩展至8家新酒店。连续3年续约。',
        highlights: ['3档奢华包装', '烫金+压凹工艺', '多SKU管理', '12家酒店准时配送'],
      },
      {
        title: '美国电商品牌 — 厨电产品线',
        category: '厨房电器',
        orderQty: '30,000件',
        leadTime: '60天',
        challenge: 'Amazon.com DTC品牌需自有品牌冷萃咖啡机，需美国UL安全认证、品牌包装、FBA友好定价。',
        solution: '从概念草图开始全ODM开发。3周取得UL认证。设计Amazon优化包装（ISTA 6-Amazon认证）。提供FBA条码贴标。',
        result: '3个月内获Amazon Best Seller徽章。"冷萃咖啡机"品类。4.7星均分。60天内复购。',
        highlights: ['ODM产品开发', '3周UL认证', 'FBA优化包装', 'Amazon Best Seller'],
      },
    ],
    ctaTitle: '成为我们的下一个成功案例？',
    ctaDesc: '加入300+品牌信赖的定制制造伙伴行列。',
    ctaBtn: '开启您的项目',
  },
};

export default function CustomerStories() {
  const [lang, setLang] = useState(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('jtyx_lang') : null;
    return saved || 'en';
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

  const d = storiesData[lang === 'zh' ? 'zh' : 'en'];

  return (
    <div className="customer-stories-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="section-head">
          <span className="tag">{d.statsSection.title}</span>
        </div>
        <div className="stats-band">
          {d.statsSection.stats.map((s, i) => (
            <div key={i}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Client Logo Wall */}
      <section className="section-alt">
        <div className="section">
          <div className="section-head">
            <span className="tag">Trusted Partners</span>
            <h2>{d.clientsTitle}</h2>
            <p>{d.clientDesc}</p>
          </div>
          <div className="client-logo-grid">
            {d.logos.map((logo, i) => (
              <div key={i} className="client-logo-card">
                <div className="clc-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1" strokeLinecap="round" width="36" height="36">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M3 9h18M9 3v18" />
                  </svg>
                </div>
                <strong>{logo.name}</strong>
                <span className="clc-region">{logo.region}</span>
                <p>{logo.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section">
        <div className="section-head">
          <span className="tag">Case Studies</span>
          <h2>{d.caseStudiesTitle}</h2>
        </div>
        {d.caseStudies.map((cs, i) => (
          <div key={i} className="case-study-card">
            <div className="cs-header">
              <div className="cs-meta">
                <span className="cs-category">{cs.category}</span>
                <span className="cs-stat">{cs.orderQty}</span>
                <span className="cs-stat">{cs.leadTime}</span>
              </div>
              <h3>{cs.title}</h3>
            </div>
            <div className="cs-body">
              <div className="cs-col">
                <h4>Challenge</h4>
                <p>{cs.challenge}</p>
              </div>
              <div className="cs-col">
                <h4>Our Solution</h4>
                <p>{cs.solution}</p>
              </div>
              <div className="cs-col">
                <h4>Results</h4>
                <p>{cs.result}</p>
              </div>
            </div>
            <div className="cs-highlights">
              {cs.highlights.map((h, j) => (
                <span key={j} className="cs-highlight-tag">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" width="14" height="14">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {h}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>
          {d.ctaTitle}
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', maxWidth: 500, margin: '0 auto 1.5rem' }}>
          {d.ctaDesc}
        </p>
        <a href="#/contact" className="btn-primary btn-lg">{d.ctaBtn}</a>
      </section>
    </div>
  );
}
