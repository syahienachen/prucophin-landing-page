import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDoc } from "@/components/site/LegalDoc";
import { getLegal, getSiteContent } from "@/lib/content";
import { isLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  const page = getLegal("terms", isLocale(locale) ? locale : "en");

  return {
    title: page.title,
    description: page.intro,
  };
}

export default async function TermsPage({
  params,
}: PageProps<"/[locale]/terms">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const page = getLegal("terms", locale);
  const other =
    site.footer.legal.find((item) => item.href === "/privacy") ??
    site.footer.legal[0];

  return (
    <LegalDoc locale={locale} page={page} index={1} other={other} />
  );
}
