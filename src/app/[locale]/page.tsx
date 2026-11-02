import { notFound } from "next/navigation";
import { About } from "@/components/home/About";
import { ContactCta } from "@/components/home/ContactCta";
import { Engagement } from "@/components/home/Engagement";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Industries } from "@/components/home/Industries";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { Trust } from "@/components/home/Trust";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Works } from "@/components/home/Works";
import { isLocale } from "@/lib/locale";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      <Hero locale={locale} />
      <Trust locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <Works locale={locale} />
      <Industries locale={locale} />
      <Engagement locale={locale} />
      <Process locale={locale} />
      <WhyChooseUs locale={locale} />
      <Testimonials locale={locale} />
      <Faq locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
