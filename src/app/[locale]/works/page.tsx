import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getServices, getSiteContent, getWorks } from "@/lib/content";
import { isLocale } from "@/lib/locale";

const HIGHLIGHTS = [
  "bg-innovation-orange text-pure-black",
  "bg-flame-red text-pure-black",
  "bg-deep-red text-soft-white",
];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/works">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "id" ? "Karya" : "Works",
    description:
      locale === "id"
        ? "Enam engagement terakhir PRUCOPHIN, dari platform commerce sampai migrasi cloud, dan apa yang berubah karena mereka."
        : "Six recent PRUCOPHIN engagements, from a commerce platform to a cloud migration, and what changed because of them.",
  };
}

export default async function WorksPage({ params }: PageProps<"/[locale]/works">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const works = getWorks(locale);
  const services = getServices(locale);
  const nameOf = (slug: string) =>
    services.find((service) => service.slug === slug)?.name ?? slug;

  return (
    <>
      <PageHead
        locale={locale}
        title={locale === "id" ? "Karya terpilih" : "Selected work"}
        lead={
          locale === "id"
            ? "Enam engagement terakhir, dijelaskan apa adanya: apa yang dimiliki klien, apa yang kami ubah, dan apa yang berjalan sejak itu."
            : "Six recent engagements, described plainly: what the client had, what we changed, and what has been running since."
        }
        aside={
          <Picture
            src="/images/tanjung-priok-container-terminal-2006.jpg"
            alt="Container cranes at Tanjung Priok, the port of Jakarta"
            width={1920}
            height={1281}
            className="h-[240px] md:h-[360px]"
          />
        }
      />

      <Section>
        <Reveal>
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {site.headings.works}
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-col gap-2">
          {works.map((work, index) => (
            <Reveal key={work.slug} delay={(index % 3) * 80}>
              <article
                className={`grid gap-4 md:grid-cols-12 md:gap-2 md:p-3 ${
                  index % 2 === 0 ? "md:bg-deep-black" : "md:bg-graphite"
                }`}
              >
                <div className="order-2 md:order-1 md:col-start-1 md:col-span-2">
                  <p className="text-caption text-silver">
                    {work.client} · {work.year}
                  </p>
                </div>

                <div className="order-1 md:order-2 md:col-start-3 md:col-span-6">
                  <h3 className="font-display text-title font-bold leading-snug text-soft-white">
                    {work.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-body text-soft-white">
                    {work.summary}
                  </p>
                </div>

                <div className="order-3 md:order-3 md:col-start-9 md:col-span-4 md:flex md:flex-col md:items-start md:justify-between">
                  <div className="flex flex-wrap gap-1">
                    {work.services.map((slug) => (
                      <Link
                        key={slug}
                        href={`/services/${slug}`}
                        className={`rounded-lg px-2 py-1 text-caption font-semibold transition-opacity hover:opacity-80 ${HIGHLIGHTS[index % HIGHLIGHTS.length]}`}
                      >
                        {nameOf(slug)}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-4 text-caption text-silver">
                    {locale === "id"
                      ? "Klien dan sektor disamarkan. Rinciannya dibahas di percakapan awal."
                      : "Client and sector are withheld. The detail is worth a first conversation."}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-6">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id"
                  ? "Yang sama dari satu proyek ke proyek"
                  : "What the work had in common"}
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-6 rounded-lg bg-charcoal p-3">
                <div className="flex flex-col gap-3">
                  {[
                    locale === "id"
                      ? "Setiap engagement dimulai dari bisnis klien, bukan dari tumpukan teknologi yang kebetulan kami kuasai."
                      : "Every engagement started inside the client's business, not from a stack we happened to be good at.",
                    locale === "id"
                      ? "Tidak ada yang ditulis untuk sekali pakai. Yang kami serahkan adalah kode, dokumentasi, dan tim yang bisa menjaganya."
                      : "Nothing was written to be used once. What we handed over was code, documentation, and a team able to look after it.",
                    locale === "id"
                      ? "Pengiriman berjalan dalam siklus pendek, dengan perangkat lunak yang berfungsi di akhir setiap siklus."
                      : "Delivery ran in short cycles, with working software at the end of each one.",
                  ].map((item) => (
                    <p key={item} className="max-w-[52ch] text-body text-soft-white">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-6">
            <Reveal delay={120}>
              <Picture
                src="/images/bandung-jakarta-container-train-in-early-2000s.jpg"
                alt="A container train running from Bandung to the port of Tanjung Priok"
                width={1920}
                height={1515}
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

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-6">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id"
                  ? "Kota yang jadi konteksnya"
                  : "The city behind the work"}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-6">
            <Reveal delay={90}>
              <p className="max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Semua engagement kami berlangsung di kota yang sama: Jakarta, dengan pelabuhan, rel kereta, dan jalan yang tidak pernah berhenti sibuk. Itulah yang kami bawa ke setiap sesi pencakupan lingkup kerja."
                  : "Every engagement we run happens in the same city: Jakarta, with its port, its railway, and its roads that never stop being busy. That is what we bring to every scoping session."}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <ContactCta locale={locale} />
    </>
  );
}
