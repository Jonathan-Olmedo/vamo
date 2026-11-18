"use client";

import { SectionTag } from "@/components/SectionTag";
import { useT } from "@/components/i18n/useT";

function StepIcon({ label }: { label: string }) {
  return (
    <div
      className="size-10 rounded-xl bg-[#95d904]/15 border border-[#95d904]/25 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <span className="text-[#1e2f59] font-semibold text-sm">{label}</span>
    </div>
  );
}

function LifeStep({
  iconLabel,
  title,
  description,
}: {
  iconLabel: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200/70 shadow-[0_1px_0_rgba(15,23,42,0.06)] p-6 md:p-7 h-full">
      <div className="flex items-start gap-4">
        <StepIcon label={iconLabel} />
        <div className="min-w-0">
          <h3 className="font-semibold text-lg md:text-xl text-[#0f172a] leading-tight">
            {title}
          </h3>
          <p className="mt-2 font-medium text-sm md:text-base text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function DayInTheLife() {
  const { t, get } = useT();
  const steps =
    (get("dayInTheLife.steps") as
      | { iconLabel: string; title: string; description: string }[]
      | undefined) ?? [];

  return (
    <div className="bg-[#0b1220] relative shrink-0 w-full overflow-hidden">
      {/* Subtle premium gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(800px 400px at 20% 20%, rgba(149,217,4,0.18), transparent 55%), radial-gradient(900px 500px at 80% 0%, rgba(225,242,189,0.10), transparent 60%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center size-full">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[120px] py-16 md:py-20 lg:py-[100px]">
          <div className="flex flex-col gap-10 md:gap-12">
            <div className="max-w-3xl">
              <SectionTag text={t("dayInTheLife.tag")} variant="light" />
              <h2 className="mt-4 font-semibold text-2xl md:text-4xl lg:text-[44px] text-white tracking-tight">
                {t("dayInTheLife.title")}
              </h2>
              <p className="mt-4 font-medium text-sm md:text-base lg:text-lg text-white/75 leading-relaxed">
                {t("dayInTheLife.body")}
              </p>
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
              {steps.map((s) => (
                <LifeStep
                  key={s.iconLabel}
                  iconLabel={s.iconLabel}
                  title={s.title}
                  description={s.description}
                />
              ))}
            </div>

            <div className="pt-2">
              <p className="font-medium text-xs md:text-sm text-white/60">
                {t("dayInTheLife.footnote")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

