import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl } from "@/lib/site-config";
import LocaleLayout from "@/app/[locale]/layout";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale as Locale);
  const url = absoluteUrl(locale, "/terms");

  return {
    title: `Terms of Service — ${dict.meta.title}`,
    description: "Terms and conditions for using Ellixorrr's website and services.",
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl("en", "/terms"),
        hi: absoluteUrl("hi", "/terms"),
        mr: absoluteUrl("mr", "/terms"),
      },
    },
    openGraph: {
      type: "website",
      title: `Terms of Service — ${dict.meta.title}`,
      description: "Terms and conditions for using Ellixorrr's website and services.",
      url,
    },
    robots: { index: true, follow: true },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <LocaleLayout params={Promise.resolve({ locale })}>
      <main className="flex-1">
        <section className="relative py-28 md:py-40" aria-labelledby="terms-heading">
          <div className="mx-auto max-w-3xl px-gutter">
            <header className="mb-12">
              <h1 id="terms-heading" className="display-lg text-center">
                Terms of Service
              </h1>
              <p className="mt-6 text-center text-base leading-relaxed text-bone/70">
                Last updated: December 10, 2026
              </p>
            </header>

            <article className="prose prose-invert max-w-none space-y-10 text-bone/80">
              <section>
                <h2 className="display-md">1. Agreement to Terms</h2>
                <p>
                  By accessing or using the Ellixorrr website (&ldquo;Site&rdquo;) and services (&ldquo;Services&rdquo;),
                  you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree,
                  do not use the Site or Services.
                </p>
              </section>

              <section>
                <h2 className="display-md">2. Services Description</h2>
                <p>
                  Ellixorrr provides digital services including website development, application
                  development, business automation, and custom software solutions. Specific
                  deliverables, timelines, and costs are defined in individual project agreements
                  (&ldquo;Statements of Work&rdquo; or &ldquo;Proposals&rdquo;), which supplement these Terms.
                </p>
              </section>

              <section>
                <h2 className="display-md">3. Enquiries and Project Initiation</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Submitting an enquiry form or contacting us via WhatsApp, email, or phone
                      does not create a binding contract.</li>
                  <li>We evaluate each enquiry and may decline any project at our discretion.</li>
                  <li>A project begins only when both parties sign a Statement of Work and any
                      required deposit is received.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">4. Client Responsibilities</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Provide accurate, complete requirements and timely feedback.</li>
                  <li>Supply all necessary assets, credentials, and access in a timely manner.</li>
                  <li>Designate a single point of contact for decisions and approvals.</li>
                  <li>Ensure you have rights to all content, data, and assets you provide.</li>
                  <li>Pay invoices per the agreed schedule.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">5. Intellectual Property</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Pre-existing IP:</strong> Each party retains ownership of its
                      pre-existing intellectual property.</li>
                  <li><strong>Deliverables:</strong> Upon full payment, custom code, designs,
                      and configurations created specifically for the project are assigned to
                      the client, except for reusable components, frameworks, and tools
                      developed by Ellixorrr (which remain our property, licensed to the
                      client for the project).</li>
                  <li><strong>Third-party components:</strong> Open-source libraries,
                      stock assets, and APIs remain under their respective licenses.</li>
                  <li><strong>Ellixorrr branding:</strong> We retain the right to display
                      our logo and link on delivered projects unless otherwise agreed.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">6. Confidentiality</h2>
                <p>
                  Both parties agree to keep confidential all non-public information shared
                  during the engagement (business plans, credentials, technical details, pricing).
                  Confidentiality survives project completion for 3 years.
                </p>
              </section>

              <section>
                <h2 className="display-md">7. Data Protection</h2>
                <p>
                  Personal data is processed per our <Link href="/privacy" className="text-crimson-bright underline hover:text-bone">Privacy Policy</Link>.
                  Ellixorrr acts as a data processor for client data; the client is the data
                  controller. We implement appropriate security measures (encryption, access
                  controls, Row Level Security) and do not use client data for any purpose
                  beyond service delivery.
                </p>
              </section>

              <section>
                <h2 className="display-md">8. Warranties and Disclaimers</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>We warrant that Services will be performed in a professional,
                      workmanlike manner consistent with industry standards.</li>
                  <li>We do <strong>not</strong> warrant that Services will be uninterrupted,
                      error-free, or meet specific business outcomes (e.g., revenue targets,
                      SEO rankings, conversion rates) unless explicitly guaranteed in a
                      Statement of Work.</li>
                  <li>Third-party services (hosting, APIs, platforms) are provided &ldquo;as is&rdquo;
                      without warranty from Ellixorrr.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">9. Limitation of Liability</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>Our aggregate liability for any claim arising from these Terms or
                      Services shall not exceed the total fees paid by the client in the
                      12 months preceding the claim.</li>
                  <li>We are not liable for indirect, incidental, consequential, or punitive
                      damages (lost profits, data loss, business interruption).</li>
                  <li>This limitation applies regardless of legal theory (contract, tort,
                      negligence, strict liability).</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">10. Indemnification</h2>
                <p>
                  The client agrees to indemnify and hold Ellixorrr harmless from claims,
                  damages, and expenses (including legal fees) arising from: (a) the client&rsquo;s
                  breach of these Terms; (b) content or data provided by the client infringing
                  third-party rights; (c) the client&rsquo;s violation of applicable law.
                </p>
              </section>

              <section>
                <h2 className="display-md">11. Term and Termination</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>These Terms apply from first use of the Site/Services until terminated.</li>
                  <li>Either party may terminate a project with 14 days&rsquo; written notice.
                      Fees for work completed and non-cancellable third-party costs are due.</li>
                  <li>We may suspend Services immediately for non-payment, breach, or
                      legal/compliance requirements.</li>
                  <li>Sections 5, 6, 7, 8, 9, 10, 11, 12, 13 survive termination.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">12. Force Majeure</h2>
                <p>
                  Neither party is liable for delays or failures caused by events beyond
                  reasonable control (natural disasters, war, strikes, government actions,
                  internet outages, third-party platform failures). The affected party will
                  notify the other promptly and resume performance when feasible.
                </p>
              </section>

              <section>
                <h2 className="display-md">13. Governing Law and Dispute Resolution</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li>These Terms are governed by the laws of India.</li>
                  <li>Disputes will be resolved first through good-faith negotiation.</li>
                  <li>If unresolved, disputes shall be referred to arbitration under the
                      Arbitration and Conciliation Act, 1996, with the seat of arbitration
                      in Mumbai, India. The language of arbitration shall be English.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">14. General Provisions</h2>
                <ul className="list-disc list-inside space-y-3 mt-4">
                  <li><strong>Entire agreement:</strong> These Terms, the Privacy Policy,
                      and any signed Statement of Work constitute the entire agreement.</li>
                  <li><strong>Severability:</strong> If any provision is unenforceable, the
                      remainder remains in effect.</li>
                  <li><strong>No waiver:</strong> Failure to enforce a right does not waive it.</li>
                  <li><strong>Assignment:</strong> Neither party may assign without the
                      other&rsquo;s written consent, except to an affiliate or successor in a
                      merger/acquisition.</li>
                  <li><strong>Notices:</strong> Email to the addresses on record constitutes
                      valid notice.</li>
                </ul>
              </section>

              <section>
                <h2 className="display-md">15. Contact</h2>
                <p>
                  Questions about these Terms? Email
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