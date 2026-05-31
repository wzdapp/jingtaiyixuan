import React, { useState } from 'react';

const termsData = {
  en: {
    pageHero: { title: 'Terms of Service', sub: 'Last updated: May 2026' },
    sections: [
      {
        title: '1. Introduction',
        content: 'These Terms of Service govern your use of the Jingtai Yixuan website and our B2B procurement services. By accessing our website or engaging our services, you agree to these terms. If you do not agree, please do not use our services.',
      },
      {
        title: '2. Services',
        content: 'Jingtai Yixuan provides custom manufacturing, OEM/ODM, and B2B procurement services for tableware, home goods, corporate gifts, and kitchen appliances. All orders are subject to a separate written agreement (Proforma Invoice or Sales Contract) that specifies pricing, quantity, specifications, delivery terms, and payment conditions.',
      },
      {
        title: '3. Orders & Payment',
        content: 'All orders require a signed Proforma Invoice or Sales Contract. Standard payment terms are 30% T/T deposit upon order confirmation, with 70% balance due before shipment or against copy of Bill of Lading, unless otherwise agreed in writing. Prices quoted are valid for 30 days unless otherwise stated.',
      },
      {
        title: '4. Intellectual Property',
        content: 'Customer-provided designs, logos, and artwork remain the intellectual property of the customer. Jingtai Yixuan retains the right to use generic product photos of manufactured items in our portfolio unless a Non-Disclosure Agreement states otherwise.',
      },
      {
        title: '5. Quality & Inspection',
        content: 'All products are manufactured to agreed specifications and undergo AQL-based inspection (AQL 2.5 major / 4.0 minor). Customers may arrange third-party inspection at their own expense. Claims for defects must be submitted within 7 days of receipt with supporting evidence.',
      },
      {
        title: '6. Shipping & Delivery',
        content: 'Delivery terms (FOB, CIF, DDP, EXW) are specified in each order\'s Proforma Invoice. Estimated delivery dates are indicative and may vary due to production schedules, customs clearance, or force majeure events.',
      },
      {
        title: '7. Limitation of Liability',
        content: 'Jingtai Yixuan\'s liability is limited to the value of the goods supplied. We are not liable for indirect, consequential, or incidental damages including loss of profits, business interruption, or reputational harm.',
      },
      {
        title: '8. Confidentiality',
        content: 'Both parties agree to maintain confidentiality of business information, pricing, designs, and trade secrets shared during the course of business. A separate NDA may be executed for sensitive projects.',
      },
      {
        title: '9. Governing Law',
        content: 'These terms are governed by the laws of the People\'s Republic of China. Any disputes shall first be resolved through amicable negotiation. If unresolved, disputes shall be submitted to the China International Economic and Trade Arbitration Commission (CIETAC).',
      },
      {
        title: '10. Contact',
        content: 'For questions about these Terms of Service, contact us at: Email: info@jingtaiyixuan.com | Phone: +86 157-7196-3360 | Address: Xi\'an, Shaanxi Province, China.',
      },
    ],
  },
  zh: {
    pageHero: { title: '服务条款', sub: '最后更新：2026年5月' },
    sections: [
      {
        title: '1. 引言',
        content: '本服务条款约束您使用景泰易轩网站及B2B采购服务的行为。访问本网站或使用我们的服务即表示您同意本条款。如不同意，请勿使用我们的服务。',
      },
      {
        title: '2. 服务范围',
        content: '景泰易轩提供餐具、家居用品、企业礼品和厨房电器的定制制造、OEM/ODM及B2B采购服务。所有订单均需另行签署书面协议（形式发票或销售合同），明确价格、数量、规格、交付条款和付款条件。',
      },
      {
        title: '3. 订单与付款',
        content: '所有订单需签署形式发票或销售合同。标准付款条件为30% T/T定金确认订单，70%余款发货前付清或凭提单副本付款，除非另有书面约定。报价有效期30天，除非另有说明。',
      },
      {
        title: '4. 知识产权',
        content: '客户提供的设计、LOGO和图案的知识产权归客户所有。景泰易轩保留在产品展示中使用通用产品照片的权利，除非保密协议另有约定。',
      },
      {
        title: '5. 品质与检验',
        content: '所有产品按约定规格生产并执行AQL检验（主要缺陷AQL 2.5 / 次要缺陷AQL 4.0）。客户可自费安排第三方检验。缺陷索赔需在收到货物后7天内提出并附证据。',
      },
      {
        title: '6. 运输与交付',
        content: '每笔订单的形式发票中注明交付条款（FOB/CIF/DDP/EXW）。预计交付日期为参考值，可能因生产排期、清关或不可抗力因素有所调整。',
      },
      {
        title: '7. 责任限制',
        content: '景泰易轩的责任限于所供货物的价值。我们不对间接、附带或结果性损害负责，包括利润损失、业务中断或商誉损害。',
      },
      {
        title: '8. 保密条款',
        content: '双方同意对业务往来中共享的商业信息、定价、设计及商业秘密保密。敏感项目可另行签署保密协议（NDA）。',
      },
      {
        title: '9. 适用法律',
        content: '本条款适用中华人民共和国法律。任何争议应首先通过友好协商解决。如协商不成，提交中国国际经济贸易仲裁委员会（CIETAC）仲裁。',
      },
      {
        title: '10. 联系方式',
        content: '关于本服务条款的疑问，请联系：邮箱：info@jingtaiyixuan.com | 电话：+86 157-7196-3360 | 地址：中国陕西省西安市。',
      },
    ],
  },
};

export default function Terms() {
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

  const d = termsData[lang === 'zh' ? 'zh' : 'en'];

  return (
    <div className="legal-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>
      <section className="section legal-content">
        {d.sections.map((s, i) => (
          <div key={i} className="legal-section">
            <h2>{s.title}</h2>
            <p>{s.content}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
