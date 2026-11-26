"use client";

import { useT } from "@/components/i18n/useT";

export function SkipLink() {
  const { t } = useT();

  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-[200] -translate-y-[200%] rounded-full bg-white px-5 py-3 font-semibold text-[#1e2f59] shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-4 focus:ring-[#95d904]"
    >
      {t("accessibility.skipToContent")}
    </a>
  );
}
