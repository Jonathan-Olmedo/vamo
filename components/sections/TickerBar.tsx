"use client";

import svgPaths from "@/lib/svg-paths";
import { useT } from "@/components/i18n/useT";

function CheckIcon() {
  return (
    <div className="relative shrink-0 size-5 md:size-6" aria-hidden="true">
      <svg
        className="absolute block size-full"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path d={svgPaths.p217bb200} fill="#1E2F59" />
      </svg>
    </div>
  );
}

function TickerItem({ text }: { text: string }) {
  return (
    <div className="flex gap-2 md:gap-[10px] items-center shrink-0">
      <CheckIcon />
      <p className="font-medium text-[#1e2f59] text-sm md:text-base whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

export function TickerBar() {
  const { get } = useT();
  const items = (get("tickerBar.items") as string[] | undefined) ?? [];

  return (
    <div className="bg-[#e1f2bd] relative shrink-0 w-full overflow-hidden">
      <div className="flex items-center size-full">
        <div className="flex gap-4 md:gap-6 items-center px-6 md:px-12 lg:px-[120px] py-3 md:py-[18px] relative w-full overflow-hidden">
          <div className="flex gap-4 md:gap-6 items-center animate-scroll-left">
            {[...items, ...items].map((item, index) => (
              <TickerItem key={index} text={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
