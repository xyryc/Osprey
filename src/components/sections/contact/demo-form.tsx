"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";

const teamSizes = ["1–10", "11–50", "51–200", "200+"];
const interests = ["Lead discovery", "AI scoring", "Intent signals", "Enrichment", "Sequences", "Copilot"];
const preselectedInterests = ["Lead discovery", "Intent signals"];

const choice =
  "relative hairline cursor-pointer after:transition-colors after:duration-250 transition-colors duration-250 has-checked:after:border-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";

/** Demo request form. It checks the required fields but does not send anything anywhere. */
export function DemoForm() {
  const [sent, setSent] = useState(false);
  return (
    <Reveal
      as="form"
      on="load"
      delay={0.55}
      className="flex w-full flex-col gap-[22px] rounded-[32px] bg-surface p-9 desk:w-[580px]"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Steps />

      <div className="grid gap-3 tab:grid-cols-2">
        <Field label="First name" autoComplete="given-name" placeholder="Maya" required />
        <Field label="Last name" autoComplete="family-name" placeholder="Rivera" required />
      </div>
      <Field label="Work email" type="email" autoComplete="email" placeholder="maya@company.com" required />
      <div className="grid gap-3 tab:grid-cols-2">
        <Field label="Company" autoComplete="organization" placeholder="Company name" />
        <Field label="Role" autoComplete="organization-title" placeholder="Your role" />
      </div>

      <fieldset>
        <legend className="mb-2 type-label-s">Sales team size</legend>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3 tab:grid-cols-4">
          {teamSizes.map((size) => (
            <label
              key={size}
              className={`${choice} rounded-xl bg-subtle py-[11px] text-center type-label-m text-ink-soft has-checked:bg-surface has-checked:text-ink`}
            >
              <input
                type="radio"
                name="Sales team size"
                value={size}
                defaultChecked={size === "11–50"}
                className="sr-only"
              />
              {size}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 type-label-s">What are you interested in?</legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => (
            <label
              key={interest}
              className={`${choice} rounded-full px-3.5 py-2 type-label-s has-checked:bg-lime-soft`}
            >
              <input
                type="checkbox"
                name="What are you interested in?"
                value={interest}
                defaultChecked={preselectedInterests.includes(interest)}
                className="sr-only"
              />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>

      <Labelled label="Anything else?">
        <textarea
          name="Message"
          required
          placeholder="Tell us about your goals or current stack"
          className="block h-[72px] w-full resize-none type-body-m outline-none placeholder:text-ink-faint"
        />
      </Labelled>

      <button
        type="submit"
        disabled={sent}
        className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-2 py-3.5 type-label-m transition-colors duration-[350ms] ease-out-quint disabled:cursor-default ${sent ? "bg-lime text-[#666]" : "bg-ink text-white hover:bg-inverse-raised"}`}
      >
        <span role="status">{sent ? "Thanks — we’ll be in touch within a day" : "Book my demo"}</span>
        {!sent && <Icon name="arrow-up-right" />}
      </button>

      <p className="type-caption text-ink-faint">By submitting, you agree to our Terms and Privacy Policy.</p>
    </Reveal>
  );
}

function Steps() {
  return (
    <ol className="flex items-center gap-2 type-label-s">
      <li aria-current="step" className="flex items-center gap-2">
        <StepNumber className="bg-ink text-white">1</StepNumber>
        Your details
      </li>
      <li aria-hidden data-grow="x" className="h-px w-8 bg-line-strong" />
      <li className="flex items-center gap-2 text-ink-faint">
        <StepNumber className="bg-muted text-ink-soft">2</StepNumber>
        Pick a time
      </li>
    </ol>
  );
}

function StepNumber({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`flex size-[22px] items-center justify-center rounded-full type-caption ${className}`}>
      {children}
    </span>
  );
}

function Field({ label, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <Labelled label={label}>
      <input
        name={label}
        className="block h-6 w-full type-body-m text-ellipsis outline-none placeholder:text-ink-faint"
        {...input}
      />
    </Labelled>
  );
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="type-label-s">{label}</span>
      <span className="relative hairline block rounded-xl bg-subtle px-3.5 py-3">{children}</span>
    </label>
  );
}
