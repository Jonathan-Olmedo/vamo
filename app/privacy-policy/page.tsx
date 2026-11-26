import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Vamo",
  description:
    "How Vamo (vamo.cash) collects, uses, and protects your information.",
  robots: { index: true, follow: true },
};

const sections = [
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "use-of-your-information", title: "Use of Your Information" },
  { id: "data-security", title: "Data Security" },
  { id: "cookies", title: "Cookies" },
  { id: "disclosure", title: "Disclosure to Third Parties" },
  { id: "organizational-changes", title: "In Case of Organizational Changes" },
  { id: "third-party-links", title: "Third-Party Links" },
  { id: "compliance", title: "Compliance" },
  { id: "online-only", title: "Online Only" },
  { id: "terms", title: "Terms and Conditions" },
  { id: "consent", title: "Consent" },
  { id: "changes", title: "Changes to this Policy" },
  { id: "contact", title: "Contact Us" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="bg-white flex flex-col items-start relative w-full min-h-screen overflow-x-hidden"
      >
        {/* Header band */}
        <header className="w-full bg-gradient-to-b from-[#f4f8ee] to-white border-b border-[#1e2f59]/10 pt-[120px] md:pt-[140px] pb-10 md:pb-14">
        <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10">
          <span className="inline-block h-1 w-12 rounded-full bg-[#95d904] mb-5" />
          <h1 className="text-[36px] md:text-[52px] font-bold text-[#1e2f59] leading-[1.05]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-[16px] md:text-[18px] text-[#1e2f59]/70 font-medium">
            Vamo (vamo.cash)
          </p>
          <p className="mt-1 text-[14px] text-[#1e2f59]/55">
            Last Modified: July 16, 2026
          </p>
        </div>
        </header>

        {/* Body: sticky table of contents + content */}
        <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-16">
          {/* Table of contents */}
          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-[110px] flex flex-col gap-1"
            >
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#1e2f59]/50 mb-2">
                On this page
              </p>
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-[14px] leading-[1.5] text-[#1e2f59]/70 hover:text-[#6ea503] py-1 border-l-2 border-transparent hover:border-[#95d904] pl-3 -ml-[2px] transition-colors"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="max-w-[760px] flex flex-col gap-10">
            <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#1e2f59]/90">
              Vamo (&ldquo;Vamo,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;) is operated by The Digital Collective, LLC, a
              limited liability company domiciled in the State of Wyoming. This
              Privacy Policy explains how we collect, use, and protect your
              information when you visit or use vamo.cash (the &ldquo;Site&rdquo;).
            </p>

            <Section id="information-we-collect" title="Information We Collect">
              <p>
                When you register, place an order, subscribe to our newsletter,
                or otherwise interact with the Site, we collect personally
                identifiable information including but not limited to: name,
                email address, phone number, and payment details.
              </p>
              <p>You may browse the Site anonymously if you choose.</p>
            </Section>

            <Section id="use-of-your-information" title="Use of Your Information">
              <p>We may use the information we collect for the following purposes:</p>
              <ul className="list-disc pl-6 flex flex-col gap-1.5 marker:text-[#95d904]">
                <li>Personalization of your user experience</li>
                <li>Website improvement</li>
                <li>Improved customer service</li>
                <li>Transaction processing</li>
                <li>Administering contests, promotions, and surveys</li>
                <li>Sending periodic emails with updates and promotions</li>
              </ul>
              <p>
                <span className="font-semibold">Note:</span> Unsubscribe
                instructions are included in each email.
              </p>
            </Section>

            <Section id="data-security" title="Data Security">
              <p>Various security measures, including SSL technology, protect your data.</p>
              <p>Only authorized personnel have access to your sensitive information.</p>
              <p>
                We retain information for recurring payments beyond 60 days only
                if you opt in.
              </p>
            </Section>

            <Section id="cookies" title="Cookies">
              <p>
                We employ cookies to enhance your user experience and collect
                analytics.
              </p>
              <p>
                You can opt out through your browser settings, though some
                features of the Site may not function properly.
              </p>
            </Section>

            <Section id="disclosure" title="Disclosure to Third Parties">
              <p>
                We do not sell or trade your personally identifiable
                information, but we may share it with trusted third parties who
                assist us in operating the Site and conducting our business.
              </p>
              <p>
                We may disclose information when required to comply with legal
                requirements.
              </p>
            </Section>

            <Section
              id="organizational-changes"
              title="In Case of Organizational Changes"
            >
              <p>
                If The Digital Collective, LLC undergoes an organizational
                change such as a merger or acquisition, your data may be
                transferred to the new entity.
              </p>
            </Section>

            <Section id="third-party-links" title="Third-Party Links">
              <p>
                The Site may offer third-party products or services; we are not
                responsible for the privacy policies of those third parties.
              </p>
            </Section>

            <Section id="compliance" title="Compliance">
              <p>
                We comply with the California Online Privacy Protection Act
                (CalOPPA) and the Children&rsquo;s Online Privacy Protection Act
                (COPPA).
              </p>
            </Section>

            <Section id="online-only" title="Online Only">
              <p>This policy applies only to information collected through the Site.</p>
            </Section>

            <Section id="terms" title="Terms and Conditions">
              <p>
                Please also review our Terms and Conditions, which govern the
                use of the Site.
              </p>
            </Section>

            <Section id="consent" title="Consent">
              <p>By using the Site, you consent to this Privacy Policy.</p>
            </Section>

            <Section id="changes" title="Changes to this Policy">
              <p>
                Any updates to this Privacy Policy will be posted on this page.
              </p>
            </Section>

            <Section id="contact" title="Contact Us">
              <p>
                If you have any questions about this Privacy Policy, please
                contact us:
              </p>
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
