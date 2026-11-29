import "./globals.css";
import "./news.css";
import NewsProvider from "@/components/news/NewsProvider";
import { getEditorialBoard, getNewsDataset } from "@/lib/news";

export const metadata = {
  metadataBase: new URL("https://news.rmp.gov.bd"),
  title: "RMP Online News | রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল",
  description:
    "রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি) অনলাইন নিউজ পোর্টাল — রাজশাহীর খবর, পুলিশ, অপরাধ, ট্রাফিক কর্ণার, প্রেস বিজ্ঞপ্তি, দরপত্র বিজ্ঞপ্তি ও জাতীয় সংবাদ।",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({ children }) {
  const [data, editorialBoard] = await Promise.all([
    getNewsDataset(),
    getEditorialBoard(),
  ]);
  return (
    <html lang="bn" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("rmp-theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark");document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-[#0f172a]">
        <NewsProvider data={{ ...data, editorialBoard }}>{children}</NewsProvider>
      </body>
    </html>
  );
}
