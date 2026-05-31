import React, { useState } from 'react';

const catalogData = {
  en: {
    pageHero: { title: 'Product Catalog Download', sub: 'Download our complete product catalog and explore our full manufacturing capabilities.' },
    formTitle: 'Get Your Free Catalog',
    formDesc: 'Fill out the form below and we\'ll send the PDF catalog to your email immediately.',
    nameLabel: 'Your Name',
    companyLabel: 'Company Name',
    emailLabel: 'Email Address *',
    phoneLabel: 'WhatsApp / Phone',
    interestLabel: 'Product Interest',
    interests: ['All Categories', 'Tableware & Drinkware', 'Home & Living', 'Corporate Gifts', 'Kitchen Appliances'],
    submitBtn: 'Download Catalog',
    successTitle: 'Catalog On Its Way!',
    successDesc: 'We\'ve sent the catalog to your email. For immediate assistance, message us on WhatsApp.',
    features: [
      { title: 'Full Product Range', desc: '200+ products across 4 categories with specifications and MOQ details.' },
      { title: 'Pricing Guide', desc: 'Tiered pricing tables to help you budget your procurement project.' },
      { title: 'Material Guide', desc: 'Detailed material specifications, certifications, and care instructions.' },
      { title: 'Customization Options', desc: 'All available customization methods, finishes, and packaging options.' },
    ],
  },
  zh: {
    pageHero: { title: '产品目录下载', sub: '下载完整产品目录，了解我们的全部制造能力。' },
    formTitle: '免费获取产品目录',
    formDesc: '填写以下表单，我们将立即将PDF目录发送至您的邮箱。',
    nameLabel: '您的姓名',
    companyLabel: '公司名称',
    emailLabel: '邮箱地址 *',
    phoneLabel: 'WhatsApp / 电话',
    interestLabel: '产品兴趣',
    interests: ['全品类', '餐具水具', '家居生活', '企业礼品', '厨房电器'],
    submitBtn: '下载目录',
    successTitle: '目录已发送！',
    successDesc: '我们已将目录发送至您的邮箱。如需即时沟通，请通过WhatsApp联系我们。',
    features: [
      { title: '全品类覆盖', desc: '200+产品，4大品类，含规格和起订量详情。' },
      { title: '价格指南', desc: '阶梯价格表，助您制定采购预算。' },
      { title: '材料指南', desc: '详细材料规格、认证说明及保养指引。' },
      { title: '定制选项', desc: '全部可用定制方式、表面处理和包装选项。' },
    ],
  },
};

export default function Catalog() {
  const [lang, setLang] = useState(() => {
    return typeof localStorage !== 'undefined' ? (localStorage.getItem('jtyx_lang') || 'en') : 'en';
  });
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', interest: '' });
  const [submitted, setSubmitted] = useState(false);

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

  const d = catalogData[lang === 'zh' ? 'zh' : 'en'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.email && form.email.includes('@')) {
      setSubmitted(true);
    }
  };

  return (
    <div className="catalog-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>

      <section className="section">
        {submitted ? (
          <div className="catalog-success">
            <div className="catalog-success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" width="64" height="64">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 4L12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>{d.successTitle}</h2>
            <p>{d.successDesc}</p>
            <a href="#/contact" className="btn-primary">{lang === 'zh' ? '联系我们' : 'Contact Us'}</a>
          </div>
        ) : (
          <div className="catalog-layout">
            <div className="catalog-form-wrap">
              <h2>{d.formTitle}</h2>
              <p className="catalog-form-desc">{d.formDesc}</p>
              <form className="catalog-form" onSubmit={handleSubmit}>
                <label>
                  {d.nameLabel}
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label>
                  {d.companyLabel}
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </label>
                <label>
                  {d.emailLabel}
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </label>
                <label>
                  {d.phoneLabel}
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </label>
                <label>
                  {d.interestLabel}
                  <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}>
                    {d.interests.map((opt, i) => (
                      <option key={i} value={i === 0 ? '' : opt}>{opt}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="btn-primary btn-block btn-lg">
                  {d.submitBtn}
                </button>
              </form>
            </div>
            <div className="catalog-features">
              {d.features.map((ft, i) => (
                <div key={i} className="catalog-feature-card">
                  <div className="cfc-num">{i + 1}</div>
                  <div>
                    <h3>{ft.title}</h3>
                    <p>{ft.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
