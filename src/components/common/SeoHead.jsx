import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function setMetaTag(attribute, key, content) {
  if (!content) return;
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function SeoHead({ title, description, image }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | MP Organics` : 'MP Organics — Natural & Organic Products';
    document.title = fullTitle;

    const metaDesc =
      description ||
      'MP Organics offers natural and organic products for households, retailers, and trade buyers.';
    setMetaTag('name', 'description', metaDesc);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', metaDesc);

    if (image) {
      setMetaTag('property', 'og:image', image);
    }

    const siteUrl = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');
    if (siteUrl) {
      setMetaTag('property', 'og:url', `${siteUrl}${pathname}`);
    }
  }, [title, description, image, pathname]);

  return null;
}
