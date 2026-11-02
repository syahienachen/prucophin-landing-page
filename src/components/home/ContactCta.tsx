import Image from "next/image";
import { InquiryField } from "@/components/home/InquiryField";
import { Section } from "@/components/ui/Board";
import { getSiteContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function ContactCta({ locale }: { locale: Locale }) {
  const { contact, nav } = getSiteContent(locale);

  return (
    <Section bleed>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
        {/* Left flank: a photograph that drifts */}
        <div className="drift min-w-0 overflow-hidden rounded-lg bg-graphite md:col-span-3 md:h-[360px]">
          <Image
            src="/images/tanjung-priok-container-terminal-2006.jpg"
            alt="Container cranes at Tanjung Priok, the port of Jakarta"
            width={1920}
            height={1281}
            className="h-full w-full object-cover grayscale"
          />
        </div>

        {/* The action tile */}
        <div className="flex min-w-0 flex-col justify-center gap-4 rounded-lg bg-innovation-orange p-4 md:col-span-6 md:h-[360px] md:p-6">
          <h2 className="font-display text-headline font-extrabold leading-tight text-pure-black">
            {contact.title}
          </h2>
          <p className="max-w-[60ch] text-small text-pure-black">
            {contact.description}
          </p>
          <InquiryField
            placeholder={contact.form.emailPlaceholder}
            submitLabel={contact.form.submit}
            emailLabel={contact.form.email}
          />
        </div>

        {/* Right flank: a flat field of colour */}
        <div className="flex min-w-0 flex-col justify-end gap-2 rounded-lg bg-flame-red p-3 md:col-span-3 md:h-[360px]">
          <p className="font-display text-title font-bold leading-tight text-pure-black">
            {nav.cta.label}
          </p>
        </div>
      </div>
    </Section>
  );
}
