import { notFound } from "next/navigation";
import { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.privacy?.meta?.title || "Privacy Policy",
    description: dict.privacy?.meta?.description || "Privacy Policy",
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <section id="privacy" aria-label={dict.privacy?.eyebrow}>
      <div className="mx-auto max-w-4xl px-gutter py-24 md:py-32">
        <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-bone">
          {dict.privacy?.title || "Privacy Policy"}
        </h1>
        <p className="mt-6 text-lg text-bone/70">
          {dict.privacy?.intro || "Last updated: December 2026"}
        </p>

        <div className="mt-16 space-y-12">
          {dict.privacy?.sections?.map((section, index) => (
            <section key={index} className="space-y-4">
              <h2 className="text-2xl font-display font-semibold tracking-tight text-bone">
                {section.title}
              </h2>
              <div className="space-y-4 text-bone/70 leading-relaxed">
                {section.content?.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))}
              </div>
              {section.list?.length && (
                <ul className="ml-6 list-disc space-y-2 text-bone/70">
                  {section.list!.map((item, lIndex) => (
                    <li key={lIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-bone/10">
          <p className="text-sm text-bone/50">
            {dict.privacy?.contact || "For privacy questions, contact us at ellixorrr@gmail.com"}
          </p>
        </div>
      </div>
    </section>
  );
}