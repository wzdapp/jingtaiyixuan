import React, { useState } from 'react';

const blogData = {
  en: {
    pageHero: { title: 'Industry Insights & Resources', sub: 'Expert guides, industry trends, and procurement tips for global buyers.' },
    posts: [
      {
        id: 1, date: '2026-05-15', readTime: '8 min',
        title: 'The Complete Guide to Custom Tableware Manufacturing in China',
        excerpt: 'Everything you need to know about sourcing custom tableware from China — from material selection to quality control and logistics. A comprehensive guide for B2B procurement professionals.',
        category: 'Sourcing Guide',
        tags: ['Tableware', 'Manufacturing', 'Quality Control'],
      },
      {
        id: 2, date: '2026-04-28', readTime: '6 min',
        title: 'Understanding CE, FDA, and LFGB: A Buyer\'s Guide to Product Certifications',
        excerpt: 'Navigating international product safety certifications can be complex. This guide breaks down CE, FDA, LFGB, and other key certifications you need to know when sourcing from China.',
        category: 'Compliance',
        tags: ['Certifications', 'FDA', 'CE', 'Compliance'],
      },
      {
        id: 3, date: '2026-04-10', readTime: '5 min',
        title: 'Corporate Gift Trends 2026: What Global Brands Are Ordering',
        excerpt: 'From sustainable packaging to tech-infused gifts, discover the top corporate gifting trends shaping procurement decisions in 2026. Data-backed insights from our order analytics.',
        category: 'Industry Trends',
        tags: ['Corporate Gifts', 'Trends', 'Sustainability'],
      },
      {
        id: 4, date: '2026-03-22', readTime: '7 min',
        title: 'FOB vs CIF vs DDP: Choosing the Right Incoterm for Your Import',
        excerpt: 'A practical comparison of common shipping terms for international trade. Learn which Incoterm best balances cost, risk, and convenience for your specific import scenario.',
        category: 'Logistics',
        tags: ['Incoterms', 'Shipping', 'Logistics'],
      },
      {
        id: 5, date: '2026-03-05', readTime: '9 min',
        title: 'How to Build a Private Label Kitchen Appliance Brand: From Factory to Amazon',
        excerpt: 'Step-by-step guide to launching your own kitchen appliance brand. Covers OEM vs ODM, certification requirements, packaging design, and Amazon FBA preparation.',
        category: 'Business Strategy',
        tags: ['Private Label', 'Kitchen Appliances', 'E-Commerce'],
      },
      {
        id: 6, date: '2026-02-18', readTime: '6 min',
        title: 'Sustainable Manufacturing in China: Green Practices That Matter',
        excerpt: 'How modern Chinese factories are adopting sustainable practices. From solar-powered facilities to zero-waste packaging, discover what "green manufacturing" really means.',
        category: 'Sustainability',
        tags: ['Sustainability', 'Green Manufacturing', 'Eco-Friendly'],
      },
    ],
    readMore: 'Read Article',
    ctaTitle: 'Subscribe for Industry Updates',
    ctaDesc: 'Get the latest sourcing guides, industry trends, and procurement tips delivered to your inbox.',
    ctaPlaceholder: 'Your email address',
    ctaBtn: 'Subscribe',
    ctaSuccess: 'Thank you for subscribing! Check your inbox for confirmation.',
  },
  zh: {
    pageHero: { title: '行业洞察与资源', sub: '面向全球采购商的专业指南、行业趋势和采购技巧。' },
    posts: [
      {
        id: 1, date: '2026-05-15', readTime: '8分钟',
        title: '中国定制餐具制造完全指南',
        excerpt: '从材料选择到质量控制和物流，全面了解从中国采购定制餐具的所有要点。B2B采购专业人士的完整指南。',
        category: '采购指南',
        tags: ['餐具', '制造', '质量控制'],
      },
      {
        id: 2, date: '2026-04-28', readTime: '6分钟',
        title: 'CE、FDA、LFGB认证解读：采购商产品认证指南',
        excerpt: '国际产品安全认证体系可能很复杂。本指南解析CE、FDA、LFGB以及从中国采购时需要了解的其他关键认证。',
        category: '合规解读',
        tags: ['认证', 'FDA', 'CE', '合规'],
      },
      {
        id: 3, date: '2026-04-10', readTime: '5分钟',
        title: '2026企业礼品趋势：全球品牌采购热门',
        excerpt: '从可持续包装到科技赋能礼品，了解2026年影响企业采购决策的顶级礼品趋势。基于订单数据的数据驱动洞察。',
        category: '行业趋势',
        tags: ['企业礼品', '趋势', '可持续'],
      },
      {
        id: 4, date: '2026-03-22', readTime: '7分钟',
        title: 'FOB vs CIF vs DDP：如何选择适合您进口的贸易术语',
        excerpt: '国际贸易常用运输条款实用对比。了解哪种贸易术语能在您的进口场景中最佳平衡成本、风险和便利性。',
        category: '物流指南',
        tags: ['贸易术语', '运输', '物流'],
      },
      {
        id: 5, date: '2026-03-05', readTime: '9分钟',
        title: '如何打造自有品牌厨房电器：从工厂到亚马逊',
        excerpt: '启动自有厨房电器品牌的分步指南。涵盖OEM vs ODM、认证要求、包装设计及Amazon FBA准备。',
        category: '商业策略',
        tags: ['自有品牌', '厨房电器', '电商'],
      },
      {
        id: 6, date: '2026-02-18', readTime: '6分钟',
        title: '中国可持续制造：值得关注的绿色实践',
        excerpt: '现代中国工厂如何采纳可持续实践。从太阳能工厂到零废弃包装，了解"绿色制造"的真正含义。',
        category: '可持续发展',
        tags: ['可持续', '绿色制造', '环保'],
      },
    ],
    readMore: '阅读文章',
    ctaTitle: '订阅行业更新',
    ctaDesc: '获取最新采购指南、行业趋势和采购技巧，发送到您的邮箱。',
    ctaPlaceholder: '您的邮箱地址',
    ctaBtn: '立即订阅',
    ctaSuccess: '感谢订阅！请查看邮箱确认。',
  },
};

export default function Blog() {
  const [lang, setLang] = useState(() => {
    return typeof localStorage !== 'undefined' ? (localStorage.getItem('jtyx_lang') || 'en') : 'en';
  });
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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

  const d = blogData[lang === 'zh' ? 'zh' : 'en'];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="blog-page">
      <section className="page-hero">
        <h1>{d.pageHero.title}</h1>
        <p>{d.pageHero.sub}</p>
      </section>

      {/* Blog Posts Grid */}
      <section className="section">
        <div className="blog-grid">
          {d.posts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card-img">
                <div className="blog-card-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1" width="40" height="40">
                    <path d="M2 3h7a4 4 0 014 4v12a3 3 0 00-3-3H2z"/>
                    <path d="M22 3h-7a4 4 0 00-4 4v12a3 3 0 013-3h7z"/>
                  </svg>
                </div>
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-card-body">
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span className="blog-dot">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-tags">
                  {post.tags.map((tag, i) => (
                    <span key={i} className="blog-tag">{tag}</span>
                  ))}
                </div>
                <button className="blog-read-more">
                  {d.readMore}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" width="16" height="16">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-alt">
        <div className="section" style={{ textAlign: 'center', maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>
            {d.ctaTitle}
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
            {d.ctaDesc}
          </p>
          {subscribed ? (
            <div className="form-success">{d.ctaSuccess}</div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder={d.ctaPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">{d.ctaBtn}</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
