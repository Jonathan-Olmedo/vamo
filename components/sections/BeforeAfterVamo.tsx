"use client";

import { useState } from "react";
import { SectionTag } from "@/components/SectionTag";
import { useT } from "@/components/i18n/useT";

const rows = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="2" />
        <line x1="2" y1="9" x2="22" y2="9" />
        <line x1="7" y1="15" x2="10" y2="15" />
      </svg>
    ),
    category: "Getting Paid",
    before: {
      title: "Paper Checks are expensive",
      description: "Lose 4%–25% of your paycheck just to cash it.",
    },
    after: {
      title: "Get Paid Directly to Your VAMO Bank Account",
      description: "Fast, secure direct deposit — plus mobile deposits. FDIC-insured.",
    },
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="16" y2="17" />
      </svg>
    ),
    category: "Paying Bills",
    before: {
      title: "Paying Bills is difficult",
      description: "Money orders, long lines, and extra fees.",
    },
    after: {
      title: "Pay Bills Easily",
      description: "Pay bills electronically — instantly, no money orders.",
    },
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    category: "Using Money",
    before: {
      title: "Carrying Cash is risky",
      description: "Lost or stolen cash is gone.",
    },
    after: {
      title: "Your VAMO Card",
      description: "Use anywhere Mastercard® is accepted. Surcharge-free ATMs in network. Fraud protected.",
    },
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
    category: "Sending Money",
    before: {
      title: "Sending Money is expensive and slow",
      description: "High fees and delays sending money to family.",
    },
    after: {
      title: "Share with Family",
      description: "Transfer money instantly through the app — worldwide. Add up to 4 family cards.",
    },
  },
];

function MobileRow({ row, id }: { row: typeof rows[0]; id: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useT();

  const buttonId = `comparison-button-${id}`;
  const panelId = `comparison-panel-${id}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <button
        id={buttonId}
        type="button"
        className="w-full flex items-center justify-between px-4 py-4 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <div className="flex items-center gap-3">
          <span className="text-slate-400 shrink-0">{row.icon}</span>
          <span className="font-bold text-sm text-[#1e2f59]">{row.category}</span>
        </div>
        <svg
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          aria-hidden="true"
          focusable="false"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="border-t border-[#f0f1f3]"
      >
        <div className="px-4 py-4 border-b border-[#f0f1f3] bg-red-50/40">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-50 border border-red-200 text-red-500 text-[10px] font-bold">✕</span>
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">{t("beforeAfter.beforeLabel")}</span>
          </div>
          <p className="text-sm font-semibold text-slate-800">{row.before.title}</p>
          <p className="mt-1 text-sm text-slate-500 leading-relaxed">{row.before.description}</p>
        </div>
        <div className="px-4 py-4 bg-green-50/40">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#65a603] text-white text-[10px] font-bold">✓</span>
            <span className="text-xs font-bold text-[#65a603] uppercase tracking-widest">{t("beforeAfter.afterLabel")}</span>
          </div>
          <p className="text-sm font-semibold text-[#65a603]">{row.after.title}</p>
          <p className="mt-1 text-sm text-slate-500 leading-relaxed">{row.after.description}</p>
        </div>
      </div>
    </div>
  );
}

export function BeforeAfterVamo() {
  const { t, get } = useT();
  const localizedRows =
    (get("beforeAfter.rows") as
      | {
          category: string;
          before: { title: string; description: string };
          after: { title: string; description: string };
        }[]
      | undefined) ?? [];
  const mergedRows = rows.map((row, i) => {
    const loc = localizedRows[i];
    if (!loc) return row;
    return {
      ...row,
      category: loc.category ?? row.category,
      before: {
        ...row.before,
        title: loc.before?.title ?? row.before.title,
        description: loc.before?.description ?? row.before.description,
      },
      after: {
        ...row.after,
        title: loc.after?.title ?? row.after.title,
        description: loc.after?.description ?? row.after.description,
      },
    };
  });

  return (
    <div className="bg-[#f5f6f8] w-full">
      <div className="w-full max-w-[1100px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <SectionTag text={t("beforeAfter.tag")} variant="dark" />
          <h2 className="font-bold text-3xl md:text-5xl text-[#0f1f3d] tracking-tight">
            {t("beforeAfter.title")}
          </h2>
          <p className="text-slate-500 text-base md:text-lg">
            {t("beforeAfter.subtitle")}
          </p>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block">
          {/* Column headers */}
          <div className="grid grid-cols-[220px_1fr_1fr] bg-[#f0f1f3] rounded-full mb-4">
            <div />
            <div className="flex items-center gap-2 px-5 py-3">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border-2 border-red-400 text-red-500 text-[10px] font-bold leading-none">✕</span>
              <span className="font-bold text-xs tracking-widest text-red-500 uppercase">{t("beforeAfter.beforeLabel")}</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-3">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#65a603] text-white text-[10px] font-bold leading-none">✓</span>
              <span className="font-bold text-xs tracking-widest text-[#65a603] uppercase">{t("beforeAfter.afterLabel")}</span>
            </div>
          </div>

          {/* Rows */}
          <div className="flex flex-col gap-3">
            {mergedRows.map((row, i) => {
              return (
              <div key={i} className="bg-white rounded-2xl shadow-sm grid grid-cols-[220px_1fr_1fr] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-5 text-[#1e2f59] font-semibold text-sm border-r border-[#f0f1f3]">
                  <span className="text-slate-400 shrink-0">{row.icon}</span>
                  <span>{row.category}</span>
                </div>
                <div className="px-5 py-5 border-r border-[#f0f1f3]">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 border border-red-200 text-red-500 text-xs font-bold">✕</span>
                    <div>
                      <p className="font-bold text-sm text-slate-800">{row.before.title}</p>
                      <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{row.before.description}</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#65a603] text-white text-xs font-bold">✓</span>
                    <div>
                      <p className="font-bold text-sm text-[#65a603]">{row.after.title}</p>
                      <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{row.after.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="md:hidden flex flex-col gap-3">
          {mergedRows.map((row, i) => (
            <MobileRow key={i} row={row} id={`before-after-${i}`} />
          ))}
        </div>

      </div>
    </div>
  );
}
