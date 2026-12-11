import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMetadata } from '../config/seo';

export function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, url, tags } = pageMetadata(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    for (const [key, value] of Object.entries(tags)) {
      document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute('content', value);
    }
  }, [pathname]);

  return null;
}
