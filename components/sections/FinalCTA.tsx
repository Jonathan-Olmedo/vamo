"use client";

import Image from "next/image";
import { useContactModal } from "@/components/ContactModalProvider";
import { useT } from "@/components/i18n/useT";

export function FinalCTA() {
  const { openModal } = useContactModal();
  const { t } = useT();

  return (
    <div className="h-[600px] min-h-[400px] relative shrink-0 w-full flex flex-col">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/final-cta.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute bg-[rgba(0,0,0,0.35)] inset-0" />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] flex-1 relative z-10">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-[60px] items-center justify-center px-6 md:px-12 lg:px-[120px] relative size-full">
          {/* Text */}
          <div className="flex flex-col gap-3 md:gap-4 items-center text-[#f2f2f2] text-center max-w-3xl">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-[48px] leading-tight">
              {t("finalCta.title")}
            </h2>
            <div className="font-medium text-sm md:text-base lg:text-lg leading-relaxed">
              <p className="mb-0">
                {t("finalCta.bodyLine1")}
              </p>
              <p>
                {t("finalCta.bodyLine2")}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center relative shrink-0">
            <button
              className="flex h-12 md:h-[60px] items-center justify-center px-6 md:px-[30px] py-2 md:py-3 rounded-full bg-gradient-to-t from-[#65a603] to-[#e1f2bd] text-[#1e2f59] text-sm md:text-base font-medium hover:opacity-90 transition-all w-full md:w-auto"
              onClick={() => openModal("worker")}
            >
              {t("finalCta.ctaWorker")}
            </button>
            <button
              className="flex h-12 md:h-[60px] items-center justify-center px-6 md:px-[30px] py-2 md:py-3 rounded-full border-2 border-[#f2f2f2] text-[#f2f2f2] text-sm md:text-base font-medium hover:bg-white/10 transition-all w-full md:w-auto"
              onClick={() => openModal("employer")}
            >
              {t("finalCta.ctaEmployer")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
