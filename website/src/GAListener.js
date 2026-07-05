import { useEffect } from 'react';

function sendPageView() {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: window.location.pathname + window.location.search + window.location.hash,
      page_location: window.location.href,
      page_title: document.title,
    });
  }
}

export default function GAListener() {
  useEffect(() => {
    // send initial page view
    sendPageView();

    // handlers
    const handleLocationChange = () => sendPageView();
    const handlePopState = () => window.dispatchEvent(new Event('locationchange'));

    // wrap history methods to emit a "locationchange" event when SPA navigation occurs
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    window.history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      window.dispatchEvent(new Event('locationchange'));
      return result;
    };

    window.history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      window.dispatchEvent(new Event('locationchange'));
      return result;
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('locationchange', handleLocationChange);

    return () => {
      // restore originals
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('locationchange', handleLocationChange);
    };
  }, []);

  return null;
}
