import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getInsights } from "@/lib/content";
import { isLocale } from "@/lib/locale";

function formatDate(value: string, locale: "en" | "id") {
  const date = new Date(`${value}T00:00:00Z`);

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/insights">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "id" ? "Catatan" : "Insights",
    description:
      locale === "id"
        ? "Catatan kerja dari tim PRUCOPHIN: biaya penulisan ulang, desain untuk orang yang sedang sibuk, biaya cloud, dan serah terima proyek."
        : "Working notes from the PRUCOPHIN team: the cost of a rewrite, designing for the busy, cloud cost, and handover.",
  };
}

export default async function InsightsPage({
  params,
}: PageProps<"/[locale]/insights">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const insights = getInsights(locale);
  const [featured, ...rest] = insights;

  return (
    <>
      <PageHead
        locale={locale}
        title={locale === "id" ? "Catatan dari lapangan" : "Notes from the field"}
        lead={
          locale === "id"
            ? "Empat tulisan tentang keputusan yang kami ambil berulang kali, dan alasan di baliknya. Tidak ada pengumuman, tidak ada Agile di Agile. Hanya catatan yang kami pakai sendiri."
            : "Four pieces on decisions we keep having to make, and the reasons behind them. No announcements, no agile in agile. Only the notes we use ourselves."
        }
        aside={
          <Picture
            src="/images/jakarta-skyline-at-night-business-district-area.jpg"
            alt="The business district of Jakarta seen from Kuningan at night"
            width={1920}
            height={592}
            className="h-[240px] md:h-[360px]"
          />
        }
      />

      <Section>
        {/*
          The featured note comes in by its parts — the title, the picture and
          the text — so the section is not one block that fades in as a whole.
        */}
        <div className="grid gap-2 rounded-lg bg-deep-black p-3 md:grid-cols-12 md:p-4">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-title font-extrabold leading-snug text-soft-white md:text-headline md:leading-tight">
                {featured.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-caption text-silver">
                <span className="font-semibold text-innovation-orange">
                  {featured.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.date}>
                  {formatDate(featured.date, locale)}
                </time>
                <span aria-hidden="true">·</span>
                <span>
                  {locale === "id"
                    ? `dibaca dalam ${featured.readTime}`
                    : `${featured.readTime} read`}
                </span>
              </div>
              <p className="mt-4 max-w-[62ch] text-body text-soft-white">
                {featured.excerpt}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={90}>
              <Picture
                src="/images/city-activity-jakarta-unsplash.jpg"
                alt="Jakarta at night from above, traffic light trails running between the towers"
                width={1920}
                height={1283}
                className="drift h-[220px] md:h-full md:min-h-[280px]"
              />
            </Reveal>
          </div>

          <div className="md:col-span-12">
            <Reveal delay={140}>
              <div className="mt-2 flex flex-col gap-3">
                {featured.body.map((paragraph) => (
                  <p key={paragraph} className="max-w-[68ch] text-small text-soft-white">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <Reveal>
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {locale === "id" ? "Tiga catatan lainnya." : "Three more notes."}
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-col gap-2">
          {rest.map((insight, index) => (
            <article
              key={insight.slug}
              id={insight.slug}
              className={`grid gap-4 md:grid-cols-12 md:gap-2 md:p-3 ${
                index % 2 === 0 ? "md:bg-graphite" : "md:bg-deep-black"
              }`}
            >
              <Reveal
                className="order-2 md:order-1 md:col-start-1 md:col-span-3"
                delay={index * 90}
              >
                <div className="flex flex-wrap items-center gap-2 text-caption text-silver">
                  <span className="font-semibold text-innovation-orange">
                    {insight.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={insight.date}>
                    {formatDate(insight.date, locale)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>
                    {locale === "id"
                      ? `dibaca dalam ${insight.readTime}`
                      : `${insight.readTime} read`}
                  </span>
                </div>
              </Reveal>

              <Reveal
                className="order-1 md:order-2 md:col-start-4 md:col-span-5"
                delay={index * 90 + 60}
              >
                <h3 className="font-display text-title font-bold leading-snug text-soft-white">
                  {insight.title}
                </h3>
                <p className="mt-2 max-w-[52ch] text-small text-soft-white">
                  {insight.excerpt}
                </p>
              </Reveal>

              <Reveal
                className="order-3 md:order-3 md:col-start-9 md:col-span-4"
                delay={index * 90 + 120}
              >
                <div className="flex flex-col gap-3">
                  {insight.body.map((paragraph) => (
                    <p key={paragraph} className="max-w-[52ch] text-small text-soft-white">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-5">
            <Reveal>
              <Picture
                src="/images/jakarta-panorama.jpg"
                alt="The skyline of central Jakarta with Monas and the park around Merdeka Square"
                width={1920}
                height={939}
                className="drift h-[240px] md:h-[420px]"
              />
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={90}>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Mengapa kami menulis." : "Why we write these."}
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Sebagian besar pekerjaan kami adalah keputusan yang sama yang diambil berulang kali: apakah menulis ulang lebih murah daripada menunggu, kapan sebuah fitur layak dibikin, dan apa yang harus ditinggalkan ketika sebuah sistem berubah. Menuliskan alasannya berarti kami tidak mengulanginya sendiri."
                  : "Most of our work is the same decision taken again: whether a rewrite is cheaper than waiting, when a feature deserves to be built, and what has to be left behind when a system changes. Writing it down means we stop making it from scratch."}
              </p>
            </Reveal>
            <Reveal delay={210}>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-lg bg-innovation-orange px-3 py-2 text-small font-semibold text-pure-black transition-colors hover:bg-flame-red"
                >
                  {locale === "id" ? "Mulai percakapan" : "Start a conversation"}
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center rounded-lg bg-deep-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-graphite"
                >
                  {locale === "id" ? "Lihat karyanya" : "See the work"}
                </Link>
              </div>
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
