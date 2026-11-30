(() => {
  'use strict';

  if (window.PublisherAnalyticsLoaded) return;
  window.PublisherAnalyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-Q9L0XFXQK1', {
    page_location: window.location.origin + window.location.pathname,
    page_referrer: '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: window.location.hostname
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-Q9L0XFXQK1';
  document.head.append(script);
})();
