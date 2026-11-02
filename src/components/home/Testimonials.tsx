import { Section } from "@/components/ui/Board";
import { getSiteContent, getTestimonials } from "@/lib/content";
import type { Locale } from "@/lib/locale";

const BANDS = ["bg-innovation-orange", "bg-flame-red", "bg-deep-red"];

/*
  The blueprint shows a shallow portrait of each speaker. There are no
  client photographs to use, and inventing faces would put words in the
  mouths of people who do not exist, so each frame is a flat colour band
  carrying the speaker's initials.
*/
export function Testimonials({ locale }: { locale: Locale }) {
  const { headings } = getSiteContent(locale);
  const testimonials = getTestimonials(locale);

  return (
    <Section>
      <div className="grid gap-4 md:grid-cols-12">
        <h2 className="text-small text-soft-white md:col-span-2">
          {headings.testimonials}
        </h2>

        <div className="grid gap-2 md:col-span-10 md:grid-cols-10">
          {testimonials.map((testimonial, index) => {
            return (
              <figure
                key={testimonial.company}
                className={`flex flex-col ${
                  index === 0 ? "md:col-span-4" : "md:col-span-3"
                }`}
              >
                <div
                  className={`flex h-[110px] items-center justify-center rounded-lg ${
                    BANDS[index % BANDS.length]
                  }`}
                >
                  <span className="font-display text-title font-extrabold text-pure-black/70">
                    {testimonial.mark}
                  </span>
                </div>
                <figcaption className="mt-2">
                  <p className="text-small text-soft-white">
                    {testimonial.role}
                    <span className="text-silver"> · {testimonial.company}</span>
                  </p>
                  <blockquote className="mt-1 text-small text-soft-white">
                    {testimonial.quote}
                  </blockquote>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
