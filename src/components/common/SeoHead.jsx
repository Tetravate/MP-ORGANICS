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

function setCanonicalLink(url) {
  if (!url) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export default function SeoHead({
  title,
  description,
  image,
  exactTitle = false,
  noindex = false,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? exactTitle
        ? title
        : `${title} | ${siteConfig.siteName}`
      : siteConfig.defaultTitle;
    document.title = fullTitle;

    const metaDesc = description || siteConfig.defaultDescription;
    setMetaTag('name', 'description', metaDesc);
    setMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', metaDesc);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', metaDesc);

    const resolvedImage =
      image && siteConfig.siteUrl && image.startsWith('/')
        ? `${siteConfig.siteUrl}${image}`
        : image;

    if (resolvedImage) {
      setMetaTag('property', 'og:image', resolvedImage);
      setMetaTag('name', 'twitter:image', resolvedImage);
    }

    if (siteConfig.siteUrl) {
      const canonicalUrl = `${siteConfig.siteUrl}${pathname}`;
      setMetaTag('property', 'og:url', canonicalUrl);
      setCanonicalLink(canonicalUrl);
    }
  }, [title, description, image, pathname, exactTitle, noindex]);

  return null;
}
