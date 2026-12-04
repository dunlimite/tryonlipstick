import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
}

export function useDocumentSeo({ title, description, path = '/' }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attribute, value);
      }
    };

    const canonicalHref = `${siteConfig.siteUrl}${path === '/' ? '/' : path}`;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalHref);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalHref);
    }
  }, [title, description, path]);
}
