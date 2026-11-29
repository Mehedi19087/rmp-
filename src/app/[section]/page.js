import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { getEditorialBoard } from "@/lib/news";
import { notFound } from "next/navigation";

const pages = {
  about: {
    title: "আমাদের সম্পর্কে",
    paragraphs: [
      "রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি) অনলাইন নিউজ পোর্টাল মহানগরীর আইন-শৃঙ্খলা, পুলিশের কার্যক্রম, জনসচেতনতা, ট্রাফিক আপডেট, প্রেস বিজ্ঞপ্তি এবং জাতীয় ও আন্তর্জাতিক সংবাদ প্রকাশের একটি অফিসিয়াল ডিজিটাল মাধ্যম।",
      "প্রধান পৃষ্ঠপোষক: মোহাম্মদ ফয়েজুল কবির, পিপিএম — পুলিশ কমিশনার (ডিআইজি), রাজশাহী মেট্রোপলিটন পুলিশ।",
      "সম্পাদক: মো: গাজিউর রহমান, পিপিএম — উপ-পুলিশ কমিশনার, এসআরইউ (চলতি দায়িত্বে), অতিরিক্ত দায়িত্বে - এডিসি মিডিয়া, রাজশাহী মেট্রোপলিটন পুলিশ।",
      "বার্তা সম্পাদক: মিডিয়া সেল, রাজশাহী মেট্রোপলিটন পুলিশ।",
    ],
  },
  contact: {
    title: "যোগাযোগ",
    paragraphs: [
      "মিডিয়া সেল, রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি), রাজশাহী, বাংলাদেশ।",
      "জরুরি পুলিশি সেবার জন্য জাতীয় জরুরি সেবা ৯৯৯ নম্বরে কল করুন।",
      "অফিসিয়াল ওয়েবসাইট: https://rmp.gov.bd এবং https://news.rmp.gov.bd",
    ],
  },
  advertise: {
    title: "বিজ্ঞপ্তি ও দরপত্র",
    paragraphs: [
      "রাজশাহী মেট্রোপলিটন পুলিশের অফিসিয়াল দরপত্র বিজ্ঞপ্তি ও জনস্বার্থমূলক নোটিশগুলো নিয়মিত দরপত্র বিজ্ঞপ্তি ও প্রেস বিজ্ঞপ্তি বিভাগে প্রকাশ করা হয়।",
    ],
  },
  privacy: {
    title: "গোপনীয়তা নীতি",
    paragraphs: [
      "সংবাদ সংরক্ষণ করলে আপনার নির্বাচিত সংবাদের তথ্য এই ব্রাউজারেই রাখা হয়। ব্রাউজারের তথ্য মুছে দিলে সংরক্ষিত তালিকাও মুছে যাবে।",
      "বহিরাগত ছবি, ফন্ট, সামাজিক যোগাযোগমাধ্যমের লিংক ও ভিডিও সেবার নিজস্ব গোপনীয়তা নীতি প্রযোজ্য।",
    ],
  },
  terms: {
    title: "ব্যবহারের শর্তাবলি",
    paragraphs: [
      "এই পোর্টালের সংবাদ, প্রেস বিজ্ঞপ্তি ও নোটিশ পড়ার সময় সংশ্লিষ্ট প্রকাশনার তারিখ এবং সূত্র বিবেচনায় নিন।",
      "রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টালের কোনো লেখা বা ছবি পুনঃপ্রকাশের ক্ষেত্রে যথাযথ সূত্র উল্লেখ করুন।",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  return {
    title: `${pages[section]?.title || "পৃষ্ঠা পাওয়া যায়নি"} | RMP Online News`,
  };
}

export default async function Info({ params }) {
  const { section } = await params;
  const p = pages[section];
  if (!p) notFound();

  let paragraphs = p.paragraphs;
  if (section === "about") {
    const board = await getEditorialBoard();
    if (board.length > 0) {
      paragraphs = [
        p.paragraphs[0],
        ...board.map((m) => {
          const details = [m.title, m.extra, m.org].filter(Boolean).join(", ");
          return `${m.role}: ${m.name}${details ? ` — ${details}` : ""}।`;
        }),
      ];
    }
  }

  return (
    <>
      <Header />
      <AdSlot />
      <main className="site-width info-page journal-category">
        <h1>{p.title}</h1>
        {paragraphs.map((t, idx) => (
          <p key={idx}>{t}</p>
        ))}
      </main>
      <Footer />
    </>
  );
}
