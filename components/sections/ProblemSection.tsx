"use client";

import Image from "next/image";
import { SectionTag } from "@/components/SectionTag";
import { useT } from "@/components/i18n/useT";

export function ProblemSection() {
  const { t, get, lang } = useT();
  const body = (get("problem.body") as string[] | undefined) ?? [];

  return (
    <div className="relative w-full flex items-center overflow-hidden">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0d3f28 0%, #1a6b45 60%, #2d8f60 100%)" }} />
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/hero-bg.png" alt="" fill className="object-cover" sizes="100vw" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full">

          {/* Left: Image */}
          <div className="flex-shrink-0 flex items-center justify-center w-full lg:w-[45%]">
            <div className="relative w-full h-[250px] md:h-[350px] lg:h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="/images/mobile-checkpoint-deposit.png"
                alt={t("problem.imageAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 45vw"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="flex flex-col gap-4 items-center lg:items-start text-center lg:text-left w-full lg:max-w-xl lg:ml-auto">
            <SectionTag text={t("problem.tag")} variant="light" />
            <h2
              className={`font-bold text-white leading-[1.15] tracking-tight ${
                lang === "es"
                  ? "text-xl md:text-2xl lg:text-[28px]"
                  : "text-2xl md:text-3xl lg:text-[38px]"
              }`}
            >
              {t("problem.titleLine1")}{" "}
              {t("problem.titleLine2")}
            </h2>
            <div className="flex flex-col gap-3 text-sm md:text-base text-white/85 leading-relaxed font-normal">
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
