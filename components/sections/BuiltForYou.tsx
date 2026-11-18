"use client";

import Image from "next/image";
import { useT } from "@/components/i18n/useT";

export function BuiltForYou() {
  const { t, lang } = useT();

  return (
    <div className="w-full h-[700px] min-h-[500px] relative shrink-0 overflow-hidden">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/built-for-you.png"
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content — centered vertically & horizontally */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-6 md:px-12 py-16">
        <div className="flex flex-col items-center text-center gap-5 max-w-3xl">

          {/* Tag */}
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/70">
            <span className="text-white text-xs font-bold uppercase tracking-widest">
              {t("builtForYou.tag")}
            </span>
          </div>

          {/* Heading */}
          <h2
            className={`font-bold text-white leading-tight tracking-tight ${
              lang === "es"
                ? "text-2xl md:text-3xl lg:text-[40px]"
                : "text-3xl md:text-5xl"
            }`}
          >
            {t("builtForYou.title")}
          </h2>

          {/* Body */}
          <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl">
            {t("builtForYou.body")}
          </p>

        </div>
      </div>
    </div>
  );
}
