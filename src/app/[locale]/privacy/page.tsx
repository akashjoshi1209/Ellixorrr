import { notFound } from "next/navigation";
import { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl } from "@/lib/site-config";
import LocaleLayout from "@/app/[locale]/layout";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale as Locale);
  const url = absoluteUrl(locale, "/privacy");

  return {
    title: `Privacy Policy — ${dict.meta.title}`,
    description: "How Ellixorrr collects, uses, and protects your information.",
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl("en", "/privacy"),
        hi: absoluteUrl("hi", "/privacy"),
        mr: absoluteUrl("mr", "/privacy"),
      },
    },
    openGraph: {
      type: "website",
      title: `Privacy Policy — ${dict.meta.title}`,
      description: "How Ellixorrr collects, uses, and protects your information.",
      url,
    },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <LocaleLayout params={Promise.resolve({ locale })}>
      <main className="flex-1">
        <section className="relative py-28 md:py-40" aria-labelledby="privacy-heading">
          <div className="mx-auto max-w-3xl px-gutter">
            <header className="mb-12">
              <h1 id="privacy-heading" className="display-lg text-center">
                Privacy Policy
              </h1>
              <p className="mt-6 text-center text-base leading-relaxed text-bone/70">
                Last updated: December 10, 2026
              </p>
            </header>

            <article className="prose prose-invert max-w-none space-y-10 text-bone/80">
              <section>
                <h2 className="display-md">1. Who we are</h2>
                <p>
                  Ellixorrr (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a SaaS and technology agency building
                  websites, applications, automations, and custom solutions for businesses.
                  Our registered contact email is <a href="mailto:ellixorrr@gmail.com" className="text-crimson-bright underline hover:text-bone">ellixorrr@gmail.com</a>.
                </p>
              </section>

              <section>
                <h2 className="display-md">2. Information we collect</h2>
                <h3 className="display-md text-lg mt-6">2.1 Information you provide</h3>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Enquiry form:</strong> Name, email, phone (optional), business name (optional), service required, project description.</li>
                  <li><strong>Account registration:</strong> Full name, email, password.</li>
                  <li><strong>Direct contact:</strong> Information shared via WhatsApp, email, or phone.</li>
                </ul>

              </section>

              <section>
                <h2 className="display-md">3. How we use your information</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Respond to enquiries and provide quotes.</li>
                  <li>Create and manage your customer account and project portal.</li>
                  <li>Deliver project updates and notifications.</li>
                  <li>Improve our website and services (analytics).</li>
                  <li>Comply with legal obligations.</li>
                  <li>Prevent fraud and abuse.</li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> sell your personal data. We do not use it for advertising
                  or cross-site tracking.
                </p>
              </section>

              <section>
                <h2 className="display-md">4. Legal bases (GDPR / applicable law)</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Contract:</strong> Processing enquiries and delivering services.</li>
                  <li><strong>Legitimate interest:</strong> Analytics, security, fraud prevention.</li>
                  <li><strong>Consent:</strong> Marketing communications (opt-in), Google Analytics.</li>
                  <li><strong>Legal obligation:</strong> Accounting, tax, compliance records.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">5. Sharing your information</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Supabase:</strong> Hosted database and authentication (EU/US regions).</li>
                  <li><strong>Vercel:</strong> Hosting and edge functions.</li>
                  <li><strong>Google:</strong> Analytics (if consented), OAuth login.</li>
                  <li><strong>WhatsApp (Meta):</strong> When you initiate chat via our link.</li>
                  <li><strong>Legal authorities:</strong> When required by law.</li>
                </ul>
                <p className="mt-4">
                  All processors are bound by data processing agreements. We do not transfer data
                  to countries without adequate protection unless appropriate safeguards exist.
                </p>
              </section>

              <section>
                <h2 className="display-md">6. Data retention</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Enquiry data: Retained until the enquiry is resolved, then archived for 2 years for reference.</li>
                  <li>Customer account & project data: Retained for the duration of the relationship plus 7 years for legal/compliance.</li>
                  <li>Analytics data: Aggregated data retained indefinitely; raw logs deleted after 14 months.</li>
                  <li>Authentication logs: 90 days.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">7. Your rights</h2>
                <p>
                  Depending on your jurisdiction, you may have the right to:
                </p>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Access your personal data.</li>
                  <li>Rectify inaccurate data.</li>
                  <li>Erase your data (&ldquo;right to be forgotten&rdquo;).</li>
                  <li>Restrict or object to processing.</li>
                  <li>Data portability.</li>
                  <li>Withdraw consent (where consent is the basis).</li>
                  <li>Lodge a complaint with a supervisory authority.</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, email <a href="mailto:ellixorrr@gmail.com" className="text-crimson-bright underline hover:text-bone">ellixorrr@gmail.com</a>
                  with &ldquo;Privacy Request&rdquo; in the subject line. We respond within 30 days.
                </p>
              </section>

              <section>
                <h2 className="display-md">8. Cookies and similar technologies</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Essential:</strong> Session, authentication, CSRF protection (no consent required).</li>
                  <li><strong>Analytics:</strong> Google Analytics via GTM (consent required).</li>
                </ul>
                <p className="mt-4">
                  You can manage cookie preferences via your browser settings. Blocking essential cookies
                  will break authentication and form submission.
                </p>
              </section>

              <section>
                <h2 className="display-md">9. Security</h2>
                <p>
                  We implement appropriate technical and organizational measures: HTTPS/TLS encryption,
                  Supabase Row Level Security, server-side validation, rate limiting, and regular dependency
                  updates. No system is 100% secure; we notify affected individuals and authorities of
                  breaches where legally required.
                </p>
              </section>

              <section>
                <h2 className="display-md">10. International transfers</h2>
                <p>
                  Our hosting (Vercel) and database (Supabase) may process data in the United States or
                  European Union. Both providers offer Standard Contractual Clauses and participate in
                  recognized data transfer frameworks.
                </p>
              </section>

              <section>
                <h2 className="display-md">11. Children&rsquo;s privacy</h2>
                <p>
                  Our services are not directed to individuals under 18. We do not knowingly collect
                  personal data from children. If you believe a child has provided data, contact us
                  for deletion.
                </p>
              </section>

              <section>
                <h2 className="display-md">12. Changes to this policy</h2>
                <p>
                  We may update this policy to reflect legal, technical, or business changes.
                  Material changes will be posted here with a revised &ldquo;Last updated&rdquo; date.
                  Continued use after changes constitutes acceptance.
                </p>
              </section>

              <section>
                <h2 className="display-md">13. Contact us</h2>
                <p>
                  Questions about this policy or your data? Email
                  <a href="mailto:ellixorrr@gmail.com" className="text-crimson-bright underline hover:text-bone">ellixorrr@gmail.com</a>
                  or write to Ellixorrr, India.
                </p>
              </section>
            </article>
          </div>
        </section>
      </main>
    </LocaleLayout>
  );
}