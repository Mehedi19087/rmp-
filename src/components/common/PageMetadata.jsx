import { useEffect } from "react";

export default function PageMetadata({ title, description, articleUrl, imageUrl, imageAlt }) {
  useEffect(() => {
    const originalTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const originalDescription = descriptionTag.content;
    const tags = [];

    document.title = title;
    if (description) descriptionTag.content = description;

    if (articleUrl) {
      const openGraph = {
        title,
        description,
        url: articleUrl,
        site_name: "RMP Online News",
        type: "article",
        image: imageUrl,
        "image:secure_url": imageUrl,
        "image:width": "1200",
        "image:height": "650",
        "image:alt": imageAlt,
        "image:type": "image/jpeg",
      };
      const twitter = { card: "summary_large_image", title, description, image: imageUrl };

      for (const [prefix, values, attribute] of [
        ["og", openGraph, "property"],
        ["twitter", twitter, "name"],
      ]) {
        for (const [name, content] of Object.entries(values)) {
          const tag = document.createElement("meta");
          tag.setAttribute(attribute, `${prefix}:${name}`);
          tag.content = content;
          tags.push(tag);
        }
      }

      const canonical = document.createElement("link");
      canonical.rel = "canonical";
      canonical.href = articleUrl;
      tags.push(canonical);
      document.head.append(...tags);
    }

    return () => {
      document.title = originalTitle;
      descriptionTag.content = originalDescription;
      tags.forEach((tag) => tag.remove());
    };
  }, [title, description, articleUrl, imageUrl, imageAlt]);

  return null;
}
