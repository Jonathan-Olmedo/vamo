"use client";

import Image from "next/image";
import { SectionTag } from "@/components/SectionTag";
import { useContactModal } from "@/components/ContactModalProvider";
import { useT } from "@/components/i18n/useT";

const benefits = [
  {
    image: "/images/employer-benefit-1.png",
    imageAlt: "Paperless and compliant payroll",
    title: "Paperless & Compliant",
    description:
      "Workers get a fully FDIC-insured VAMO bank account, making wage distribution simple and paperless.",
  },
  {
    image: "/images/employer-benefit-2.png",
    imageAlt: "Worker retention tool",
    title: "A Retention Tool",
    description:
      "Better pay access helps employees stay longer. VAMO gives workers the banking tools they need to stay on the job.",
  },
  {
    image: "/images/employer-benefit-3.png",
    imageAlt: "Zero cost to deploy",
    title: "Zero Cost to Deploy",
    description: "No setup fees. No licenses. No cost to your business to get started.",
  },
];

export function ForEmployers() {
  const { openModal } = useContactModal();
  const { t, get } = useT();
  const localizedBenefits =
    (get("forEmployers.benefits") as
      | { imageAlt: string; title: string; description: string }[]
      | undefined) ?? [];

  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="w-full max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16">
          <SectionTag text={t("forEmployers.tag")} variant="dark" />
          <h2 className="font-bold text-3xl md:text-5xl text-[#0f1f3d] tracking-tight leading-tight">
            {t("forEmployers.titleLine1")}
            <br />
            {t("forEmployers.titleLine2")}
          </h2>
          <p className="text-[#1e2f59] text-base md:text-lg max-w-md leading-relaxed">
            {t("forEmployers.body.0")}
            <br />
            {t("forEmployers.body.1")}
          </p>
        </div>

        {/* Benefit cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((b, i) => {
            const loc = localizedBenefits[i];
            const imageAlt = loc?.imageAlt ?? b.imageAlt;
            const title = loc?.title ?? b.title;
            const description = loc?.description ?? b.description;

            return (
            <div key={i} className="flex flex-col gap-5 items-center sm:items-start text-center sm:text-left">
              {/* Icon */}
              <div className="relative w-[120px] h-[120px] shrink-0">
                <Image
                  src={b.image}
                  alt={imageAlt}
                  fill
                  className="object-contain"
                  sizes="120px"
                />
              </div>
              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-lg md:text-xl text-[#0f1f3d]">
                  {title}
                </h3>
                <p className="text-sm md:text-base text-[#1e2f59]/70 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          )})}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button
            className="flex h-[52px] items-center justify-center px-8 rounded-full bg-[#7ec800] text-[#1e2f59] text-base font-semibold hover:opacity-90 transition-all"
            onClick={() => openModal("employer")}
          >
            {t("forEmployers.cta")}
          </button>
        </div>

      </div>
    </div>
  );
}
