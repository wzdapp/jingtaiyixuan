import { useState } from 'react';
import { useLang } from '../main.jsx';

/* ------------------------------------------------------------------ */
/*  Component — Partner Tiers                                         */
/* ------------------------------------------------------------------ */
function PartnerTiers({ tiers, t, lang }) {
  const isZh = lang === 'zh';
  return (
    <section className="section">
      <div className="section-head">
        <span className="section-tag">{t.partnersTiers || 'Partnership Tiers'}</span>
        <h2>{t.partnersTierDesc || 'Choose the partnership level that fits your business scale.'}</h2>
      </div>
      <div className="partner-tiers-grid">
        {tiers.map((tier, i) => (
          <div className={`partner-tier-card${tier.featured ? ' featured' : ''}`} key={i}>
            {tier.featured && <span className="ptc-popular">{isZh ? '最受欢迎' : 'Most Popular'}</span>}
            <div className="ptc-header">
              <span className="ptc-icon" style={{ color: tier.color }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-7 8-7s8 3 8 7"/>
                </svg>
              </span>
              <strong>{tier.name}</strong>
            </div>
            <div className="ptc-moq">{tier.moq}</div>
            <div className="ptc-discount">{tier.discount}</div>
            <ul className="ptc-features">
              {tier.features.map((f, j) => <li key={j}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14"><path d="M20 6L9 17l-5-5"/></svg>{f}</li>)}
            </ul>
            <a href="#/contact" className="btn-primary btn-block">{isZh ? '立即申请' : 'Apply Now'}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Component — Stats Banner                                          */
/* ------------------------------------------------------------------ */
function PartnerStats({ stats }) {
  return (
    <section className="section section-alt">
      <div className="stats-band partner-stats">
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Component — Benefits Grid                                         */
/* ------------------------------------------------------------------ */
function PartnerBenefits({ benefits }) {
  return (
    <section className="section">
      <div className="benefits-grid partner-benefits-grid">
        {benefits.map((b, i) => (
          <div className="benefit-card" key={i}>
            <span className="benefit-icon"><b.icon size={22} /></span>
            <div>
              <strong>{b.title}</strong>
              <p>{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Component — CTA Section                                           */
/* ------------------------------------------------------------------ */
function PartnerCTA({ t, lang }) {
  const isZh = lang === 'zh';
  return (
    <section className="section section-cta" style={{ textAlign: 'center' }}>
      <div className="section-head">
        <h2>{t.partnersCTA || 'Ready to Become a Partner?'}</h2>
        <p style={{ maxWidth: 560, margin: '0 auto 1.5rem', color: 'var(--muted)', lineHeight: 1.7 }}>
          {t.partnersCTADesc || 'Tell us about your business and target market.'}
        </p>
        <a href="#/contact" className="btn-primary btn-lg">
          {t.partnersCTABtn || 'Apply for Partnership'}
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Component — Page Hero                                             */
/* ------------------------------------------------------------------ */
function PageHero({ title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Partners Page                                                     */
/* ------------------------------------------------------------------ */
export default function Partners() {
  const { t, lang } = useLang();
  const isZh = lang === 'zh';

  return (
    <div className="partners-page">
      <PageHero
        title={t.partnersPage || (isZh ? '分销合作' : 'Distributor Partnership')}
        subtitle={t.partnersDesc || (isZh ? '加入我们的全球分销网络' : 'Join our global distributor network.')}
      />

      <PartnerStats stats={t.partnersStats || [{ value: '200+', label: isZh ? '活跃分销商' : 'Active Distributors' }, { value: '45+', label: isZh ? '覆盖国家' : 'Countries Served' }]} />

      <PartnerBenefits benefits={t.partnersBenefits || []} />

      <PartnerTiers tiers={t.partnersTiersData || []} t={t} lang={lang} />

      <PartnerCTA t={t} lang={lang} />
    </div>
  );
}
