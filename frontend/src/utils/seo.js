/**
 * Updates document title and SEO meta tags dynamically per route.
 */
export function updatePageMeta({ title, description, image }) {
  const fullTitle = title ? `${title} | DevFolio` : 'DevFolio | Web Dev Blog & Portfolio';
  document.title = fullTitle;

  if (description) {
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:description', description);
  }
  if (image) {
    setMetaTag('property', 'og:image', image);
  }
  setMetaTag('property', 'og:title', fullTitle);
}

function setMetaTag(attrName, attrValue, content) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}
