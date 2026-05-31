import React, { useState } from 'react';

const privacyData = {
  en: {
    pageHero: { title: 'Privacy Policy', sub: 'Last updated: May 2026' },
    sections: [
      {
        title: '1. Information We Collect',
        content: 'We collect information you provide directly: name, company name, email address, phone number, and inquiry details when you fill out our contact forms or request a quotation. We also automatically collect certain technical information including IP address, browser type, pages visited, and time spent on our website through cookies and similar technologies.',
      },
      {
        title: '2. How We Use Your Information',
        content: 'We use your information to: respond to your inquiries and provide quotations; process your orders and manage our business relationship; send you product catalogs, samples, and relevant business communications; improve our website and services; comply with legal obligations. We do not sell your personal information to third parties.',
      },
      {
        title: '3. Data Sharing',
        content: 'We may share your information with: our logistics partners for order fulfillment; our payment processors for transaction handling; regulatory authorities when required by law. All third parties are contractually bound to protect your data and use it only for the specified purpose.',
      },
      {
        title: '4. Cookies',
        content: 'We use essential cookies for website functionality, analytics cookies to understand usage patterns, and preference cookies to remember your language choice. You can control cookie preferences through our cookie banner or your browser settings.',
      },
      {
        title: '5. Data Retention',
        content: 'We retain your personal information for as long as necessary to fulfill our business relationship and comply with legal obligations. You may request deletion of your data at any time by contacting us at info@jingtaiyixuan.com.',
      },
      {
        title: '6. Your Rights',
        content: 'Under GDPR and applicable data protection laws, you have the right to: access your personal data; correct inaccurate data; request deletion of your data; object to processing; data portability; withdraw consent. To exercise these rights, contact us at info@jingtaiyixuan.com.',
      },
      {
        title: '7. Contact Us',
        content: 'For privacy-related inquiries, contact our Data Protection Officer: Email: info@jingtaiyixuan.com | Phone: +86 157-7196-3360 | Address: Xi\'an, Shaanxi Province, China.',
      },
    ],
  },
  zh: {
    pageHero: { title: '隐私政策', sub: '最后更新：2026年5月' },
    sections: [
      {
        title: '1. 我们收集的信息',
        content: '当您填写联系表单或询价时，我们收集您直接提供的信息：姓名、公司名称、邮箱地址、电话号码及询价详情。我们还通过Cookie和类似技术自动收集某些技术信息，包括IP地址、浏览器类型、访问页面及网站停留时间。',
      },
      {
        title: '2. 我们如何使用您的信息',
        content: '我们使用您的信息用于：回复您的询价并提供报价；处理订单并管理业务关系；向您发送产品目录、样品和相关商务沟通；改进我们的网站和服务；遵守法律义务。我们不出售您的个人信息给第三方。',
      },
      {
        title: '3. 数据共享',
        content: '我们可能与以下方共享您的信息：物流合作伙伴（履行订单）；支付处理方（交易处理）；法律要求的监管机构。所有第三方均受合同约束保护您的数据，并仅在指定目的范围内使用。',
      },
      {
        title: '4. Cookie',
        content: '我们使用必要型Cookie（网站功能）、分析型Cookie（了解使用模式）和偏好型Cookie（记住语言选择）。您可通过Cookie横幅或浏览器设置管理Cookie偏好。',
      },
      {
        title: '5. 数据保留',
        content: '我们保留您的个人信息直至完成业务关系并遵守法律义务为止。您可随时通过info@jingtaiyixuan.com要求删除您的数据。',
      },
      {
        title: '6. 您的权利',
        content: '根据GDPR及适用数据保护法律，您有权：访问您的个人数据；更正不准确数据；请求删除数据；反对数据处理；数据可携权；撤回同意。行使这些权利请联系info@jingtaiyixuan.com。',
      },
      {
        title: '7. 联系我们',
        content: '隐私相关咨询请联系数据保护官：邮箱：info@jingtaiyixuan.com | 电话：+86 157-7196-3360 | 地址：中国陕西省西安市。',
      },
    ],
  },
};

export default function Privacy() {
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

  const d = privacyData[lang === 'zh' ? 'zh' : 'en'];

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
