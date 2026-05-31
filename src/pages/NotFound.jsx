import React, { useState } from 'react';

export default function NotFound() {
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

  const isZh = lang === 'zh';

  return (
    <div className="not-found-page">
      <div className="nf-content">
        <span className="nf-code">404</span>
        <h1>{isZh ? '页面未找到' : 'Page Not Found'}</h1>
        <p>{isZh ? '您访问的页面不存在或已被移动。请返回首页继续浏览。' : 'The page you\'re looking for doesn\'t exist or has been moved. Let\'s get you back on track.'}</p>
        <div className="nf-actions">
          <a href="#/" className="btn-primary btn-lg">
            {isZh ? '返回首页' : 'Back to Home'}
          </a>
          <a href="#/contact" className="btn-ghost btn-lg">
            {isZh ? '联系我们' : 'Contact Us'}
          </a>
        </div>
      </div>
    </div>
  );
}
