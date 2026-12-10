'use client'

import Script from 'next/script'

// Google Analytics 4 through the Google tag (GTM- container from the GA4 web stream).
// Advertising storage is off everywhere; analytics cookies are off by default for UK/EEA/Swiss visitors.
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const isContainer = measurementId.startsWith('GTM-') || measurementId.startsWith('GT-')
  const src = isContainer
    ? `https://www.googletagmanager.com/gtm.js?id=${measurementId}`
    : `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
          gtag('consent', 'default', Object.assign({}, off, { region: ['GB','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','CH'] }));
          gtag('consent', 'default', Object.assign({}, off, { analytics_storage: 'granted' }));
          gtag('js', new Date());
          ${isContainer ? '' : `gtag('config', '${measurementId}');`}
          document.addEventListener('click', function (e) {
            var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            var h = a.getAttribute('href') || '';
            if (h.indexOf('wa.me/') > -1) gtag('event', 'contact', { method: 'whatsapp', link_page: location.pathname });
            else if (h.indexOf('tel:') === 0) gtag('event', 'contact', { method: 'phone', link_page: location.pathname });
            else if (/^\\/(signup|contact)(\\/|$|\\?)/.test(h)) gtag('event', 'start_trial_click', { link_text: (a.textContent || '').trim().slice(0, 40), link_page: location.pathname });
          }, true);
        `}
      </Script>
      <Script src={src} strategy="afterInteractive" />
    </>
  )
}
