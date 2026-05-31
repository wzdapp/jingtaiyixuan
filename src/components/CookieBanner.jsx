import React, { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('jtyx_cookies');
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('jtyx_cookies', 'all');
    setVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('jtyx_cookies', 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-banner-inner">
        <div className="cookie-banner-text">
          <strong>We use cookies</strong>
          <p>
            We use cookies to enhance your browsing experience, analyze site
            traffic, and serve personalized content. By clicking "Accept All",
            you consent to our use of cookies.
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button className="btn-ghost btn-sm" onClick={acceptEssential}>
            Essential Only
          </button>
          <button className="btn-primary btn-sm" onClick={acceptAll}>
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
