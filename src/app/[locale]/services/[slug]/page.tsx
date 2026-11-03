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
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
    {
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
    {
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
    {
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
    {
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
    {
      src: "/images/Banner Think Wisely Build Meaningfully.png",
      alt: "Think Wisely. Build Meaningfully. — the PRUCOPHIN brand banner",
      width: 3552,
      height: 1184,
      grayscale: true,
      fit: "contain",
      tileClassName: "bg-pure-black",
    },
  ];

/*
  Each service carries its own illustration on the cover, so a discipline
  opens on the artwork that names it rather than a shared city photograph.

  The illustrations are square and carry their own dark ground, so the tile
  keeps the page's surface tone and the artwork sits inside it as a picture.
*/
const SERVICE_ILLUSTRATIONS: Record<
  string,
  {
    src: string;
    alt: string;
    width: number;
    height: number;
    grayscale: boolean;
    fit: "cover" | "contain";
    tileClassName: string;
  }
> = {
  "web-development": {
    src: "/images/Ilustrasi Web Development.png",
    alt: "Ilustrasi Web Development — a PRUCOPHIN brand illustration of a web interface being assembled",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "ui-ux-design": {
    src: "/images/Ilustrasi UI UX Design.png",
    alt: "Ilustrasi UI UX Design — a PRUCOPHIN brand illustration of a wireframe being drawn",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "custom-software-development": {
    src: "/images/Ilustrasi Custom Software Development.png",
    alt: "Ilustrasi Custom Software Development — a PRUCOPHIN brand illustration of layered system blocks",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "mobile-app-development": {
    src: "/images/Ilustrasi Mobile App Development.png",
    alt: "Ilustrasi Mobile App Development — a PRUCOPHIN brand illustration of a phone with an interface being laid out",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "it-consulting": {
    src: "/images/Ilustrasi IT Consulting.png",
    alt: "Ilustrasi IT Consulting — a PRUCOPHIN brand illustration of a system being reviewed",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
  "cloud-devops": {
    src: "/images/Ilustrasi Cloud dan DevOps.png",
    alt: "Ilustrasi Cloud dan DevOps — a PRUCOPHIN brand illustration of a deployment pipeline",
    width: 2048,
    height: 2048,
    grayscale: false,
    fit: "contain",
    tileClassName: "bg-deep-black",
  },
};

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
  const second = SERVICE_ILLUSTRATIONS[service.slug] ?? PICTURES[(index + 3) % PICTURES.length];
  const third = PICTURES[(index + 1) % PICTURES.length];
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHead
        locale={locale}
        title={service.name}
        lead={service.description}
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
                className="h-[240px] md:h-[500px]"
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
            className="mt-2 aspect-[3/1] w-full"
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
