import React, { useState } from 'react';

// FAQ data organized by categories
const faqData = {
  en: {
    pageHero: {
      title: 'FAQ & Trade Terms',
      sub: 'Everything you need to know about ordering, customization, payment, and shipping.'
    },
    categories: [
      {
        title: 'Ordering & MOQ',
        icon: 'package',
        items: [
          { q: 'What is the minimum order quantity (MOQ)?', a: 'MOQ varies by product category: Tableware from 300 sets, Home & Living from 200 units, Corporate Gifts from 100 units, and Kitchen Appliances from 500 units. We can often accommodate smaller trial orders — please contact our sales team.' },
          { q: 'Can I order samples before placing a bulk order?', a: 'Yes! We offer sample services. Standard stock samples are free (customer pays shipping). Custom-designed samples incur a one-time setup fee which is fully refundable upon bulk order confirmation.' },
          { q: 'How do I place an order?', a: 'Simply send us an inquiry via email, WhatsApp, or the contact form. Our sales team will confirm your requirements, provide a quotation, arrange samples if needed, and then proceed with a proforma invoice.' },
          { q: 'What file formats do you accept for custom designs?', a: 'We accept AI, PSD, PDF, CDR (CorelDRAW), EPS, and high-resolution PNG/JPG. For 3D designs, STP/STEP files are preferred.' },
        ],
      },
      {
        title: 'Payment & Pricing',
        icon: 'dollar',
        items: [
          { q: 'What payment methods do you accept?', a: 'We accept T/T (Telegraphic Transfer) — 30% deposit with order, 70% balance before shipment. We also accept L/C (Letter of Credit) for orders over $50,000, Western Union for small samples, and Alibaba Trade Assurance.' },
          { q: 'What are your payment terms?', a: 'Standard terms: 30% T/T deposit to start production, 70% balance before shipment or against copy of B/L. For long-term partners, we offer Net 30 days terms after the first 3 successful orders.' },
          { q: 'How is pricing determined?', a: 'Pricing is based on: material selection, quantity ordered, customization complexity, and packaging requirements. Larger quantities receive tiered discounts. Contact us for a detailed quotation tailored to your project.' },
          { q: 'Do you offer FOB or CIF pricing?', a: 'Yes, we can quote in FOB (Shanghai/Ningbo/Shenzhen), CIF (to your destination port), DDP, or EXW terms. Specify your preferred Incoterm when requesting a quote.' },
          { q: 'Is the sample fee refundable?', a: 'Yes! The sample fee is fully deducted from your bulk order amount. If you proceed with an order, the sample is effectively free.' },
        ],
      },
      {
        title: 'Customization & Design',
        icon: 'palette',
        items: [
          { q: 'What customization options are available?', a: 'We offer comprehensive customization: logo (decal, laser engraving, embossing, screen printing), packaging design, color matching (Pantone), shape modification, and material selection. Our in-house design team provides free mockups with your order.' },
          { q: 'Can you help with new product development (OEM/ODM)?', a: 'Absolutely! We specialize in OEM and ODM. Share your concept, sketch, or reference sample, and our R&D team will develop prototypes. Typical development cycle is 15–30 days depending on complexity.' },
          { q: 'What materials do you work with?', a: 'Bone china, porcelain, stoneware, stainless steel, glass, bamboo, wood, silicone, textiles (cotton, linen, OEKO-TEX certified), and various food-grade plastics. All materials meet FDA/LFGB standards.' },
          { q: 'Can I use my own packaging design?', a: 'Yes! Provide your packaging design files or brand guidelines, and we\'ll produce branded packaging. We also offer in-house packaging design services.' },
        ],
      },
      {
        title: 'Production & Quality',
        icon: 'factory',
        items: [
          { q: 'What quality certifications do you have?', a: 'We are ISO 9001:2015 certified. Our products meet FDA, LFGB (EU), CE, FCC, OEKO-TEX, and RoHS standards. We provide third-party testing reports (SGS, BV, Intertek) upon request.' },
          { q: 'How do you ensure quality control?', a: 'We implement a 4-stage QC process: (1) Incoming material inspection, (2) In-process inspection at each production phase, (3) Final random inspection (AQL 2.5/4.0 standard), and (4) Pre-shipment inspection. You can also arrange third-party inspection.' },
          { q: 'What are typical production lead times?', a: 'Standard lead times: Tableware 25-35 days, Home & Living 20-30 days, Corporate Gifts 15-25 days, Kitchen Appliances 35-45 days. Rush orders may be available with a surcharge.' },
          { q: 'Can I visit your factory?', a: 'Yes, we warmly welcome factory visits! Our facility is located in Xi\'an, China. We can arrange airport pickup and hotel accommodation. Please schedule at least one week in advance.' },
        ],
      },
      {
        title: 'Shipping & Logistics',
        icon: 'truck',
        items: [
          { q: 'What shipping methods do you offer?', a: 'Sea freight (FCL/LCL), air freight, express courier (DHL/UPS/FedEx/TNT), and rail freight (China-Europe Railway Express). We recommend the most cost-effective option based on your order volume and timeline.' },
          { q: 'How long does shipping take?', a: 'Sea freight: 15-35 days (depending on destination). Air freight: 3-7 days. Express courier: 3-5 days. Rail freight (to Europe): 15-20 days.' },
          { q: 'Do you handle customs clearance?', a: 'For DDP terms, we handle all customs clearance. For FOB/CIF terms, we provide all necessary documentation (Commercial Invoice, Packing List, Certificate of Origin, B/L) to support your customs broker.' },
          { q: 'How is packaging done for international shipping?', a: 'All products are packed in export-grade packaging: 5-ply corrugated cartons with foam inserts, drop-tested to ISTA standards. Fragile items receive additional bubble wrap and corner protection. Custom palletization available.' },
        ],
      },
      {
        title: 'After-Sales & Returns',
        icon: 'shield',
        items: [
          { q: 'What is your return/refund policy?', a: 'If products arrive damaged or with manufacturing defects, we offer replacement or refund. Claims must be filed within 7 days of receipt with photo/video evidence. We take full responsibility for quality issues.' },
          { q: 'Do you offer product warranty?', a: 'Kitchen appliances come with a 12-month warranty covering manufacturing defects. All other products are covered by our quality guarantee — if any batch fails AQL inspection, we reproduce or refund.' },
          { q: 'What if I\'m not satisfied with the samples?', a: 'We\'ll work with you to revise until you\'re satisfied. Sample revisions are free for minor changes. For major design changes, a nominal revision fee may apply.' },
        ],
      },
    ],
    tradeSection: {
      title: 'International Trade Terms',
      sub: 'Understanding common trade terms for B2B procurement.',
      terms: [
        { abbr: 'T/T', full: 'Telegraphic Transfer', desc: 'Bank wire transfer. Our standard: 30% deposit, 70% before shipment.' },
        { abbr: 'L/C', full: 'Letter of Credit', desc: 'Bank-guaranteed payment. Available for orders over $50,000.' },
        { abbr: 'FOB', full: 'Free On Board', desc: 'We deliver goods to the port and handle export clearance. Buyer arranges shipping.' },
        { abbr: 'CIF', full: 'Cost, Insurance & Freight', desc: 'We cover cost, insurance, and freight to your destination port.' },
        { abbr: 'DDP', full: 'Delivered Duty Paid', desc: 'We handle everything door-to-door including import duties and taxes.' },
        { abbr: 'EXW', full: 'Ex Works', desc: 'Goods available at our factory. Buyer arranges all transport and export procedures.' },
        { abbr: 'MOQ', full: 'Minimum Order Quantity', desc: 'The minimum units per order — varies by product category.' },
        { abbr: 'AQL', full: 'Acceptable Quality Level', desc: 'Our QC standard: AQL 2.5 for major defects, 4.0 for minor defects.' },
      ],
    },
    ctaTitle: 'Still Have Questions?',
    ctaDesc: 'Our team is ready to help. Contact us via WhatsApp, email, or the inquiry form.',
    ctaBtn: 'Contact Us',
  },
  zh: {
    pageHero: {
      title: '常见问题 & 贸易条款',
      sub: '关于订购、定制、付款和物流的所有信息。'
    },
    categories: [
      {
        title: '订购与起订量', icon: 'package',
        items: [
          { q: '最小起订量（MOQ）是多少？', a: '不同品类起订量不同：餐具300套起，家居用品200件起，企业礼品100件起，厨房电器500台起。小批量试单请联系销售团队协商。' },
          { q: '下单前可以打样吗？', a: '可以！标准库存样品免费（客户承担运费）。定制设计样品需支付一次性开模费，确认大货订单后全额退还。' },
          { q: '如何下单？', a: '通过邮件、WhatsApp或联系表单发送询价即可。销售团队会确认需求、提供报价、安排打样，然后签署形式发票开始生产。' },
          { q: '接受哪些设计文件格式？', a: '支持AI、PSD、PDF、CDR、EPS和高质量PNG/JPG。3D设计文件请提供STP/STEP格式。' },
        ],
      },
      {
        title: '付款与定价', icon: 'dollar',
        items: [
          { q: '支持哪些付款方式？', a: '支持T/T电汇（30%定金+70%发货前付清）、信用证（$50,000以上订单）、西联汇款（小额样品费）、阿里巴巴信保等。' },
          { q: '付款条件是什么？', a: '标准条件：30% T/T定金开始生产，70%余款发货前付清或凭提单副本付款。长期合作客户3次订单后可申请Net 30天账期。' },
          { q: '价格如何确定？', a: '价格基于：材料选择、订单数量、定制复杂度、包装要求。量越大单价越低，享受阶梯折扣。请联系获取专属报价。' },
          { q: '支持FOB或CIF报价吗？', a: '支持。可选择FOB（上海/宁波/深圳）、CIF（目的港）、DDP（完税交货）或EXW（工厂交货）。询价时请注明您需要的贸易术语。' },
          { q: '打样费可以退还吗？', a: '可以！打样费全额抵扣大货订单金额。确认订单后样品相当于免费。' },
        ],
      },
      {
        title: '定制与设计', icon: 'palette',
        items: [
          { q: '支持哪些定制方式？', a: '全链路定制：LOGO定制（贴花、激光雕刻、压印、丝印）、包装设计、配色定制（Pantone）、形状修改、材料选择。我们提供免费设计效果图。' },
          { q: '能做OEM/ODM新品开发吗？', a: '完全可以！我们专注OEM/ODM。提供概念/草图/参考样品，研发团队即可开发原型。常规开发周期15-30天。' },
          { q: '使用哪些材料？', a: '骨瓷、陶瓷、炻器、不锈钢、玻璃、竹木、硅胶、纺织品（棉/亚麻，OEKO-TEX认证）及各类食品级塑料。所有材料均符合FDA/LFGB标准。' },
          { q: '可以使用我自己的包装设计吗？', a: '可以！提供包装设计文件或品牌指南，我们即可生产品牌包装。也提供包装设计服务。' },
        ],
      },
      {
        title: '生产与品质', icon: 'factory',
        items: [
          { q: '通过了哪些质量认证？', a: 'ISO 9001:2015认证。产品符合FDA、LFGB（欧盟）、CE、FCC、OEKO-TEX、RoHS标准。可提供SGS、BV、Intertek第三方检测报告。' },
          { q: '如何保证品质？', a: '四级品控体系：(1)来料检验 (2)制程检验 (3)成品抽检（AQL 2.5/4.0标准）(4)出货前检验。也支持客户安排第三方验货。' },
          { q: '生产周期是多久？', a: '标准交期：餐具25-35天，家居用品20-30天，企业礼品15-25天，厨房电器35-45天。可加急（需加收费）。' },
          { q: '可以参观工厂吗？', a: '欢迎参观！工厂位于中国西安。可安排接机和酒店。请提前至少一周预约。' },
        ],
      },
      {
        title: '物流运输', icon: 'truck',
        items: [
          { q: '提供哪些运输方式？', a: '海运（整柜/拼箱）、空运、国际快递（DHL/UPS/FedEx/TNT）、铁路运输（中欧班列）。根据订单量和时效推荐最优方案。' },
          { q: '运输需要多长时间？', a: '海运15-35天（视目的地），空运3-7天，国际快递3-5天，铁路到欧洲15-20天。' },
          { q: '是否处理清关？', a: 'DDP条款下我们负责全程清关。FOB/CIF条款下提供全套单证（发票、箱单、原产地证、提单）支持清关。' },
          { q: '国际运输的包装如何？', a: '全出口级包装：五层瓦楞纸箱+泡沫内衬，通过ISTA跌落测试。易碎品额外加气泡膜和护角。支持定制托盘包装。' },
        ],
      },
      {
        title: '售后与退换', icon: 'shield',
        items: [
          { q: '退换货政策是什么？', a: '产品到货破损或存在制造缺陷，提供换货或退款。需要在收到货物后7天内提出索赔，并提供照片/视频证据。质量问题我们承担全部责任。' },
          { q: '提供产品质保吗？', a: '厨房电器提供12个月质保（制造缺陷）。其他产品享受质量保证 — 整批AQL不合格则免费重做或退款。' },
          { q: '对样品不满意怎么办？', a: '我们会配合修改直至满意。小幅修改免费，大幅设计变更可能收取少量修改费。' },
        ],
      },
    ],
    tradeSection: {
      title: '国际贸易术语',
      sub: 'B2B采购常用贸易术语说明。',
      terms: [
        { abbr: 'T/T', full: '电汇', desc: '银行电汇。标准：30%定金，70%发货前付清。' },
        { abbr: 'L/C', full: '信用证', desc: '银行担保付款。$50,000以上订单可用。' },
        { abbr: 'FOB', full: '离岸价', desc: '我方负责送货到港并出口报关，买方安排海运。' },
        { abbr: 'CIF', full: '到岸价', desc: '我方承担成本、保险和运费至目的港。' },
        { abbr: 'DDP', full: '完税交货', desc: '全程门到门服务，包含进口关税和税费。' },
        { abbr: 'EXW', full: '工厂交货', desc: '工厂提货，买方安排所有运输和出口手续。' },
        { abbr: 'MOQ', full: '最小起订量', desc: '每个订单的最少数量，因产品类别而异。' },
        { abbr: 'AQL', full: '可接受质量水平', desc: 'QC标准：主要缺陷AQL 2.5，次要缺陷AQL 4.0。' },
      ],
    },
    ctaTitle: '还有疑问？',
    ctaDesc: '我们的团队随时为您解答。欢迎通过WhatsApp、邮件或询价表单联系我们。',
    ctaBtn: '联系我们',
  },
};

export default function FAQ() {
  const { lang } = React.useContext(
    React.createContext({ lang: 'en' })
  );
  // We need to access LangContext from main
  // For standalone usage, detect from localStorage
  const [language, setLanguage] = React.useState(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('jtyx_lang') : null;
    return saved || 'en';
  });

  React.useEffect(() => {
    const handler = () => {
      const saved = localStorage.getItem('jtyx_lang');
      if (saved) setLanguage(saved);
    };
    window.addEventListener('storage', handler);
    // Also check on focus
    window.addEventListener('focus', handler);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('focus', handler);
    };
  }, []);

  // Try to use context, fallback to localStorage
  let realLang = language;
  try {
    const ctx = React.useContext(
      React.createContext({ lang: 'en' })
    );
    if (ctx && ctx.lang) realLang = ctx.lang;
  } catch (e) {
    // use localStorage fallback
  }

  const d = faqData[realLang === 'zh' ? 'zh' : 'en'];
  const [activeCat, setActiveCat] = useState(0);
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (catIdx, itemIdx) => {
    const key = `${catIdx}-${itemIdx}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const iconMap = {
    package: 'M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9Z',
    dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
    palette: 'M12 2a10 10 0 1 0 3.17 19.56 1.06 1.06 0 0 1 .6-1.97l.04-.01a2.5 2.5 0 0 0 2.16-2.5c0-.65-.26-1.27-.72-1.72A10 10 0 0 0 12 2Z',
    factory: 'M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7-5v4H4l-2 4ZM17 18h-2v-3h-3v3h-2v-3H7v3H5v-6h12Z',
    truck: 'M1 3h15v13H1ZM16 8h4l3 3v5h-7ZM5.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  };

  return (
    <div className="faq-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>

      {/* FAQ Categories Navigation */}
      <section className="section faq-body">
        <div className="faq-cat-nav">
          {d.categories.map((cat, i) => (
            <button
              key={i}
              className={`faq-cat-btn ${activeCat === i ? 'active' : ''}`}
              onClick={() => setActiveCat(i)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                width="18" height="18" dangerouslySetInnerHTML={{
                  __html: `<path d="${iconMap[cat.icon] || iconMap.package}"/>`
                }}>
              </svg>
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="faq-list">
          {d.categories[activeCat]?.items.map((item, idx) => {
            const key = `${activeCat}-${idx}`;
            const isOpen = openItems[key];
            return (
              <div key={key} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => toggleItem(activeCat, idx)}>
                  <span>{item.q}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" width="20" height="20"
                    className={`faq-chevron ${isOpen ? 'rotated' : ''}`}>
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trade Terms Reference Table */}
      <section className="section-alt">
        <div className="section">
          <div className="section-head">
            <span className="tag">{d.tradeSection.title}</span>
            <h2>{d.tradeSection.title}</h2>
            <p>{d.tradeSection.sub}</p>
          </div>
          <div className="trade-terms-grid">
            {d.tradeSection.terms.map((term) => (
              <div key={term.abbr} className="trade-term-card">
                <span className="tt-abbr">{term.abbr}</span>
                <div className="tt-body">
                  <strong>{term.full}</strong>
                  <p>{term.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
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
