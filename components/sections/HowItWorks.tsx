"use client";

import Image from "next/image";
import { SectionTag } from "@/components/SectionTag";
import { useT } from "@/components/i18n/useT";

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="backdrop-blur-[25px] bg-white/20 flex-1 min-w-0 relative rounded-[10px] p-6 md:p-8 lg:min-h-[280px]">
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left justify-start lg:justify-between h-full gap-6 lg:gap-16">
        <div className="bg-[#95d904] flex items-center justify-center rounded-md shrink-0 size-10 md:size-11 lg:size-[44px] mx-auto lg:mx-0">
          <p className="font-semibold text-base md:text-lg text-[#1e2f59]">
            {number}
          </p>
        </div>
        <div className="flex flex-col gap-2 md:gap-[10px] items-start w-full">
          <h3 className="font-semibold text-lg md:text-xl text-white leading-tight w-full">
            {title}
          </h3>
          <p className="font-medium text-sm md:text-base text-white/80 leading-relaxed w-full">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const { t, get } = useT();
  const steps =
    (get("howItWorks.steps") as
      | { number: string; title: string; description: string }[]
      | undefined) ?? [];

  return (
    <div className="relative w-full min-h-[795px] flex flex-col justify-center">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/money-transfer.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute bg-[rgba(0,0,0,0.5)] inset-0" />
      </div>

      {/* Content */}
      <div className="flex items-center size-full relative z-10">
        <div className="flex items-center px-6 md:px-12 lg:px-[120px] py-16 md:py-24 lg:py-[160px] relative w-full">
          <div className="flex flex-col gap-16 md:gap-20 lg:gap-24 items-start justify-center relative w-full">
            {/* Header */}
            <div className="flex flex-col gap-4 md:gap-5 items-center lg:items-start text-center lg:text-left relative shrink-0 w-full">
              <SectionTag text={t("howItWorks.tag")} variant="light" />
              <div className="font-semibold text-2xl md:text-4xl lg:text-[48px] text-white tracking-tight">
                <p className="mb-0">{t("howItWorks.title")}</p>
              </div>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch w-full">
              {steps.map((s) => (
                <StepCard
                  key={s.number}
                  number={s.number}
                  title={s.title}
                  description={s.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
