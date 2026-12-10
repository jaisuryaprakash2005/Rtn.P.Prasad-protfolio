/** Per-route title, description, canonical and Open Graph tags for client-side navigation. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export type Seo = { title: string; description: string; url: string; ogTitle?: string; ogDescription?: string; ogType?: string; image?: string };

export function applySeo(seo: Seo) {
  document.title = seo.title;
  setMeta('name', 'description', seo.description);
  setMeta('property', 'og:title', seo.ogTitle ?? seo.title);
  setMeta('property', 'og:description', seo.ogDescription ?? seo.description);
  setMeta('property', 'og:url', seo.url);
  if (seo.ogType) setMeta('property', 'og:type', seo.ogType);
  if (seo.image) setMeta('property', 'og:image', seo.image);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = seo.url;
}
