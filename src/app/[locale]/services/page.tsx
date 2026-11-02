import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/ContactCta";
import { Process } from "@/components/home/Process";
import { Reveal } from "@/components/motion/Reveal";
import { PageHead } from "@/components/ui/PageHead";
import { Picture } from "@/components/ui/Picture";
import { MovingPicture } from "@/components/ui/MovingPicture";
import { Section } from "@/components/ui/Board";
import { getServices, getSiteContent } from "@/lib/content";
import { isLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "id" ? "Layanan" : "Services",
    description:
      locale === "id"
        ? "Enam bidang layanan: pengembangan web, desain UI/UX, perangkat lunak khusus, aplikasi mobile, konsultasi IT, serta cloud dan DevOps."
        : "Six service lines: web development, UI/UX design, custom software, mobile apps, IT consulting, and cloud and DevOps.",
  };
}

export default async function ServicesPage({
  params,
}: PageProps<"/[locale]/services">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);
  const services = getServices(locale);

  return (
    <>
      <PageHead
        locale={locale}
        title={locale === "id" ? "Yang kami bangun" : "What we build"}
        lead={
          locale === "id"
            ? "Enam bidang, satu tim. Anda dapat memesan satu layanan saja, atau menyerahkan seluruh pekerjaan itu kepada kami. Nama yang sama bekerja di semuanya."
            : "Six lines of work, one team. You can take one service on its own, or hand the whole of it over. The same name stands behind all of it."
        }
        aside={
          <Picture
            src="/images/Visual Layanan Monokrom.png"
            alt="The PRUCOPHIN wordmark drawn in orange strokes beside the words Visual Layanan"
            width={2240}
            height={1792}
            grayscale={false}
            fit="contain"
            tileClassName="bg-pure-black"
            className="h-[240px] md:h-[360px]"
          />
        }
      />

      {/* The ledger: one row per discipline, read left to right */}
      <Section>
        <Reveal>
          <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
            {site.headings.services}
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-col gap-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 80}>
              <article
                className={`grid gap-4 rounded-lg p-3 md:grid-cols-12 md:gap-2 ${
                  index % 2 === 0 ? "bg-deep-black" : "bg-graphite"
                }`}
              >
                <div className="md:col-span-5">
                  <h3 className="font-display text-title font-bold leading-snug text-soft-white">
                    {service.name}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-small text-soft-white">
                    {service.short}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <ul className="flex flex-col gap-1">
                    {service.capabilities.slice(0, 4).map((capability) => (
                      <li key={capability} className="text-small text-soft-white">
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-3 md:flex md:flex-col md:items-start md:justify-between">
                  <div>
                    <p className="text-caption text-silver">
                      {locale === "id" ? "Yang Anda terima" : "What you get"}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {service.deliverables.map((item) => (
                        <li key={item} className="text-small text-soft-white">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1 rounded-lg bg-pure-black px-3 py-2 text-small font-semibold text-soft-white transition-colors hover:bg-charcoal"
                  >
                    {locale === "id" ? "Rinciannya" : "The detail"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <Picture
            src="/images/tanjung-priok-container-terminal-2006.jpg"
            alt="The container terminal at Tanjung Priok, the port that serves Jakarta"
            width={1920}
            height={1281}
            className="h-[240px] md:h-[360px]"
          />
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-12 md:gap-2">
          <div className="md:col-span-5">
            <Reveal>
              <Picture
                src="/images/bandung-jakarta-container-train-in-early-2000s.jpg"
                alt="A container train running from Bandung to the port of Tanjung Priok"
                width={1920}
                height={1515}
                className="h-[260px] md:h-[440px]"
              />
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={90}>
              <h2 className="font-display text-headline font-extrabold leading-tight text-soft-white">
                {locale === "id" ? "Satu tim, satu standar." : "One team, one standard."}
              </h2>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Kami tidak meneruskan project ke tim lain. Orang yang menyusun lingkup kerja Anda adalah orang yang mengerjakannya, dan tim yang sama membawa setiap layanan ke standar yang sama."
                  : "We do not pass projects down a chain. The people who scope your work are the people who deliver it, and the same team carries every service line to the same standard."}
              </p>
              <p className="mt-4 max-w-[52ch] text-body text-soft-white">
                {locale === "id"
                  ? "Karena itu layanan ini bisa berdiri sendiri satu per satu, atau disusun menjadi satu engagement: dari riset pengguna sampai pipeline yang menjalankannya."
                  : "That is why these lines work on their own, one at a time, or assembled into a single engagement: from the user research to the pipeline that runs it."}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <Reveal>
          <MovingPicture />
        </Reveal>
      </Section>

      <Process locale={locale} />

      <ContactCta locale={locale} />
    </>
  );
}
