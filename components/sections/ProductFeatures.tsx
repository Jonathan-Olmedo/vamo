"use client";

import Image from "next/image";
import { SectionTag } from "@/components/SectionTag";
import svgPaths from "@/lib/svg-paths";
import { useT } from "@/components/i18n/useT";

function FeatureCard({
  title,
  description,
  label,
  icon,
  image,
  imageAlt,
  imagePosition = "right",
  imageFit = "cover",
  imageRotate = false,
}: {
  title: string;
  description: string;
  label: string;
  icon: React.ReactNode;
  image: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  imageFit?: "cover" | "contain";
  imageRotate?: boolean;
}) {
  const textContent = (
    <div className="flex-1 min-w-0 bg-cover bg-center p-6 md:p-8 lg:p-10 rounded-2xl relative overflow-hidden border border-white/10 shadow-[0_1px_0_rgba(255,255,255,0.08)] h-full">
      <Image
        src="/images/card-background.png"
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col gap-6 md:gap-10 justify-between h-full">
        <div className="flex items-start justify-between">
          {icon}
          <p
            className="text-xs md:text-sm lg:text-lg text-[#e1f2bd] uppercase"
            style={{ fontWeight: 700 }}
          >
            {label}
          </p>
        </div>
        <div className="flex flex-col gap-2 md:gap-[10px]">
          <h3
            className="text-xl md:text-2xl lg:text-[32px] text-white leading-tight"
            style={{ fontWeight: 600 }}
          >
            {title}
          </h3>
          <p
            className="text-sm md:text-base lg:text-lg text-white/70 leading-relaxed"
            style={{ fontWeight: 500 }}
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );

  const imageContent = (
    <div className={`flex-1 min-w-0 rounded-2xl relative overflow-hidden min-h-[280px] md:min-h-[350px] lg:min-h-0 border border-slate-200/60 shadow-[0_1px_0_rgba(15,23,42,0.06)] h-full${imageFit === "contain" ? " bg-[#0d2a4a] flex items-center justify-center" : ""}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        className={`${imageFit === "contain" ? "object-contain" : "object-cover"}${imageRotate ? " -rotate-90 scale-110" : ""}`}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full items-stretch lg:min-h-[420px]"
    >
      <div className={`${imagePosition === "left" ? "lg:order-1 order-1" : "lg:order-2 order-1"} h-full`}>
        {imageContent}
      </div>
      <div className={`${imagePosition === "left" ? "lg:order-2 order-2" : "lg:order-1 order-2"} h-full`}>
        {textContent}
      </div>
    </div>
  );
}

export function ProductFeatures() {
  const { t, get } = useT();
  const localized =
    (get("productFeatures.features") as
      | { label: string; title: string; description: string; imageAlt: string }[]
      | undefined) ?? [];

  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 items-center justify-center px-6 md:px-12 lg:px-[120px] py-16 md:py-24 lg:py-[140px] relative w-full max-w-[1440px] mx-auto">
          {/* Header */}
          <div className="flex flex-col gap-4 md:gap-5 items-center relative shrink-0 w-full">
            <SectionTag text={t("productFeatures.tag")} variant="dark" />
            <h2
              className="text-2xl md:text-4xl lg:text-[48px] text-[#1e2f59] text-center tracking-tight"
              style={{ fontWeight: 600 }}
            >
              {t("productFeatures.title")}
            </h2>
            <p
              className="text-base md:text-lg text-[#1e2f59] text-center max-w-3xl"
              style={{ fontWeight: 500 }}
            >
              {t("productFeatures.intro1")}
            </p>
            <p
              className="text-base md:text-lg text-[#1e2f59] text-center max-w-3xl"
              style={{ fontWeight: 500 }}
            >
              {t("productFeatures.intro2")}
            </p>

            <p
              className="text-base md:text-lg text-[#1e2f59] text-center max-w-3xl"
              style={{ fontWeight: 500 }}
            >
              {t("productFeatures.intro3")}
            </p>
            <p
              className="text-xs md:text-sm text-[#1e2f59]/50 text-center max-w-3xl italic"
              style={{ fontWeight: 400 }}
            >
              {t("productFeatures.source")}
            </p>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-8 items-start relative shrink-0 w-full">

            {/* 1. Family Wallet */}
            <FeatureCard
              title={localized[0]?.title ?? "Add up to 4 cards for family members."}
              description={localized[0]?.description ?? "Move money between cards instantly. Use anywhere in the world or online."}
              label={localized[0]?.label ?? "Family Wallet"}
              image="/images/family-wallet.png"
              imageAlt={localized[0]?.imageAlt ?? "Family wallet - one paycheck covers your whole family"}
              imagePosition="right"
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
                    <path d={svgPaths.p3e57f4c0} fill="#95D904" />
                    <path d={svgPaths.p8418880} fill="#95D904" />
                    <path d={svgPaths.p277e1700} fill="#95D904" />
                    <path d={svgPaths.p2abd8c00} fill="#95D904" />
                    <path d={svgPaths.p26ba0f00} fill="#95D904" />
                    <path d={svgPaths.p34ea8900} fill="#95D904" />
                  </svg>
                </div>
              }
            />

            {/* 2. Money Transfer */}
            <FeatureCard
              title={localized[1]?.title ?? "Send money home instantly for $1.99."}
              description={localized[1]?.description ?? "No hidden fees. Just $1.99 per transfer, even internationally."}
              label={localized[1]?.label ?? "Money Transfer"}
              image="/images/phone_with_image.jpg"
              imageAlt={localized[1]?.imageAlt ?? "Flat-fee remittances - send money home for $1.99"}
              imagePosition="left"
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
                    <path clipRule="evenodd" d={svgPaths.p34f94900} fill="#95D904" fillRule="evenodd" />
                  </svg>
                </div>
              }
            />

            {/* 3. Get Paid Directly */}
            <FeatureCard
              title={localized[2]?.title ?? "No fees. No waiting."}
              description={localized[2]?.description ?? "Your employer direct deposits your wages into your VAMO bank account. No paper checks. No check cashing lines."}
              label={localized[2]?.label ?? "Get Paid Directly"}
              image="/images/get-paid-directly.png"
              imageAlt={localized[2]?.imageAlt ?? "Direct wage access - get paid without fees"}
              imagePosition="right"
              icon={
                <div className="overflow-clip relative shrink-0 size-12 md:size-16 lg:size-[69px]">
                  <div className="absolute inset-[6.25%]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.3751 60.3751">
                      <path d={svgPaths.p3d7fa500} fill="#95D904" />
                      <path d={svgPaths.p23410200} fill="#95D904" />
                    </svg>
                  </div>
                </div>
              }
            />

            {/* 4. Online Purchases */}
            <FeatureCard
              title={localized[3]?.title ?? "Pay anywhere online or in apps"}
              description={localized[3]?.description ?? "Amazon, Uber, DoorDash, and more with your VAMO card."}
              label={localized[3]?.label ?? "Online & In-App Purchases"}
              image="/images/card_latest-removebg-preview.png"
              imageAlt={localized[3]?.imageAlt ?? "Online purchases - pay online with your Vamo card"}
              imagePosition="left"
              imageFit="contain"
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <Image src="/images/grocery-store-1.png" alt="online purchases icon" fill className="object-contain" />
                </div>
              }
            />

            {/* 5. Pay Your Bills */}
            <FeatureCard
              title={localized[4]?.title ?? "Pay your bills. Instantly."}
              description={localized[4]?.description ?? "Pay bills from your VAMO account — instantly, in the app or online. No more money orders."}
              label={localized[4]?.label ?? "Pay Your Bills"}
              image="/images/online-purchases.png"
              imageAlt={localized[4]?.imageAlt ?? "Bill pay - manage finances in one place"}
              imagePosition="right"
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
                    <path d={svgPaths.p2ba85d80} fill="#95D904" />
                  </svg>
                </div>
              }
            />

            {/* 6. Mobile Check Deposit */}
            <FeatureCard
              title={localized[5]?.title ?? "Get paid for other jobs."}
              description={localized[5]?.description ?? "Deposit checks directly into your Vamo account using your mobile device."}
              label={localized[5]?.label ?? "Mobile Check Deposit"}
              image="/images/image2.png"
              imageAlt={localized[5]?.imageAlt ?? "Mobile check deposit - deposit checks by phone"}
              imagePosition="left"
              imageFit="contain"
              imageRotate={true}
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <Image src="/images/tap-to-pay-1.png" alt="mobile check deposit icon" fill className="object-contain" />
                </div>
              }
            />

            {/* 7. 100% Fraud Protection */}
            <FeatureCard
              title={localized[6]?.title ?? "You are protected"}
              description={localized[6]?.description ?? "Your Vamo card is protected against all unauthorized purchases, fraud, and accidental loss. Every time. Everywhere."}
              label={localized[6]?.label ?? "100% Fraud Protection"}
              image="/images/fraud-protection.png"
              imageAlt={localized[6]?.imageAlt ?? "Fraud protection - secure controls and alerts"}
              imagePosition="right"
              icon={
                <div className="relative shrink-0 size-12 md:size-14 lg:size-[60px]">
                  <svg className="absolute block size-full" fill="none" viewBox="0 0 60 60" aria-hidden="true">
                    <path d="M30 6c9 6 16 6 20 7v18c0 15-11 22-20 25C21 53 10 46 10 31V13c4-1 11-1 20-7Z" fill="#95D904" opacity="0.95" />
                    <path d="M22 30.5l5 5 12-13" stroke="#1E2F59" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              }
            />

          </div>
        </div>
      </div>
    </div>
  );
}
