
import Link from "@/components/common/Link";
import { ShieldCheck, PhoneCall, Globe } from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";
import { Brand } from "./NewsElements";
import { categoryHref } from "@/lib/navigation";
import {
  FacebookIcon,
  YoutubeIcon,
  TwitterIcon,
} from "./SocialIcons";

const EDITORIAL_BOARD = [
  {
    role: "প্রধান পৃষ্ঠপোষক",
    name: "মোহাম্মদ ফয়েজুল কবির, পিপিএম",
    title: "পুলিশ কমিশনার (ডিআইজি)",
    org: "রাজশাহী মেট্রোপলিটন পুলিশ",
    featured: true,
  },
  {
    role: "সম্পাদক",
    name: "মো: গাজিউর রহমান, পিপিএম",
    title: "উপ-পুলিশ কমিশনার, এসআরইউ (চলতি দায়িত্বে)",
    extra: "অতিরিক্ত দায়িত্বে - এডিসি মিডিয়া",
    org: "রাজশাহী মেট্রোপলিটন পুলিশ",
  },
  {
    role: "বার্তা সম্পাদক",
    name: "মিডিয়া সেল",
    title: "জনসংযোগ ও মিডিয়া শাখা",
    org: "রাজশাহী মেট্রোপলিটন পুলিশ",
  },
];

export default function Footer() {
  const { categories, editorialBoard } = useNews();
  const members = editorialBoard && editorialBoard.length > 0 ? editorialBoard : EDITORIAL_BOARD;

  return (
    <footer className="rmp-footer">
      {/* Official RMP Editorial Leadership Band */}
      <div className="rmp-footer-leadership">
        <div className="site-width">
          <div className="rmp-footer-leadership-head">
            <ShieldCheck size={20} className="text-[#5eead4] shrink-0" />
            <span>সম্পাদনা পরিষদ — রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি)</span>
          </div>

          <div className="rmp-editorial-grid">
            {members.map((member) => (
              <div
                key={member.id || `${member.role}-${member.name}`}
                className={`rmp-editorial-card ${member.featured ? "is-featured" : ""}`}
              >
                <span className="rmp-editorial-role">{member.role}</span>
                <h3>{member.name}</h3>
                <p>{member.title}</p>
                {member.extra && <p className="rmp-editorial-extra">{member.extra}</p>}
                <p className="rmp-editorial-org">{member.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Navigation & Info */}
      <div className="rmp-footer-main">
        <div className="site-width">
          <div className="rmp-footer-top">
            <div className="rmp-footer-brand-box">
              <div className="rmp-footer-logo-wrap">
                <Brand imgClassName="h-12 w-auto object-contain" />
              </div>
              <p className="rmp-footer-desc">
                রাজশাহী মেট্রোপলিটন পুলিশ (আরএমপি)-এর অফিসিয়াল অনলাইন নিউজ পোর্টাল।
                মহানগরীর আইন-শৃঙ্খলা, জনসচেতনতা, ট্রাফিক আপডেট, প্রেস বিজ্ঞপ্তি ও
                গুরুত্বপূর্ণ সংবাদ দ্রুত ও নির্ভুলভাবে প্রকাশ করাই আমাদের লক্ষ্য।
              </p>
              <div className="rmp-footer-hotline">
                <PhoneCall size={16} className="text-[#5eead4] shrink-0" />
                <span>জাতীয় জরুরি সেবা: <strong>৯৯৯</strong></span>
              </div>
            </div>

            <div className="rmp-footer-categories-wrap">
              <h4>সংবাদ বিভাগসমূহ</h4>
              <nav className="rmp-footer-categories" aria-label="ফুটার বিভাগ">
                {categories.map((c) => (
                  <Link key={c.slug} href={categoryHref(c.slug)}>
                    {c.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="rmp-footer-bottom">
            <nav className="rmp-footer-links" aria-label="প্রয়োজনীয় লিংক">
              <a href="https://police.gov.bd" target="_blank" rel="noreferrer">
                বাংলাদেশ পুলিশ
              </a>
              <a href="https://gd.police.gov.bd" target="_blank" rel="noreferrer">
                অনলাইন জিডি
              </a>
              <a href="https://pcc.police.gov.bd" target="_blank" rel="noreferrer">
                পুলিশ ক্লিয়ারেন্স সার্টিফিকেট
              </a>
              <Link href="/about">আমাদের সম্পর্কে</Link>
              <Link href="/contact">যোগাযোগ</Link>
              <Link href="/photostory">ফটো গ্যালারী</Link>
              <Link href="/tube">ভিডিও গ্যালারী</Link>
              <Link href="/archive-calendar">আর্কাইভ</Link>
              <Link href="/newstoday">আজকের সংবাদ</Link>
              <Link href="/privacy">গোপনীয়তা নীতি</Link>
              <Link href="/terms">ব্যবহারের শর্তাবলি</Link>
            </nav>

            <div className="rmp-footer-social">
              <a
                href="https://www.facebook.com/raj.metro.police"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <TwitterIcon size={16} />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <YoutubeIcon size={17} />
              </a>
              <a
                href="https://rmp.gov.bd"
                target="_blank"
                rel="noreferrer"
                aria-label="RMP Main Portal"
                title="rmp.gov.bd"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>

          <div className="rmp-footer-copyright">
            <p>© ২০২৬ রাজশাহী মেট্রোপলিটন পুলিশ (RMP Online News Portal)। সর্বস্বত্ব সংরক্ষিত।</p>
            <p className="rmp-footer-sub">অফিসিয়াল অনলাইন নিউজ পোর্টাল • রাজশাহী, বাংলাদেশ</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
