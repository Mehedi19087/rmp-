
import { useEffect, useState, useRef } from "react";
import Link from "@/components/common/Link";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  ChevronDown,
  Home,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "./SocialIcons";
import { useNews } from "@/components/news/NewsProvider";
import { Brand } from "./NewsElements";
import BreakingTicker from "./BreakingTicker";
import { navigationItems } from "@/lib/navigation";

const DEFAULT_VISIBLE_NAV_ITEMS = 8;

export default function Header({ english = false }) {
  const { categories, articles, dateLabel, bengaliDateLabel } = useNews();
  const navItems = navigationItems(categories);
  const [visibleCount, setVisibleCount] = useState(
    Math.min(DEFAULT_VISIBLE_NAV_ITEMS, navItems.length)
  );
  const visibleNavItems = navItems.slice(0, visibleCount);
  const moreNavItems = navItems.slice(visibleCount);
  const [panel, setPanel] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const closeRef = useRef(null);
  const moreRef = useRef(null);
  const navMainRef = useRef(null);
  const measureRef = useRef(null);

  useEffect(() => {
    const computeVisible = () => {
      const container = navMainRef.current;
      const measure = measureRef.current;
      if (!container || !measure) return;

      const totalWidth = container.clientWidth;
      if (totalWidth <= 0) return;

      const homeWidth = 48;
      const moreButtonReserve = 88;
      const gap = 2;
      const itemEls = Array.from(measure.children);
      if (itemEls.length === 0) return;

      const widths = itemEls.map((el) => Math.ceil(el.getBoundingClientRect().width));
      const allItemsWidth =
        homeWidth + widths.reduce((sum, w) => sum + w + gap, 0);

      if (allItemsWidth <= totalWidth) {
        setVisibleCount(navItems.length);
        return;
      }

      const budget = Math.max(0, totalWidth - homeWidth - moreButtonReserve);
      let used = 0;
      let count = 0;
      for (const w of widths) {
        if (used + w + gap > budget) break;
        used += w + gap;
        count += 1;
      }
      setVisibleCount(Math.max(1, count));
    };

    computeVisible();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(computeVisible)
        : null;
    if (observer && navMainRef.current) {
      observer.observe(navMainRef.current);
    }
    window.addEventListener("resize", computeVisible);
    if (document.fonts?.ready) {
      document.fonts.ready.then(computeVisible).catch(() => {});
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", computeVisible);
    };
  }, [navItems.length]);

  const isNavItemActive = (item) =>
    pathname === item.href ||
    (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
  const isMoreActive = moreNavItems.some(isNavItemActive);

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setDarkMode(isDark);
  }, []);

  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    const theme = next ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("rmp-theme", theme);
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }

  useEffect(() => {
    if (!panel) return;
    const previous = document.activeElement;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const keys = (e) => {
      if (e.key === "Escape") setPanel(null);
      if (e.key === "Tab") {
        const els = [
          ...document.querySelectorAll(
            ".header-panel button,.header-panel a,.header-panel input"
          ),
        ].filter((el) => el.offsetParent !== null);
        const first = els[0];
        const last = els.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keys);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", keys);
      previous?.focus();
    };
  }, [panel]);

  const results = query.trim()
    ? articles
        .filter((n) =>
          `${n.title} ${n.subtitle || ""}`
            .toLowerCase()
            .includes(query.toLowerCase())
        )
        .slice(0, 5)
    : [];

  function submit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setPanel(null);
    navigate(`/archive?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <>
      <header className="rmp-site-header">
        {/* Masthead — Date Left, Centered RMP Logo, Circular Icons Right */}
        <div className="rmp-masthead">
          <div className="site-width rmp-masthead-inner">
            <div className="rmp-masthead-date">
              {dateLabel && (
                <span className="rmp-date-gregorian">{dateLabel}</span>
              )}
              {bengaliDateLabel && (
                <span className="rmp-date-bengali">{bengaliDateLabel}</span>
              )}
            </div>

            <div className="rmp-masthead-brand">
              <Brand english={english} />
            </div>

            <div className="rmp-masthead-socials">
              <a
                href="https://www.facebook.com/raj.metro.police"
                target="_blank"
                rel="noreferrer"
                className="rmp-circle-btn"
                aria-label="RMP Facebook"
                title="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="rmp-circle-btn"
                aria-label="RMP YouTube"
                title="YouTube"
              >
                <YoutubeIcon size={16} />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="rmp-circle-btn"
                aria-label="RMP Instagram"
                title="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <Link
                href="/archive-calendar"
                className="rmp-circle-btn"
                aria-label="আর্কাইভ ক্যালেন্ডার"
                title="আর্কাইভ ক্যালেন্ডার"
              >
                <Calendar size={17} />
              </Link>
            </div>
          </div>
        </div>

        {/* Sticky Primary Navigation — RMP Police Navy */}
        <nav className="rmp-nav-bar" aria-label="প্রধান নেভিগেশন">
          <div className="site-width rmp-nav-inner">
            <div className="rmp-nav-main" ref={navMainRef}>
              <div className="rmp-nav-measure" ref={measureRef} aria-hidden="true">
                {navItems.map((item) => (
                  <span key={item.href} className="rmp-nav-link">
                    {item.label}
                  </span>
                ))}
              </div>
              <div className="rmp-nav-scroll">
                <Link
                  href="/"
                  className={`rmp-nav-home ${pathname === "/" ? "is-active" : ""}`}
                  aria-label="প্রথম পাতা"
                  title="প্রথম পাতা"
                >
                  <Home size={20} className="shrink-0" />
                </Link>

                {visibleNavItems.map((item) => {
                  const active = isNavItemActive(item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rmp-nav-link ${active ? "is-active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {moreNavItems.length > 0 && (
                <div className="rmp-nav-more" ref={moreRef}>
                  <button
                    type="button"
                    className={`rmp-nav-link rmp-nav-more-btn ${moreOpen || isMoreActive ? "is-active" : ""}`}
                    onClick={() => setMoreOpen((prev) => !prev)}
                    aria-expanded={moreOpen}
                    aria-haspopup="menu"
                  >
                    <span>আরও</span>
                    <ChevronDown
                      size={16}
                      className={`rmp-nav-more-chevron ${moreOpen ? "is-open" : ""}`}
                    />
                  </button>

                  {moreOpen && (
                    <div className="rmp-nav-dropdown" role="menu" aria-label="আরও বিভাগ">
                      {moreNavItems.map((item) => {
                        const active = isNavItemActive(item);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setMoreOpen(false)}
                            className={`rmp-nav-dropdown-item ${active ? "is-active" : ""}`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="rmp-nav-actions">
              <button
                type="button"
                className="rmp-nav-icon-btn"
                onClick={toggleTheme}
                aria-label={darkMode ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন"}
                title={darkMode ? "লাইট মোড" : "ডার্ক মোড"}
                aria-pressed={darkMode}
              >
                {darkMode ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <button
                type="button"
                className="rmp-nav-icon-btn"
                onClick={() => setPanel("search")}
                aria-label="সংবাদ খুঁজুন"
                title="সংবাদ খুঁজুন"
              >
                <Search size={19} />
              </button>

              <button
                type="button"
                className="rmp-nav-icon-btn"
                onClick={() => setPanel("menu")}
                aria-label="মেনু খুলুন"
                title="সব বিভাগ"
              >
                <Menu size={21} />
              </button>
            </div>
          </div>
        </nav>

        {/* Contained Latest News Ticker */}
        <BreakingTicker />
      </header>

      {/* Slide-over Menu / Search Drawer */}
      {panel && (
        <div
          className="rmp-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPanel(null);
          }}
        >
          <div
            className="header-panel rmp-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={panel === "search" ? "সংবাদ খুঁজুন" : "সব বিভাগ"}
          >
            <div className="rmp-drawer-head">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/rmp-emblem.gif"
                  alt=""
                  width={26}
                  height={26}
                  className="rounded-full"
                />
                <strong>{panel === "search" ? "সংবাদ খুঁজুন" : "RMP বিভাগসমূহ"}</strong>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setPanel(null)}
                className="rmp-drawer-close"
                aria-label="বন্ধ করুন"
              >
                <X size={20} />
              </button>
            </div>

            <div className="rmp-drawer-body">
              <form onSubmit={submit} className="rmp-drawer-search">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="শিরোনাম বা বিষয় লিখুন..."
                  autoFocus={panel === "search"}
                />
                <button type="submit">খুঁজুন</button>
              </form>

              {results.length > 0 && (
                <div className="rmp-drawer-results">
                  <p className="rmp-drawer-label">দ্রুত ফলাফল</p>
                  {results.map((r) => (
                    <Link
                      key={r.id}
                      href={`/news/${r.id}`}
                      onClick={() => setPanel(null)}
                      className="rmp-drawer-result-item"
                    >
                      <span>{r.title}</span>
                    </Link>
                  ))}
                </div>
              )}

              {panel === "menu" && (
                <>
                  <p className="rmp-drawer-label">সংবাদ বিভাগ</p>
                  <div className="rmp-drawer-grid">
                    <Link
                      href="/"
                      onClick={() => setPanel(null)}
                      className="rmp-drawer-link"
                    >
                      প্রথম পাতা
                    </Link>
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setPanel(null)}
                        className="rmp-drawer-link"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <p className="rmp-drawer-label mt-6">অন্যান্য পাতা</p>
                  <div className="rmp-drawer-grid">
                    <Link href="/photostory" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      ফটো গ্যালারী
                    </Link>
                    <Link href="/tube" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      ভিডিও গ্যালারী
                    </Link>
                    <Link href="/archive-calendar" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      আর্কাইভ ক্যালেন্ডার
                    </Link>
                    <Link href="/archive" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      সব সংবাদ
                    </Link>
                    <Link href="/about" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      আমাদের সম্পর্কে
                    </Link>
                    <Link href="/admin/login" onClick={() => setPanel(null)} className="rmp-drawer-link">
                      অ্যাডমিন লগইন
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
