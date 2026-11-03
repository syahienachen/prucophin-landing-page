import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import {
  getEngagementModels,
  getServices,
  getSiteContent,
} from "@/lib/content";
import { isLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "id" ? "Kontak" : "Contact",
    description:
      locale === "id"
        ? "Ceritakan apa yang sedang Anda bangun. Kami akan menjawab dalam dua hari kerja dengan gambaran jujur soal lingkup dan jadwal."
        : "Tell us what you are building. We answer within two working days with an honest read on scope and timeline.",
  };
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const { contact } = site;

  return (
    <>
      <PageHead
        locale={locale}
        title={contact.title}
        lead={contact.description}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Isi detailnya." : "Fill in the detail."}
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-6">
                <ContactForm
                  locale={locale}
                  form={contact.form}
                  services={getServices(locale)}
                  engagementModels={getEngagementModels(locale)}
                  budgetOptions={contact.budgetOptions}
                  timelineOptions={contact.timelineOptions}
                  recipient={contact.direct.email}
                />
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-2 md:col-span-4">
            <Reveal delay={120}>
              <div className="rounded-lg bg-innovation-orange p-3">
                <p className="font-display text-title font-bold leading-snug text-pure-black">
                  {locale === "id" ? "Lebih cepat?" : "Faster?"}
                </p>
                <a
                  href={`mailto:${contact.direct.email}`}
                  className="mt-2 block text-body font-semibold text-pure-black underline underline-offset-4"
                >
                  {contact.direct.email}
                </a>
                <p className="mt-2 text-small text-pure-black">
                  {contact.direct.reply}
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <Picture
                src="/images/Tell Us What You Are Building 2.png"
                alt="Tell Us What You Are Building — a PRUCOPHIN brand illustration"
                width={2048}
                height={2048}
                grayscale={false}
                fit="contain"
                tileClassName="bg-pure-black"
                className="object-contain"
              />
            </Reveal>

            <Reveal delay={200}>
              <div className="rounded-lg bg-charcoal p-3">
                <p className="font-display text-title font-bold leading-snug text-soft-white">
                  {locale === "id"
                    ? "Yang terjadi setelah ini."
                    : "What happens next."}
                </p>
                <p className="mt-2 max-w-[42ch] text-small text-soft-white">
                  {contact.direct.note}
                </p>
                <ol className="mt-3 flex flex-col gap-2">
                  {[
                    locale === "id"
                      ? "Kami membaca detailnya dan mencari orang yang tepat untuk mengubahnya."
                      : "We read the detail and find the person on our team who is right for it.",
                    locale === "id"
                      ? "Kami membalas dalam dua hari kerja dengan penilaian jujur soal lingkup, jadwal, dan harga."
                      : "We reply within two working days with an honest read on scope, timing, and cost.",
                    locale === "id"
                      ? "Kalau memang bukan kami yang tepat untuk pekerjaan ini, kami mengatakannya."
                      : "If we are not the right partner for it, we say so.",
                  ].map((step, index) => (
                    <li key={step}>
                      <Reveal delay={index * 70}>
                        <span className="flex gap-3 text-small text-soft-white">
                          <span className="font-display font-bold text-innovation-orange">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </span>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="py-0">
        <Reveal>
          <Picture
            src="/images/Banner Think Wisely Build Meaningfully.png"
            alt="Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner"
            width={3552}
            height={1184}
            className="aspect-[3/1] w-full"
            tileClassName="bg-pure-black"
            grayscale={false}
            fit="contain"
          />
        </Reveal>
      </Section>

      <Section>
        <Reveal delay={90}>
          <MovingPicture />
        </Reveal>
      </Section>
    </>
  );
}
