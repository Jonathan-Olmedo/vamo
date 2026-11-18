"use client";

import Image from "next/image";
import { useT } from "@/components/i18n/useT";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/CookieConsent";

type FooterLink = {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div className="flex flex-col gap-3 items-center lg:items-start">
      <p className="font-bold text-sm text-[#1e2f59]">{title}</p>
      {links.map((link, i) => (
        <a
          key={i}
          href={link.href ?? "#"}
          onClick={link.onClick}
          className="text-sm text-[#1e2f59] hover:underline whitespace-nowrap"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  const { t, get } = useT();
  const disclosures = (get("footer.disclosures") as string[] | undefined) ?? [];

  return (
    <footer className="bg-[#f2f2f2] w-full min-h-[700px] flex flex-col">

      {/* Disclosures */}
      <div className="px-6 md:px-16 lg:px-24 pt-12 pb-10">
        <div className="flex flex-col gap-4">
          {disclosures.map((text, i) => (
            <p key={i} className="text-[14px] text-[#1E2F59] leading-[1.7] text-center md:text-left">
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="px-6 md:px-16 lg:px-24 pb-6">

        {/* Logo + tagline left, nav right */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 py-10">

          {/* Brand */}
          <div className="flex flex-col gap-4 max-w-[320px] items-center lg:items-start text-center lg:text-left">
            <div className="h-10 relative w-[110px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Image
                  src="/images/vamo-logo.png"
                  alt="Vamo"
                  width={136}
                  height={133}
                  className="absolute h-[302.55%] left-[-4.13%] max-w-none top-[-84.05%] w-[112.4%]"
                />
              </div>
            </div>
            <p className="text-sm text-[#1e2f59] leading-relaxed font-medium">
              {t("footer.brandTagline")}
            </p>
          </div>

          {/* Nav columns */}
          <nav className="grid grid-cols-3 gap-8 md:gap-12 lg:gap-20 text-center lg:text-left" aria-label="Footer navigation">
            <FooterCol
              title={t("footer.cols.product")}
              links={[
                { label: t("footer.links.howItWorks"), href: "/#how-it-works" },
                { label: t("footer.links.forEmployers"), href: "/#employers" },
                { label: t("footer.links.industries"), href: "/#industries" },
              ]}
            />
            <FooterCol
              title={t("footer.cols.company")}
              links={[
                { label: t("footer.links.aboutUs"), href: "#" },
                { label: t("footer.links.careers"), href: "#" },
                { label: t("footer.links.contact"), href: "#" },
              ]}
            />
            <FooterCol
              title={t("footer.cols.legal")}
              links={[
                { label: t("footer.links.privacyPolicy"), href: "/privacy-policy" },
                { label: t("footer.links.security"), href: "/#security" },
                {
                  label: t("footer.links.cookieSettings"),
                  href: "#",
                  onClick: (e) => {
                    e.preventDefault();
                    window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
                  },
                },
              ]}
            />
          </nav>
        </div>

        {/* Copyright */}
        <p className="text-xs text-[#1e2f59] pb-4 text-center lg:text-left">
          {t("footer.copyright")}
        </p>

      </div>
    </footer>
  );
}
