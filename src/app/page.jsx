import Link from "@/components/common/Link";
import { Camera, PlayCircle } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { useNews } from "@/components/news/NewsProvider";
import EditorialStory from "@/components/news/EditorialStory";
import NewsSidebar from "@/components/news/NewsSidebar";
import NewsState from "@/components/news/NewsState";
import { isHomeCategory } from "@/lib/navigation";

export default function Home() {
  const { articles, categories, articlesLoading, error } = useNews();
  const homeCategories = categories
    .filter((c) => isHomeCategory(c.slug))
    .map((category) => ({
      category,
      stories: articles.filter((a) => a.category === category.slug).slice(0, 5),
    }))
    .filter(({ stories }) => stories.length > 0);
  const lead = articles.find((a) => a.image) || articles[0];
  const rest = articles.filter((a) => a.id !== lead?.id);
  const useCompactMiddle = rest.length > 0 && rest.length <= 4;
  const gridStories = useCompactMiddle ? [] : rest.slice(0, 6);
  const leadFollowups = useCompactMiddle ? [] : rest.slice(6, 8);

  return (
    <>
      <Header />
      <AdSlot />
      <main className="site-width journal-home">
        <h1 className="sr-only">
          RMP Online News — রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল
        </h1>

        {error && <NewsState error />}
        {articlesLoading && <NewsState loading />}
        {!articlesLoading && !error && !articles.length && (
          <NewsState
            title="রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল"
            description="ব্যাকএন্ডে সংবাদ যুক্ত ও প্রকাশিত হলে এখানে সর্বশেষ খবর দেখতে পাবেন।"
          />
        )}

        <div className="journal-home-layout">
          <div>
            {articles.length > 0 && (
              <div className="journal-front">
                <div className="journal-front-lead">
                  <EditorialStory story={lead} variant="lead" summary priority />
                  {leadFollowups.map((a) => (
                    <EditorialStory key={a.id} story={a} variant="horizontal" />
                  ))}
                </div>
                {useCompactMiddle ? (
                  <div className="journal-front-stack">
                    {rest.map((a) => (
                      <EditorialStory key={a.id} story={a} variant="horizontal" />
                    ))}
                  </div>
                ) : gridStories.length > 0 ? (
                  <div className="journal-front-grid">
                    {gridStories.map((a) => (
                      <EditorialStory key={a.id} story={a} />
                    ))}
                  </div>
                ) : null}
              </div>
            )}

            {homeCategories.map(({ category, stories }) => (
              <section
                key={category.slug}
                id={`section-${category.slug}`}
                className="journal-section"
                data-category={category.slug}
              >
                <div className="journal-section-heading">
                  <h2>
                    <Link href={`/category/${category.slug}`}>
                      {category.name} <span>›</span>
                    </Link>
                  </h2>
                  <Link href={`/category/${category.slug}`}>
                    সব খবর <span>→</span>
                  </Link>
                </div>
                <div
                  className={`journal-section-grid${
                    stories.length === 1
                      ? " journal-section-single"
                      : stories.length === 2
                      ? " journal-section-pair"
                      : ""
                  }`}
                >
                  <EditorialStory story={stories[0]} variant="feature" summary />
                  {stories.length > 1 && (
                    <div className="journal-section-rest">
                      {stories.slice(1).map((a) => (
                        <EditorialStory
                          key={a.id}
                          story={a}
                          variant="horizontal"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
          {articles.length > 0 && <NewsSidebar articles={articles} categories={categories} />}
        </div>

        {/* Photo & Video Gallery Highlights */}
        <section className="rmp-media-strip" aria-label="ফটো ও ভিডিও গ্যালারী">
          <Link href="/photostory" className="rmp-media-card">
            <div>
              <span className="rmp-media-card-eyebrow">আরএমপি আর্কাইভ</span>
              <h3>ফটো গ্যালারী</h3>
              <p>
                রাজশাহী মেট্রোপলিটন পুলিশের বিশেষ অভিযান, কর্মসূচি ও গুরুত্বপূর্ণ মুহূর্তের স্থিরচিত্র।
              </p>
            </div>
            <div className="rmp-media-card-icon">
              <Camera size={28} />
            </div>
          </Link>

          <Link href="/tube" className="rmp-media-card is-teal">
            <div>
              <span className="rmp-media-card-eyebrow">আরএমপি মিডিয়া সেল</span>
              <h3>ভিডিও গ্যালারী</h3>
              <p>
                প্রেস ব্রিফিং, সচেতনতামূলক বার্তা এবং রাজশাহী মহানগরীর সাম্প্রতিক ভিডিও প্রতিবেদন।
              </p>
            </div>
            <div className="rmp-media-card-icon">
              <PlayCircle size={28} />
            </div>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
