import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { ContactModalProvider } from "@/components/ContactModalProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { SkipLink } from "@/components/SkipLink";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vamo — Your Money. No Middlemen. No Hidden Fees.",
  description:
    "Vamo gives Latino workers direct access to their wages — with a card, a wallet, and $1.99 remittances. All through your employer's payroll.",
  keywords: [
    "Vamo",
    "fintech",
    "Latino workers",
    "remittances",
    "payroll card",
    "financial inclusion",
    "wage access",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Vamo — Your Money. No Middlemen. No Hidden Fees.",
    description:
      "Vamo gives Latino workers direct access to their wages — with a card, a wallet, and $1.99 remittances.",
    type: "website",
    locale: "en_US",
    siteName: "Vamo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vamo — Your Money. No Middlemen. No Hidden Fees.",
    description:
      "Vamo gives Latino workers direct access to their wages — with a card, a wallet, and $1.99 remittances.",
  },
};

const HUBSPOT_CONSENT_BOOTSTRAP = `(function(){window._hsq=window._hsq||[];try{if(localStorage.getItem("vamo-cookie-consent")!=="accepted"){window._hsq.push(["doNotTrack"]);}}catch(e){window._hsq.push(["doNotTrack"]);}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <SkipLink />
          <ContactModalProvider>{children}</ContactModalProvider>
          <CookieConsent />
        </LanguageProvider>
        {/*
          HubSpot on every page (portal 148842935, EU js-eu1).
          beforeInteractive keeps both snippets in the initial HTML (so HubSpot
          installation checks find 148842935.js) and runs the consent bootstrap
          before the loader. CookieConsent toggles tracking after Accept/Decline.
        */}
        <Script
          id="hs-consent-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: HUBSPOT_CONSENT_BOOTSTRAP }}
        />
        {/* Start of HubSpot Embed Code */}
        <Script
          id="hs-script-loader"
          strategy="beforeInteractive"
          src="https://js-eu1.hs-scripts.com/148842935.js"
        />
        {/* End of HubSpot Embed Code */}
      </body>
    </html>
  );
}
