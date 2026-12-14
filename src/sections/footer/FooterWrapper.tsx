import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import Footer from "@/components/sections/SiteFooter";
import { notFound } from "next/navigation";

export default async function FooterWrapper({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return <Footer locale={locale} dict={dict} />;
}