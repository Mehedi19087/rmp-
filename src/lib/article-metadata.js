import { plainParagraphs } from "./news-format.js";

const siteName = "RMP Online News";
const siteOrigin = "https://news.rmp.gov.bd";

export function getArticleMetadata(article, id) {
  return {
    title: `${article.title} | ${siteName}`,
    description: plainParagraphs(article.subtitle).join(" ").slice(0, 200) ||
      "রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল",
    articleUrl: `${siteOrigin}/news/${encodeURIComponent(article.id || id)}`,
    imageUrl: article.image || `${siteOrigin}/images/rmp-logo.png`,
    imageAlt: article.image ? article.title : siteName,
  };
}

export function articleMetaTags({ title, description, articleUrl, imageUrl, imageAlt }) {
  const openGraph = {
    title,
    description,
    url: articleUrl,
    site_name: siteName,
    type: "article",
    image: imageUrl,
    "image:alt": imageAlt,
  };
  const twitter = { card: "summary_large_image", title, description, image: imageUrl, "image:alt": imageAlt };

  return [
    ...Object.entries(openGraph).map(([key, content]) => ({ property: `og:${key}`, content })),
    ...Object.entries(twitter).map(([key, content]) => ({ name: `twitter:${key}`, content })),
  ];
}
