
import Link from "@/components/common/Link";
import { Zap } from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";

const FALLBACK_TICKER_ITEMS = [
  {
    id: "welcome-1",
    title: "রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি) অনলাইন নিউজ পোর্টালে স্বাগতম — সর্বশেষ সংবাদ ও প্রেস বিজ্ঞপ্তি পেতে সাথেই থাকুন",
    href: "/newstoday",
  },
  {
    id: "welcome-2",
    title: "জরুরি পুলিশি সেবার জন্য জাতীয় জরুরি সেবা ৯৯৯ নম্বরে কল করুন",
    href: "/contact",
  },
  {
    id: "welcome-3",
    title: "ট্রাফিক আইন মেনে চলুন, নিরাপদ রাজশাহী মহানগরী গড়ে তুলতে সহায়তা করুন",
    href: "/category/traffic-corner",
  },
];

export default function BreakingTicker() {
  const { articles } = useNews();

  const items =
    articles.length > 0
      ? articles.slice(0, 8).map((a) => ({
          id: a.id,
          title: a.title,
          href: `/news/${a.id}`,
        }))
      : FALLBACK_TICKER_ITEMS;

  return (
    <div className="rmp-ticker-wrap" role="region" aria-label="সর্বশেষ সংবাদ">
      <div className="site-width">
        <div className="rmp-ticker-box">
          <div className="rmp-ticker-badge">
            <Zap size={15} fill="currentColor" className="shrink-0" />
            <span>সর্বশেষ:</span>
          </div>

          <div className="rmp-ticker-viewport">
            <div className="rmp-ticker-track">
              {[...items, ...items].map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href={item.href}
                  className="rmp-ticker-item"
                  aria-hidden={idx >= items.length ? "true" : undefined}
                  tabIndex={idx >= items.length ? -1 : undefined}
                >
                  <span className="rmp-ticker-dot" aria-hidden="true" />
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
