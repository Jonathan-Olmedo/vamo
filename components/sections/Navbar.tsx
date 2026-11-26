"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useT } from "@/components/i18n/useT";

export function Navbar() {
  const { setLang } = useLanguage();
  const { lang, t } = useT();
  const pathname = usePathname();
  // On the home page the navbar overlays the dark hero; elsewhere (e.g. the
  // privacy policy page) the page is light, so we render a solid bar and point
  // the section links back to the home page anchors.
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t("nav.product"), href: "#product" },
    { label: t("nav.howItWorks"), href: "#how-it-works" },
    { label: t("nav.employers"), href: "#employers" },
    { label: t("nav.workers"), href: "#built-for-you" },
    { label: t("nav.security"), href: "#security" },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      let current = "";

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 100) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !mobileMenuRef.current) return;

    const menu = mobileMenuRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusableElements = () => {
      const menuElements = Array.from(
        menu.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((element) => element.offsetParent !== null);

      return mobileMenuButtonRef.current
        ? [mobileMenuButtonRef.current, ...menuElements]
        : menuElements;
    };

    const frameId = window.requestAnimationFrame(() => {
      menu.querySelector<HTMLElement>(focusableSelector)?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      } else if (!focusableElements.includes(activeElement as HTMLElement)) {
        event.preventDefault();
        (focusableElements[1] ?? firstElement).focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleClick = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Section links scroll on the home page; on other pages they navigate to the
  // home page anchor instead (e.g. "#product" -> "/#product").
  const sectionHref = (href: string) => (isHome ? href : `/${href}`);

  // Use a stable className for SSR to avoid hydration mismatch.
  // Off the home page there is no dark hero to overlay, so keep the bar solid.
  const navBgClass = !isHome
    ? "bg-[rgba(0,0,0,0.8)] backdrop-blur-[15px]"
    : mounted
    ? isScrolled
      ? "bg-[rgba(0,0,0,0.8)] backdrop-blur-[15px]"
      : "bg-[rgba(0,0,0,0.4)] backdrop-blur-[15px] lg:bg-transparent lg:backdrop-blur-none"
    : "bg-[rgba(0,0,0,0.4)] backdrop-blur-[15px] lg:bg-transparent lg:backdrop-blur-none";

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 w-full"
      role="navigation"
      aria-label={t("accessibility.mainNavigation")}
    >
      <div
        className={`content-stretch flex items-center justify-between px-4 md:px-12 lg:px-[80px] h-[72px] md:h-[80px] w-full transition-all duration-500 ${navBgClass}`}
      >
        {/* Logo */}
        <a
          href={isHome ? "#hero" : "/"}
          onClick={(e) => {
            if (!isHome) return;
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="h-[44px] relative shrink-0 w-[121px]"
          aria-label={
            isHome
              ? t("accessibility.scrollToTop")
              : t("accessibility.goToHome")
          }
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/images/vamo-logo.png"
              alt="Vamo Logo"
              width={121}
              height={120}
              className="absolute h-[272.3%] left-0 max-w-none top-[-73.65%] w-full"
              priority
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex content-stretch gap-[32px] items-center leading-[normal] relative shrink-0 text-[16px] font-medium text-white whitespace-nowrap">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={sectionHref(link.href)}
              onClick={(e) => {
                if (!isHome) return;
                e.preventDefault();
                handleClick(link.href);
              }}
              className={`relative shrink-0 transition-colors pb-1 ${
                activeSection === link.href.replace("#", "")
                  ? "text-[#95d904]"
                  : "text-white hover:text-[#e1f2bd]"
              }`}
            >
              {link.label}
              {activeSection === link.href.replace("#", "") && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#95d904] rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Desktop Language Toggle */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                lang === "en"
                  ? "bg-white text-[#1e2f59]"
                  : "text-white hover:bg-white/10"
              }`}
              aria-pressed={lang === "en"}
            >
              {t("nav.language.en")}
            </button>
            <button
              type="button"
              onClick={() => setLang("es")}
              className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                lang === "es"
                  ? "bg-white text-[#1e2f59]"
                  : "text-white hover:bg-white/10"
              }`}
              aria-pressed={lang === "es"}
            >
              {t("nav.language.es")}
            </button>
            <button
              type="button"
              onClick={() => setLang("pt")}
              className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                lang === "pt"
                  ? "bg-white text-[#1e2f59]"
                  : "text-white hover:bg-white/10"
              }`}
              aria-pressed={lang === "pt"}
            >
              {t("nav.language.pt")}
            </button>
          </div>
        </div>

        {/* Desktop CTA */}
        <a
          href={sectionHref("#cta")}
          onClick={(e) => {
            if (!isHome) return;
            e.preventDefault();
            handleClick("#cta");
          }}
          className="hidden lg:flex bg-white content-stretch items-center px-[24px] py-[12px] relative rounded-[994px] shrink-0 hover:bg-[#e1f2bd] transition-all font-medium"
        >
          <p className="leading-[normal] relative shrink-0 text-[#1e2f59] text-[16px] whitespace-nowrap">
            {t("nav.getStarted")}
          </p>
        </a>

        {/* Mobile Menu Button */}
        <button
          ref={mobileMenuButtonRef}
          type="button"
          className="lg:hidden text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center relative z-10 cursor-pointer"
          onClick={toggleMenu}
          aria-label={
            menuOpen
              ? t("accessibility.closeMenu")
              : t("accessibility.openMenu")
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-menu"
        >
          <svg
            className="w-6 h-6 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        id="mobile-navigation-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`lg:hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-[calc(100dvh-72px)] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.95)",
          WebkitBackdropFilter: "blur(15px)",
          backdropFilter: "blur(15px)",
        }}
      >
        <div className="flex flex-col gap-1 px-6 pb-6 pt-4">
          <div className="pb-4 border-b border-white/10">
            <div className="inline-flex rounded-full border border-white/25 bg-white/10 p-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-2 text-sm rounded-full transition-colors ${
                  lang === "en"
                    ? "bg-white text-[#1e2f59]"
                    : "text-white hover:bg-white/10"
                }`}
                aria-pressed={lang === "en"}
              >
                {t("nav.language.en")}
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-3 py-2 text-sm rounded-full transition-colors ${
                  lang === "es"
                    ? "bg-white text-[#1e2f59]"
                    : "text-white hover:bg-white/10"
                }`}
                aria-pressed={lang === "es"}
              >
                {t("nav.language.es")}
              </button>
              <button
                type="button"
                onClick={() => setLang("pt")}
                className={`px-3 py-2 text-sm rounded-full transition-colors ${
                  lang === "pt"
                    ? "bg-white text-[#1e2f59]"
                    : "text-white hover:bg-white/10"
                }`}
                aria-pressed={lang === "pt"}
              >
                {t("nav.language.pt")}
              </button>
            </div>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={sectionHref(link.href)}
              onClick={(e) => {
                if (!isHome) {
                  setMenuOpen(false);
                  return;
                }
                e.preventDefault();
                handleClick(link.href);
              }}
              className={`py-4 text-left font-medium transition-colors border-b border-white/10 ${
                activeSection === link.href.replace("#", "")
                  ? "text-[#95d904]"
                  : "text-white hover:text-[#e1f2bd]"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={sectionHref("#cta")}
            onClick={(e) => {
              if (!isHome) {
                setMenuOpen(false);
                return;
              }
              e.preventDefault();
              handleClick("#cta");
            }}
            className="bg-white text-[#1e2f59] px-6 py-4 rounded-full mt-6 text-center font-medium hover:bg-[#e1f2bd] transition-all"
          >
            {t("nav.getStarted")}
          </a>
        </div>
      </div>
    </nav>
  );
}
