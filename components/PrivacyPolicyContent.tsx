"use client";

import type { ReactNode } from "react";
import { useT } from "@/components/i18n/useT";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";

const sections = [
  { id: "information-we-collect", key: "information" },
  { id: "use-of-your-information", key: "use" },
  { id: "data-security", key: "security" },
  { id: "cookies", key: "cookies" },
  { id: "disclosure", key: "disclosure" },
  { id: "organizational-changes", key: "organizationalChanges" },
  { id: "third-party-links", key: "thirdPartyLinks" },
  { id: "compliance", key: "compliance" },
  { id: "online-only", key: "onlineOnly" },
  { id: "terms", key: "terms" },
  { id: "consent", key: "consent" },
  { id: "changes", key: "changes" },
  { id: "contact", key: "contact" },
] as const;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-3 scroll-mt-[110px]">
      <h2 className="text-[22px] md:text-[26px] font-bold text-[#1e2f59]">
        {title}
      </h2>
      <div className="flex flex-col gap-3 text-[16px] leading-[1.75] text-[#1e2f59]/90">
        {children}
      </div>
    </section>
  );
}

export function PrivacyPolicyContent() {
  const { t, get } = useT();
  const getStringArray = (key: string) =>
    (get(key) as string[] | undefined) ?? [];

  return (
    <>
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="bg-white flex flex-col items-start relative w-full min-h-screen overflow-x-hidden"
      >
        <header className="w-full bg-gradient-to-b from-[#f4f8ee] to-white border-b border-[#1e2f59]/10 pt-[120px] md:pt-[140px] pb-10 md:pb-14">
          <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10">
            <span className="inline-block h-1 w-12 rounded-full bg-[#95d904] mb-5" />
            <h1 className="text-[36px] md:text-[52px] font-bold text-[#1e2f59] leading-[1.05]">
              {t("privacyPolicy.title")}
            </h1>
            <p className="mt-3 text-[16px] md:text-[18px] text-[#1e2f59]/70 font-medium">
              Vamo (vamo.cash)
            </p>
            <p className="mt-1 text-[14px] text-[#1e2f59]/55">
              {t("privacyPolicy.lastModified")}
            </p>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-16">
            <aside className="hidden lg:block">
              <nav
                aria-label={t("privacyPolicy.onThisPage")}
                className="sticky top-[110px] flex flex-col gap-1"
              >
                <p className="text-[12px] font-semibold uppercase tracking-wide text-[#1e2f59]/50 mb-2">
                  {t("privacyPolicy.onThisPage")}
                </p>
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-[14px] leading-[1.5] text-[#1e2f59]/70 hover:text-[#6ea503] py-1 border-l-2 border-transparent hover:border-[#95d904] pl-3 -ml-[2px] transition-colors"
                  >
                    {t(`privacyPolicy.sections.${section.key}.title`)}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="max-w-[760px] flex flex-col gap-10">
              <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#1e2f59]/90">
                {t("privacyPolicy.intro")}
              </p>

              <Section
                id="information-we-collect"
                title={t("privacyPolicy.sections.information.title")}
              >
                {getStringArray("privacyPolicy.sections.information.paragraphs").map(
                  (paragraph) => <p key={paragraph}>{paragraph}</p>
                )}
              </Section>

              <Section
                id="use-of-your-information"
                title={t("privacyPolicy.sections.use.title")}
              >
                <p>{t("privacyPolicy.sections.use.intro")}</p>
                <ul className="list-disc pl-6 flex flex-col gap-1.5 marker:text-[#95d904]">
                  {getStringArray("privacyPolicy.sections.use.items").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <span className="font-semibold">
                    {t("privacyPolicy.sections.use.noteLabel")}
                  </span>{" "}
                  {t("privacyPolicy.sections.use.note")}
                </p>
              </Section>

              <Section
                id="data-security"
                title={t("privacyPolicy.sections.security.title")}
              >
                {getStringArray("privacyPolicy.sections.security.paragraphs").map(
                  (paragraph) => <p key={paragraph}>{paragraph}</p>
                )}
              </Section>

              {[
                "cookies",
                "disclosure",
                "organizationalChanges",
                "thirdPartyLinks",
                "compliance",
                "onlineOnly",
                "terms",
                "consent",
                "changes",
              ].map((key) => {
                const section = sections.find((item) => item.key === key);
                if (!section) return null;

                return (
                  <Section
                    key={section.id}
                    id={section.id}
                    title={t(`privacyPolicy.sections.${key}.title`)}
                  >
                    {getStringArray(`privacyPolicy.sections.${key}.paragraphs`).map(
                      (paragraph) => <p key={paragraph}>{paragraph}</p>
                    )}
                  </Section>
                );
              })}

              <Section
                id="contact"
                title={t("privacyPolicy.sections.contact.title")}
              >
                <p>{t("privacyPolicy.sections.contact.body")}</p>
                <address className="not-italic rounded-2xl bg-[#f4f8ee] border border-[#1e2f59]/10 p-5 flex flex-col gap-0.5">
                  <span className="font-semibold text-[#1e2f59]">
                    The Digital Collective, LLC
                  </span>
                  <a
                    href="https://www.vamo.cash"
                    className="text-[#1e2f59] underline hover:text-[#6ea503]"
                  >
                    www.vamo.cash
                  </a>
                  <a
                    href="mailto:support@vamo.cash"
                    className="text-[#1e2f59] underline hover:text-[#6ea503]"
                  >
                    support@vamo.cash
                  </a>
                </address>
              </Section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
