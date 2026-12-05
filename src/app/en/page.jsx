import PageMetadata from "@/components/common/PageMetadata";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import NewsState from "@/components/news/NewsState";

export default function English() {
  return (
    <>
      <PageMetadata title="English edition | RMP Online News" />
      <Header english />
      <main className="site-width journal-category" lang="en">
        <div className="journal-page-heading">
          <h1>English edition</h1>
        </div>
        <p className="edition-note">
          English reports are not available yet. Read the latest Rajshahi Metropolitan Police news in Bengali.
        </p>
        <NewsState title="বাংলা সংস্করণে সর্বশেষ সংবাদ পড়ুন" />
      </main>
      <Footer />
    </>
  );
}
