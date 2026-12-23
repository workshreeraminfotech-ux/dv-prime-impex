import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'product';
  image?: string;
  robots?: string;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({
  title,
  description,
  keywords,
  ogType = 'website',
  image,
  robots = 'index, follow',
  structuredData,
}: SEOOptions) {
  const structuredJson = structuredData ? JSON.stringify(structuredData) : '';

  useEffect(() => {
    document.title = title;

    const currentUrl = window.location.href;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteImage = image
      ? image.startsWith('http://') || image.startsWith('https://')
        ? image
        : `${window.location.origin}${image}`
      : undefined;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'description', description);
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', currentUrl);
    if (absoluteImage) {
      upsertMeta('property', 'og:image', absoluteImage);
    }

    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    if (absoluteImage) {
      upsertMeta('name', 'twitter:image', absoluteImage);
    }

    let scriptEl: HTMLScriptElement | null = null;
    if (structuredJson) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-page-schema', 'true');
      scriptEl.text = structuredJson;
      document.head.appendChild(scriptEl);
    }

    return () => {
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [title, description, keywords, ogType, image, robots, structuredJson]);
}
