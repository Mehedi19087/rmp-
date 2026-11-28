const specialPages = {
  latest: "/archive",
  newstoday: "/newstoday",
  photostory: "/photostory",
  tube: "/tube",
  archive: "/archive-calendar",
  contact: "/contact",
};

export const DEFAULT_RMP_CATEGORIES = [
  { id: 1, name: "আজকের সংবাদ", slug: "newstoday", subcategories: [] },
  { id: 2, name: "জাতীয়", slug: "national", subcategories: [] },
  { id: 3, name: "পুলিশ", slug: "police", subcategories: [] },
  { id: 4, name: "অপরাধ", slug: "crime", subcategories: [] },
  { id: 5, name: "আন্তর্জাতিক", slug: "international", subcategories: [] },
  { id: 6, name: "খেলাধুলা", slug: "sports", subcategories: [] },
  { id: 7, name: "তথ্য প্রযুক্তি", slug: "tech", subcategories: [] },
  { id: 8, name: "ট্রাফিক কর্ণার", slug: "traffic-corner", subcategories: [] },
  { id: 9, name: "লষ্ট এন্ড ফাউন্ড", slug: "lost-and-found", subcategories: [] },
  { id: 10, name: "সাহিত্য ও সংস্কৃতি", slug: "literature-culture", subcategories: [] },
  { id: 11, name: "দরপত্র বিজ্ঞপ্তি", slug: "tender-notice", subcategories: [] },
  { id: 12, name: "যোগাযোগ", slug: "contact", subcategories: [] },
  { id: 13, name: "প্রেস বিজ্ঞপ্তি", slug: "press-release", subcategories: [] },
  { id: 14, name: "রাজশাহীর খবর", slug: "rajshahi-news", subcategories: [] },
];

export const categoryOrder = [
  "newstoday",
  "national",
  "bangladesh",
  "police",
  "crime",
  "rajshahi-news",
  "press-release",
  "traffic-corner",
  "lost-and-found",
  "international",
  "world",
  "sports",
  "sport",
  "tech",
  "literature-culture",
  "culture",
  "tender-notice",
  "contact",
  "latest",
  "photostory",
  "tube",
  "archive",
];

export function categoryHref(slug) {
  return specialPages[slug] || `/category/${encodeURIComponent(slug)}`;
}

export function navigationItems(categories) {
  const source = categories && categories.length > 0 ? categories : DEFAULT_RMP_CATEGORIES;
  return source.map((category) => ({
    label: category.name,
    href: categoryHref(category.slug),
    slug: category.slug,
  }));
}

export function isHomeCategory(slug) {
  return ![...Object.keys(specialPages)].includes(slug);
}
