import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AboutTiles } from "@/components/home/About";
import { ContactCta } from "@/components/home/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getSiteContent } from "@/lib/content";
import { isLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const site = getSiteContent(isLocale(locale) ? locale : "en");

  return {
    title: locale === "id" ? "Tentang" : "About",
    description:
      locale === "id"
        ? "PRUCOPHIN adalah mitra teknologi kreatif dan solusi IT. Ini cara kami bekerja, dan nama yang kami pakai untuk menjelaskannya."
        : "PRUCOPHIN is a creative technology and IT solutions partner. This is how we work, and the name we use to describe it.",
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const { about, whyChooseUs } = site;

  return (
    <>
      <PageHead
        locale={locale}
        title={locale === "id" ? "Tentang PRUCOPHIN" : "About PRUCOPHIN"}
        lead={about.intro}
        aside={
          /*
            A brand illustration, not a photograph: it is fitted rather than
            cropped and kept in colour, so the four letter-pairs stay legible.
          */
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-pure-black">
            <Image
              src="/images/empat-pru-berkumpul-dan-saling-dadah.png"
              alt="The four PRU letter-pairs gathered together, each with the mascot standing in front of it"
              width={2560}
              height={1440}
              className="h-full w-full object-contain"
            />
          </div>
        }
      />

      <Section>
        <Reveal>
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {locale === "id" ? "Namanya adalah metodenya." : "The name is the method."}
          </h2>
        </Reveal>
        <AboutTiles items={about.philosophy} />
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Mengapa tim memilih kami." : "Why teams choose us."}
              </h2>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {whyChooseUs.lead}
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-2">
              {whyChooseUs.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 80}>
                  <div className="flex flex-col gap-2 rounded-lg bg-deep-black p-3">
                    <h3 className="font-display text-title font-bold leading-snug text-soft-white">
                      {item.title}
                    </h3>
                    <p className="max-w-[46ch] text-small text-soft-white">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={120}>
              {/*
                A brand illustration, not a photograph: it is fitted to a square
                and kept in colour, so the headline stays legible.
              */}
              <Image
                src="/images/Built for Ownership.png"
                alt="Built for Ownership — the PRUCOPHIN brand illustration"
                width={2048}
                height={2048}
                className="aspect-square w-full rounded-lg bg-pure-black object-cover"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-6">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Kota tempat kami bekerja." : "The city we build from."}
              </h2>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Kami bekerja dari Jakarta, di antara pelabuhan, rel kereta, dan menara yang terus berubah. Kami tahu jalan-rayanya, jam-jam padatnya, dan seperti apa sebuah sistem yang harus tetap hidup pada pukul tiga pagi."
                  : "We work from Jakarta, between the port, the railway and the towers that keep changing. We know the roads, the hours they close, and what a system has to look like at three in the morning."}
              </p>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Konteks itu bukan hiasan di halaman. Itulah lingkungan kerja di balik setiap sistem yang kami usulkan, dan standar yang kami tegakkan sebelum menawarkannya."
                  : "That context is not decoration on a page. It is the working environment behind every system we propose, and the standard we hold it to before we offer it."}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-6">
            <Reveal delay={90}>
              <Picture
                src="/images/jakarta-panorama.jpg"
                alt="The skyline of central Jakarta with Monas and the park around Merdeka Square"
                width={1920}
                height={939}
                className="h-[240px] md:h-[360px]"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <Reveal>
          <MovingPicture />
        </Reveal>
      </Section>

      <ContactCta locale={locale} />
    </>
  );
}
