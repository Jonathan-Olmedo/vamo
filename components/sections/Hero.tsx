"use client";

import Image from "next/image";
import { useContactModal } from "@/components/ContactModalProvider";
import { useT } from "@/components/i18n/useT";

export function Hero() {
  const { openModal } = useContactModal();
  const { t, lang } = useT();

  return (
    <div className="flex flex-col min-h-[100dvh] items-start overflow-clip relative shrink-0 w-full">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
      </div>

      {/* Spacer for fixed navbar */}
      <div className="h-16 md:h-20 shrink-0" />

      {/* Hero Content */}
      <div className="flex-1 min-h-px relative w-full z-10 flex items-center">
        <div className="w-full px-6 md:px-12 lg:px-[100px] py-4 sm:py-6 md:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8 w-full">

            {/* Left: Text + CTAs */}
            <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8 items-center lg:items-start text-center lg:text-left text-[#f2f2f2] max-w-xl w-full">
              <h1
                className={`flex flex-col leading-[1.1] ${
                  lang === "es"
                    ? "text-[clamp(2rem,7vw,3rem)] sm:text-3xl md:text-4xl lg:text-[44px]"
                    : "text-3xl sm:text-4xl md:text-6xl lg:text-[72px]"
                }`}
                style={{ fontWeight: 700 }}
              >
                <span className={`block ${lang === "es" ? "" : "whitespace-nowrap"}`}>{t("hero.titleLine1")}</span>
                <span className={`block ${lang === "es" ? "" : "whitespace-nowrap"}`}>{t("hero.titleLine2")}</span>
                <span className={`block ${lang === "es" ? "" : "whitespace-nowrap"}`}>{t("hero.titleLine3")}</span>
              </h1>

              <p
                className="leading-[1.6] text-sm sm:text-base md:text-lg text-[#F2F2F2] max-w-md"
                style={{ fontWeight: 400 }}
              >
                {t("hero.body")}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center lg:justify-start w-full sm:w-auto">
                <button
                  className="flex h-[48px] sm:h-[52px] items-center justify-center px-6 sm:px-7 rounded-full border-2 border-[#e1f2bd] text-[#e1f2bd] text-sm md:text-base hover:bg-[#e1f2bd] hover:text-[#1e2f59] transition-all whitespace-nowrap w-full sm:w-auto"
                  style={{ fontWeight: 500 }}
                  onClick={() => openModal("worker")}
                >
                  {t("hero.ctaWorker")}
                </button>
                <button
                  className="flex h-[48px] sm:h-[52px] items-center justify-center px-6 sm:px-7 rounded-full bg-[#7ec800] text-[#1E2F59] text-sm md:text-base hover:opacity-90 transition-all whitespace-nowrap w-full sm:w-auto"
                  style={{ fontWeight: 500 }}
                  onClick={() => openModal("employer")}
                >
                  {t("hero.ctaEmployer")}
                </button>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative flex-shrink-0 w-[260px] sm:w-[320px] md:w-[400px] lg:w-[520px] mx-auto lg:mx-0">
              <Image
                src="/images/Vamo Debit app for homepage_6.8.26.png"
                alt={t("hero.heroImageAlt")}
                width={1289}
                height={1221}
                className="w-full h-auto drop-shadow-2xl"
                priority
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
