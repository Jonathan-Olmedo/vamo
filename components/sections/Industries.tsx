"use client";

import Image from "next/image";
import { SectionTag } from "@/components/SectionTag";
import svgPaths from "@/lib/svg-paths";
import { useT } from "@/components/i18n/useT";

function IndustryCard({
  icon,
  label,
  className,
}: {
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`h-[140px] md:h-[160px] relative rounded-2xl border border-[#e1f2bd] ${className ?? ""}`}
    >
      <div className="flex flex-col items-start justify-between px-4 md:px-6 py-4 md:py-5 relative size-full">
        {icon}
        <p className="font-medium text-sm md:text-base lg:text-lg text-[#e1f2bd]">
          {label}
        </p>
      </div>
    </div>
  );
}

export function Industries() {
  const { t } = useT();

  return (
    <div className="relative w-full min-h-[673px] flex flex-col justify-center overflow-clip">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        <div className="absolute border-[#1e2f59] border-solid border-t inset-0" />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center size-full relative z-10">
        <div className="flex flex-col gap-12 md:gap-16 lg:gap-[100px] items-center justify-center p-6 md:p-12 lg:p-[120px] relative w-full">
          {/* Header */}
          <div className="flex flex-col gap-4 md:gap-5 items-center relative shrink-0 w-full">
            <SectionTag text={t("industries.tag")} variant="light" />
            <h2 className="font-semibold text-2xl md:text-4xl lg:text-[48px] text-center text-white tracking-tight">
              <span className="block">{t("industries.titleLine1")}</span>
              <span className="block">{t("industries.titleLine2")}</span>
            </h2>
          </div>

          {/* Industry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5 w-full max-w-6xl">
            <IndustryCard
              label={t("industries.cards.hospitality")}
              icon={
                <div
                  className="relative shrink-0 size-8 md:size-10"
                  aria-hidden="true"
                >
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 40 40"
                  >
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p2a44b900}
                      fill="#E1F2BD"
                      fillRule="evenodd"
                    />
                  </svg>
                </div>
              }
            />
            <IndustryCard
              label={t("industries.cards.agriculture")}
              icon={
                <div
                  className="overflow-clip relative shrink-0 size-8 md:size-10"
                  aria-hidden="true"
                >
                  <div className="absolute inset-[5.34%_5.21%_5.33%_5.21%]">
                    <svg
                      className="absolute block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 35.8336 35.7287"
                    >
                      <path
                        clipRule="evenodd"
                        d={svgPaths.p214bd800}
                        fill="#E1F2BD"
                        fillRule="evenodd"
                      />
                      <path
                        clipRule="evenodd"
                        d={svgPaths.p22c74980}
                        fill="#E1F2BD"
                        fillRule="evenodd"
                      />
                      <path
                        clipRule="evenodd"
                        d={svgPaths.p1831a0a0}
                        fill="#E1F2BD"
                        fillRule="evenodd"
                      />
                      <path
                        clipRule="evenodd"
                        d={svgPaths.p8141b00}
                        fill="#E1F2BD"
                        fillRule="evenodd"
                      />
                      <path
                        clipRule="evenodd"
                        d={svgPaths.p3ca49840}
                        fill="#E1F2BD"
                        fillRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              }
            />
            <IndustryCard
              label={t("industries.cards.construction")}
              icon={
                <div
                  className="relative shrink-0 size-8 md:size-10"
                  aria-hidden="true"
                >
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 40 40"
                  >
                    <path d={svgPaths.p3a7b0380} fill="#E1F2BD" />
                    <path d={svgPaths.p2b3a8500} fill="#E1F2BD" />
                    <path d={svgPaths.p3bc4f40} fill="#E1F2BD" />
                    <path d={svgPaths.p1fd08340} fill="#E1F2BD" />
                  </svg>
                </div>
              }
            />
            <IndustryCard
              label={t("industries.cards.logistics")}
              icon={
                <div
                  className="relative shrink-0 size-8 md:size-10"
                  aria-hidden="true"
                >
                  <svg
                    className="absolute block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 40 40"
                  >
                    <path d={svgPaths.p3a369500} fill="#E1F2BD" />
                    <path d={svgPaths.pee23200} fill="#E1F2BD" />
                    <path d={svgPaths.p3978f900} fill="#E1F2BD" />
                  </svg>
                </div>
              }
            />
            <IndustryCard
              label={t("industries.cards.services")}
              className="col-span-2 md:col-span-1 justify-self-center w-full max-w-[calc(50%-0.375rem)] md:max-w-none"
              icon={
                <div
                  className="relative shrink-0 size-8 md:size-10"
                  aria-hidden="true"
                >
                  <Image
                    src="/images/service2logo.png"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="40px"
                  />
                </div>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
