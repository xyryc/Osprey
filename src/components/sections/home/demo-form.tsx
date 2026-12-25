"use client";

import { useId, useState, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const teamSizes = ["1–10", "11–50", "51–200", "200+"];
const inputStyle = "h-6 w-full min-w-0 bg-transparent type-body-m outline-none placeholder:text-ink-faint";

export function DemoForm() {
  const [sent, setSent] = useState(false);
  const sizeLabel = useId();

  return (
    <Reveal
      delay={0.4}
      className="overflow-clip rounded-[32px] bg-surface px-6 py-10 tab:px-8 desk:w-[520px] desk:shrink-0 desk:px-10"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <h3 className="type-heading-l">Book a 30-minute demo</h3>
          <p className="type-body-m text-ink-soft">Pick a time on the next screen.</p>
        </div>

        <div className="flex flex-col gap-3 tab:flex-row">
          <Field label="First name">
            <input name="firstName" autoComplete="given-name" required placeholder="Maya" className={inputStyle} />
          </Field>
          <Field label="Last name">
            <input name="lastName" autoComplete="family-name" required placeholder="Rivera" className={inputStyle} />
          </Field>
        </div>
        <Field label="Work email">
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="maya@company.com"
            className={inputStyle}
          />
        </Field>
        <Field label="Company">
          <input
            name="company"
            autoComplete="organization"
            required
            placeholder="Company name"
            className={inputStyle}
          />
        </Field>

        <div role="radiogroup" aria-labelledby={sizeLabel} className="flex flex-col gap-2">
          <span id={sizeLabel} className="type-label-s">
            Sales team size
          </span>
          <div className="grid grid-cols-2 gap-2 tab:grid-cols-4">
            {teamSizes.map((size) => (
              <label
                key={size}
                className="relative hairline flex cursor-pointer justify-center rounded-xl bg-subtle py-[11px] type-label-m text-ink-soft transition-colors duration-[250ms] after:transition-colors after:duration-[250ms] has-checked:bg-surface has-checked:text-ink has-checked:after:border-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
              >
                <input
                  type="radio"
                  name="teamSize"
                  value={size}
                  defaultChecked={size === "11–50"}
                  className="sr-only"
                />
                {size}
              </label>
            ))}
          </div>
        </div>

        <Field label="What would you like to see?" className="h-[50px]">
          <textarea
            name="notes"
            rows={1}
            placeholder="e.g. finding fintech accounts that are hiring SDRs"
            className={`${inputStyle} block resize-none`}
          />
        </Field>

        <div aria-live="polite" className="flex">
          <Button
            type="submit"
            variant={sent ? "lime" : "dark"}
            icon={sent ? undefined : "arrow-up-right"}
            className={sent ? "min-w-full [&>span]:text-[#666]" : "min-w-full hover:bg-inverse-raised"}
          >
            {sent ? "Thanks — we’ll be in touch within a day" : "Book my demo"}
          </Button>
        </div>
        <p className="type-caption text-ink-faint">By submitting, you agree to our Terms and Privacy Policy.</p>
      </form>
    </Reveal>
  );
}

function Field({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className="flex flex-1 flex-col gap-2">
      <span className="type-label-s">{label}</span>
      <span className={`relative hairline block cursor-text rounded-xl bg-subtle px-3.5 py-3 ${className}`}>
        {children}
      </span>
    </label>
  );
}
