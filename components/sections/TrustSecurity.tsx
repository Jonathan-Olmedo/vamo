"use client";

import { SectionTag } from "@/components/SectionTag";
import svgPaths from "@/lib/svg-paths";
import { useT } from "@/components/i18n/useT";

function TrustItem({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex gap-3 md:gap-4 items-center shrink-0">
      {icon}
      <div className="flex flex-col gap-1 md:gap-2 items-start text-[#1e2f59]">
        <p className="font-semibold text-base md:text-lg">{title}</p>
        <p className="font-normal opacity-70 text-sm md:text-base">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function TrustSecurity() {
  const { t, get } = useT();
  const items =
    (get("trustSecurity.items") as
      | { title: string; subtitle: string }[]
      | undefined) ?? [];

  return (
    <div className="bg-[#e1f2bd] w-full min-h-[652px] flex flex-col justify-center">
      <div className="flex flex-col items-center size-full">
        <div className="flex flex-col gap-12 md:gap-16 lg:gap-[100px] items-center p-6 md:p-12 lg:p-[120px] relative w-full">
          {/* Header */}
          <div className="flex flex-col gap-4 md:gap-5 items-center relative shrink-0 w-full">
            <SectionTag text={t("trustSecurity.tag")} variant="dark" />
            <h2 className="font-semibold text-2xl md:text-4xl lg:text-[48px] text-[#1e2f59] text-center tracking-tight">
              {t("trustSecurity.title")}
            </h2>
            <div className="font-medium text-sm md:text-base lg:text-lg text-[#1e2f59] text-center">
              <p className="mb-0">
                {t("trustSecurity.bodyLine1")}
              </p>
              <p>
                {t("trustSecurity.bodyLine2")}
              </p>
            </div>
          </div>

          {/* Trust Items */}
          <div className="bg-white relative rounded-2xl shrink-0 w-full">
            <div className="flex items-center justify-center size-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-[120px] items-center justify-center p-6 md:p-10 lg:p-[40px] relative w-full">
                <TrustItem
                  icon={
                    <div
                      className="relative shrink-0 size-7 md:size-8"
                      aria-hidden="true"
                    >
                      <svg
                        className="absolute block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 32 32"
                      >
                        <path
                          clipRule="evenodd"
                          d={svgPaths.p2a7a4c80}
                          fill="#1E2F59"
                          fillRule="evenodd"
                        />
                      </svg>
                    </div>
                  }
                  title={items[0]?.title ?? "Bank-Grade Security"}
                  subtitle={items[0]?.subtitle ?? "256-bit encryption"}
                />
                <TrustItem
                  icon={
                    <div
                      className="overflow-clip relative shrink-0 size-7 md:size-8"
                      aria-hidden="true"
                    >
                      <div className="absolute inset-[4.17%_16.67%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 21.3333 29.3333"
                        >
                          <path
                            clipRule="evenodd"
                            d={svgPaths.p42b1700}
                            fill="#1E2F59"
                            fillRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  }
                  title={items[1]?.title ?? "FDIC-Insured"}
                  subtitle={items[1]?.subtitle ?? "Up to $250,000"}
                />
                <TrustItem
                  icon={
                    <div
                      className="overflow-clip relative shrink-0 size-7 md:size-8"
                      aria-hidden="true"
                    >
                      <div className="absolute inset-[4.36%_0_3.05%_4.17%]">
                        <svg
                          className="absolute block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 30.6667 29.6294"
                        >
                          <path
                            clipRule="evenodd"
                            d={svgPaths.pdfac1a0}
                            fill="#1E2F59"
                            fillRule="evenodd"
                          />
                          <path
                            clipRule="evenodd"
                            d={svgPaths.p31026c00}
                            fill="#1E2F59"
                            fillRule="evenodd"
                          />
                          <path
                            clipRule="evenodd"
                            d={svgPaths.p29d80bc0}
                            fill="#1E2F59"
                            fillRule="evenodd"
                          />
                          <path d={svgPaths.pcc7a000} fill="#1E2F59" />
                        </svg>
                      </div>
                    </div>
                  }
                  title={items[2]?.title ?? "Real-time Monitoring"}
                  subtitle={items[2]?.subtitle ?? "Instant fraud alerts"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
