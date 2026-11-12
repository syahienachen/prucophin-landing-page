"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/entity";

/**
 * There is no backend yet, so the field opens an email with the visitor's
 * address in the body. The enquiry still reaches the team.
 */
export function InquiryField({
  placeholder,
  submitLabel,
  emailLabel,
}: {
  placeholder: string;
  submitLabel: string;
  emailLabel: string;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email");
      return;
    }

    setError(null);
    const subject = encodeURIComponent("Project inquiry");
    const body = encodeURIComponent(
      `Business email: ${email}\n\nTell us about the project here.`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-[420px]">
      <label htmlFor="inquiry-email" className="sr-only">
        {emailLabel}
      </label>
      <div className="flex items-stretch overflow-hidden rounded-lg bg-soft-white">
        <input
          id="inquiry-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "inquiry-email-error" : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-small text-pure-black outline-none placeholder:text-pure-black/50"
        />
        <button
          type="submit"
          className="shrink-0 bg-pure-black px-3 py-3 text-small font-semibold text-soft-white transition-colors hover:bg-charcoal"
        >
          {submitLabel}
        </button>
      </div>
      {error ? (
        <p id="inquiry-email-error" className="mt-2 text-caption text-pure-black/80">
          {emailLabel}
        </p>
      ) : null}
    </form>
  );
}
