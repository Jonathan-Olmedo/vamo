"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/components/i18n/useT";
import {
  COOKIE_CONSENT_STORAGE_KEY,
  type CookieConsentValue,
  disableHubSpotTracking,
  enableHubSpotTracking,
} from "@/components/hubspot";

/**
 * Fired (e.g. from a "Cookie settings" footer link) to reopen the banner so a
 * visitor can change or withdraw a previous decision — GDPR requires
 * withdrawing consent to be as easy as granting it.
 */
export const OPEN_COOKIE_SETTINGS_EVENT = "vamo:open-cookie-settings";

/**
 * Cookie consent banner for HubSpot analytics.
 *
 * The HubSpot embed itself lives in the root layout (always present in page
 * source before </body> so HubSpot installation checks pass). This banner
 * toggles HubSpot's doNotTrack API so analytics cookies are only active after
 * explicit Accept.
 */
export function CookieConsent() {
  const { t } = useT();
  const [consent, setConsent] = useState<CookieConsentValue | null>(null);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (stored === "accepted" || stored === "declined") {
        setConsent(stored);
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode) — treat as undecided.
    }
  }, []);

  // Allow visitors to reopen the banner to change/withdraw their choice.
  useEffect(() => {
    const reopen = () => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      try {
        window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      } catch {
        // Ignore; resetting state below still reopens the banner this session.
      }
      disableHubSpotTracking();
      setConsent(null);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  const decide = (value: CookieConsentValue) => {
    const elementToRestore = previousFocusRef.current;
    setConsent(value);
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
    } catch {
      // Ignore write failures; the banner simply reappears next visit.
    }
    if (value === "accepted") {
      enableHubSpotTracking();
    } else {
      disableHubSpotTracking();
    }

    window.requestAnimationFrame(() => {
      elementToRestore?.focus();
      previousFocusRef.current = null;
    });
  };

  const showBanner = mounted && consent === null;

  useEffect(() => {
    if (!showBanner) return;

    if (!previousFocusRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }

    const frameId = window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [showBanner]);

  if (!showBanner) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
      aria-live="polite"
      aria-label={t("cookieConsent.title")}
      aria-describedby="cookie-consent-message"
      className="fixed bottom-0 left-0 right-0 z-[100] px-4 pb-4 focus:outline-none md:px-6 md:pb-6"
    >
      <div className="mx-auto max-w-[1100px] rounded-2xl bg-white shadow-[0_8px_40px_rgba(30,47,89,0.18)] border border-[#1e2f59]/10 p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        <p
          id="cookie-consent-message"
          className="text-[14px] leading-[1.6] text-[#1e2f59]/90 flex-1"
        >
          {t("cookieConsent.message")}{" "}
          <Link
            href="/privacy-policy"
            className="underline font-medium text-[#1e2f59] hover:text-[#6ea503] whitespace-nowrap"
          >
            {t("cookieConsent.privacyLink")}
          </Link>
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => decide("declined")}
            className="px-5 py-2.5 rounded-full text-[14px] font-medium text-[#1e2f59] border border-[#1e2f59]/25 hover:bg-[#1e2f59]/5 transition-colors"
          >
            {t("cookieConsent.decline")}
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="px-5 py-2.5 rounded-full text-[14px] font-medium bg-[#95d904] text-[#1e2f59] hover:bg-[#86c603] transition-colors"
          >
            {t("cookieConsent.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
