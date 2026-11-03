"use client";

import { useState } from "react";
import type { EngagementModel, Service, SiteContent } from "@/lib/content";

type FormCopy = SiteContent["contact"]["form"];
type FieldName =
  | "name"
  | "email"
  | "company"
  | "services"
  | "engagement"
  | "budget"
  | "timeline"
  | "description";

const DESCRIPTION_LIMIT = 600;

/*
  The browser's own select arrow is drawn hard against the right edge and
  ignores the field padding, so the chevron is drawn here instead and the
  native one is switched off.
*/
const selectClass =
  "w-full appearance-none rounded-lg bg-charcoal px-3 py-2 pr-6 text-body text-soft-white outline-none transition-colors focus:bg-graphite";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute right-2 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-silver"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Select({
  value,
  onChange,
  invalid,
  children,
}: {
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mt-1">
      <select
        className={selectClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid ? true : undefined}
      >
        {children}
      </select>
      <Chevron />
    </div>
  );
}

/*
  Label and Error live at module scope on purpose: a component declared
  inside the form is a new component type on every render, which React
  throws away and rebuilds, taking its state with it.
*/
function FieldLabel({
  name,
  copy,
  children,
}: {
  name: FieldName;
  copy: FormCopy;
  children: React.ReactNode;
}) {
  return (
    <span className="block text-caption font-semibold text-soft-white">
      {children}
      {name === "services" ? (
        <span className="ml-1 font-normal text-silver">({copy.required})</span>
      ) : null}
    </span>
  );
}

function FieldError({
  name,
  errors,
  copy,
}: {
  name: FieldName;
  errors: Partial<Record<FieldName, boolean>>;
  copy: FormCopy;
}) {
  if (!errors[name]) {
    return null;
  }

  return (
    <p className="mt-1 text-caption text-flame-red">
      {name === "email" ? copy.emailError : copy.requiredError}
    </p>
  );
}

/*
  The site has no mail transport behind it, so the inquiry leaves the way the
  rest of the site's contact points work: the visitor's own mail client,
  opened with every answer already filled in. The fields are validated here
  first, so nobody sends an empty form to the team.
*/
export function ContactForm({
  form,
  services,
  engagementModels,
  budgetOptions,
  timelineOptions,
  recipient,
}: {
  form: FormCopy;
  services: Service[];
  engagementModels: EngagementModel[];
  budgetOptions: string[];
  timelineOptions: string[];
  recipient: string;
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    services: [] as string[],
    engagement: "",
    budget: "",
    timeline: "",
    description: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sent, setSent] = useState(false);

  function set(name: string, value: string | string[]) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: false }));
  }

  function toggleService(slug: string) {
    setValues((current) => ({
      ...current,
      services: current.services.includes(slug)
        ? current.services.filter((item) => item !== slug)
        : [...current.services, slug],
    }));
    setErrors((current) => ({ ...current, services: false }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: Partial<Record<FieldName, boolean>> = {};

    if (!values.name.trim()) next.name = true;
    if (!values.company.trim()) next.company = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = true;
    if (values.services.length === 0) next.services = true;
    if (!values.engagement) next.engagement = true;
    if (!values.budget) next.budget = true;
    if (!values.timeline) next.timeline = true;
    if (values.description.trim().length < 20) next.description = true;

    setErrors(next);

    if (Object.keys(next).length > 0) {
      return;
    }

    const nameOf = (slug: string) =>
      services.find((service) => service.slug === slug)?.name ?? slug;

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Company: ${values.company}`,
      `Services: ${values.services.map(nameOf).join(", ")}`,
      `Engagement model: ${values.engagement}`,
      `Budget: ${values.budget}`,
      `Timeline: ${values.timeline}`,
      "",
      values.description,
    ].join("\n");

    const subject = encodeURIComponent(
      `Project inquiry: ${values.services.map(nameOf).join(", ")}`,
    );

    setSent(true);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "w-full rounded-lg bg-charcoal px-3 py-2 text-body text-soft-white outline-none transition-colors placeholder:text-silver focus:bg-graphite";

  const remaining = DESCRIPTION_LIMIT - values.description.length;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
      {sent ? (
        <p className="rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black">
          {form.mailNotice}
        </p>
      ) : null}

      <div className="grid gap-2 md:grid-cols-2">
        <div>
          <FieldLabel name="name" copy={form}>{form.name}</FieldLabel>
          <input
            className={`mt-1 ${inputClass}`}
            value={values.name}
            onChange={(event) => set("name", event.target.value)}
            placeholder={form.namePlaceholder}
            aria-invalid={errors.name ? true : undefined}
          />
          <FieldError name="name" errors={errors} copy={form} />
        </div>

        <div>
          <FieldLabel name="email" copy={form}>{form.email}</FieldLabel>
          <input
            type="email"
            className={`mt-1 ${inputClass}`}
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
            placeholder={form.emailPlaceholder}
            aria-invalid={errors.email ? true : undefined}
          />
          <FieldError name="email" errors={errors} copy={form} />
        </div>

        <div>
          <FieldLabel name="company" copy={form}>{form.company}</FieldLabel>
          <input
            className={`mt-1 ${inputClass}`}
            value={values.company}
            onChange={(event) => set("company", event.target.value)}
            placeholder={form.companyPlaceholder}
            aria-invalid={errors.company ? true : undefined}
          />
          <FieldError name="company" errors={errors} copy={form} />
        </div>

        <div>
          <FieldLabel name="engagement" copy={form}>{form.engagement}</FieldLabel>
          <Select
            value={values.engagement}
            onChange={(value) => set("engagement", value)}
            invalid={errors.engagement}
          >
            <option value="">{form.engagementPlaceholder}</option>
            {engagementModels.map((model) => (
              <option key={model.slug} value={model.name}>
                {model.name}
              </option>
            ))}
          </Select>
          <FieldError name="engagement" errors={errors} copy={form} />
        </div>
      </div>

      <div>
        <FieldLabel name="services" copy={form}>{form.services}</FieldLabel>
        <div className="mt-1 flex flex-wrap gap-1">
          {services.map((service) => {
            const checked = values.services.includes(service.slug);

            return (
              <label
                key={service.slug}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-small transition-colors ${
                  checked
                    ? "bg-innovation-orange font-semibold text-pure-black"
                    : "bg-charcoal text-soft-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(service.slug)}
                  className="h-4 w-4 accent-innovation-orange"
                />
                {service.name}
              </label>
            );
          })}
        </div>
        <FieldError name="services" errors={errors} copy={form} />
      </div>

      <div className="grid gap-2 md:grid-cols-2">
        <div>
          <FieldLabel name="budget" copy={form}>{form.budget}</FieldLabel>
          <Select
            value={values.budget}
            onChange={(value) => set("budget", value)}
            invalid={errors.budget}
          >
            <option value="">{form.budgetPlaceholder}</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError name="budget" errors={errors} copy={form} />
        </div>

        <div>
          <FieldLabel name="timeline" copy={form}>{form.timeline}</FieldLabel>
          <Select
            value={values.timeline}
            onChange={(value) => set("timeline", value)}
            invalid={errors.timeline}
          >
            <option value="">{form.timelinePlaceholder}</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError name="timeline" errors={errors} copy={form} />
        </div>
      </div>

      <div>
        <FieldLabel name="description" copy={form}>{form.description}</FieldLabel>
        <textarea
          rows={5}
          maxLength={DESCRIPTION_LIMIT}
          className={`mt-1 ${inputClass} resize-y`}
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
          placeholder={form.descriptionPlaceholder}
          aria-invalid={errors.description ? true : undefined}
        />
        <div className="mt-1 flex items-center justify-between gap-2">
          <FieldError name="description" errors={errors} copy={form} />
          <span className="ml-auto text-caption text-silver">
            {form.charactersLeft.replace("{n}", String(remaining))}
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-fit items-center justify-center rounded-lg bg-innovation-orange px-4 py-3 text-body font-semibold text-pure-black transition-colors hover:bg-flame-red"
      >
        {form.submit}
      </button>
    </form>
  );
}
