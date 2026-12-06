import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import siteConfig from '../../config/siteConfig';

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
    const fullTitle = title ? `${title} | ${siteConfig.siteName}` : siteConfig.defaultTitle;
    document.title = fullTitle;

    const metaDesc = description || siteConfig.defaultDescription;
    setMetaTag('name', 'description', metaDesc);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', metaDesc);

    if (image) {
      setMetaTag('property', 'og:image', image);
    }

    if (siteConfig.siteUrl) {
      setMetaTag('property', 'og:url', `${siteConfig.siteUrl}${pathname}`);
    }
  }, [title, description, image, pathname]);

  return null;
}
