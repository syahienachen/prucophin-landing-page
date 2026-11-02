import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getService, getServices, getSiteContent } from "@/lib/content";
import { LOCALES, isLocale } from "@/lib/locale";

/*
  The pictures of the client's world, in the order the service list uses
  them, so each discipline opens on a different view of the same city.
*/
const PICTURES: {
  src: string;
  alt: string;
  width: number;
  height: number;
  grayscale: boolean;
  fit: "cover" | "contain";
  tileClassName: string;
}[] = [
  {
    src: "/images/Visual Layanan Monokrom.png",
    alt: "The PRUCOPHIN wordmark drawn in orange strokes beside the words Visual Layanan",
    width: 2240,
    height: 1792,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-pure-black",
  },
  {
    src: "/images/city-activity-jakarta-unsplash.jpg",
    alt: "Jakarta at night from above, traffic light trails running between the towers",
    width: 1920,
    height: 1283,
    grayscale: true,
    fit: "cover",
    tileClassName: "bg-graphite",
  },
  {
    src: "/images/tanjung-priok-container-terminal-2006.jpg",
    alt: "Container cranes at Tanjung Priok, the port of Jakarta",
    width: 1920,
    height: 1281,
    grayscale: true,
    fit: "cover",
    tileClassName: "bg-graphite",
  },
  {
    src: "/images/bandung-jakarta-container-train-in-early-2000s.jpg",
    alt: "A container train running from Bandung to the port of Tanjung Priok",
    width: 1920,
    height: 1515,
    grayscale: true,
    fit: "cover",
    tileClassName: "bg-graphite",
  },
  {
    src: "/images/jakarta-panorama.jpg",
    alt: "The skyline of central Jakarta with Monas and the park around Merdeka Square",
    width: 1920,
    height: 939,
    grayscale: true,
    fit: "cover",
    tileClassName: "bg-graphite",
  },
  {
    src: "/images/jakarta-skyline-at-night-business-district-area.jpg",
    alt: "The business district of Jakarta seen from Kuningan at night",
    width: 1920,
    height: 592,
    grayscale: true,
    fit: "cover",
    tileClassName: "bg-graphite",
  },
];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getServices(locale).map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug, isLocale(locale) ? locale : "en");

  if (!service) {
    return { title: locale === "id" ? "Layanan" : "Services" };
  }

  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const service = getService(slug, locale);

  if (!service) {
    notFound();
  }

  const site = getSiteContent(locale);
  const services = getServices(locale);
  const index = services.findIndex((item) => item.slug === service.slug);
  const first = PICTURES[index % PICTURES.length];
  const second = PICTURES[(index + 3) % PICTURES.length];
  const third = PICTURES[(index + 1) % PICTURES.length];
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHead
        locale={locale}
        title={service.name}
        lead={service.description}
        aside={
          <Picture
            src={first.src}
            alt={first.alt}
            width={first.width}
            height={first.height}
            grayscale={first.grayscale}
            fit={first.fit}
            tileClassName={first.tileClassName}
            className="h-[240px] md:h-[360px]"
          />
        }
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Cakupannya" : "What it covers"}
              </h2>
            </Reveal>

            <ul className="mt-6 flex flex-col gap-2">
              {service.capabilities.map((capability, position) => (
                <li key={capability}>
                  <Reveal delay={(position % 4) * 70}>
                    <div className="rounded-lg bg-deep-black px-3 py-2 text-body text-soft-white">
                      {capability}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={120}>
              <Picture
                src={second.src}
                alt={second.alt}
                width={second.width}
                height={second.height}
                grayscale={second.grayscale}
                fit={second.fit}
                tileClassName={second.tileClassName}
                className="h-[240px] md:h-[420px]"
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
                {locale === "id" ? "Yang Anda terima" : "What you get"}
              </h2>
            </Reveal>

            <ul className="mt-6 flex flex-col gap-2">
              {service.deliverables.map((item, position) => (
                <li key={item}>
                  <Reveal delay={(position % 4) * 70}>
                    <div className="rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black">
                      {item}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 md:col-span-6 md:mt-0">
            <Reveal delay={90}>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Cara kami bekerja" : "How we work"}
              </h2>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Setiap engagement punya tim yang jelas dan ritme yang disepakati sejak awal. Anda tahu siapa yang mengerjakan apa, dan apa yang terjadi setiap minggu."
                  : "Every engagement has a named team and an agreed rhythm from the first week. You know who is doing what, and what happens every Monday."}
              </p>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Kami mulai dari masalah yang layak diselesaikan, lalu menentukan apa yang harus dibangun, baru memilih tumpukan teknologinya dan menulis kodenya."
                  : "We start from the problem worth solving, then decide what has to be built, and only then reach for the stack."}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-lg bg-innovation-orange px-3 py-2 text-small font-semibold text-pure-black transition-colors hover:bg-flame-red"
                >
                  {site.nav.cta.label}
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center rounded-lg bg-deep-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-graphite"
                >
                  {locale === "id" ? "Semua layanan" : "All services"}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <Picture
            src={third.src}
            alt={third.alt}
            width={third.width}
            height={third.height}
            grayscale={third.grayscale}
            fit={third.fit}
            tileClassName={third.tileClassName}
            className="mt-2 h-[220px] md:h-[300px]"
          />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {locale === "id" ? "Layanan lainnya" : "Other services"}
          </h2>
        </Reveal>

        <div className="mt-6 grid gap-2 md:grid-cols-2">
          {others.map((other, position) => (
            <Reveal key={other.slug} delay={(position % 4) * 70}>
              <Link
                href={`/services/${other.slug}`}
                className="group flex h-full flex-col gap-2 rounded-lg bg-graphite p-3 transition-colors hover:bg-charcoal"
              >
                <span className="font-display text-title font-bold text-soft-white">
                  {other.name}
                </span>
                <span className="max-w-[46ch] text-small text-silver">
                  {other.short}
                </span>
              </Link>
            </Reveal>
          ))}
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
