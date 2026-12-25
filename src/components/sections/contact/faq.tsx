import { Accordion, type AccordionEntry } from "@/components/ui/accordion";
import { site } from "@/lib/site";

const questions: AccordionEntry[] = [
  {
    question: "How long is the demo?",
    answer: `30 minutes. Bring your ICP and a few target accounts — we’ll show you ${site.name} on real data.`,
  },
  {
    question: `Can I try ${site.name} without a call?`,
    answer:
      "Absolutely. Start a 14-day free trial — no credit card and no sales call. You can book a walkthrough later if you want one.",
  },
  {
    question: "Do you offer onboarding?",
    answer:
      "Every Growth and Scale plan includes guided onboarding: CRM sync, ICP setup and a live training session for your team.",
  },
];

export function Faq() {
  return (
    <section
      data-section="FAQ"
      aria-label="Frequently asked questions"
      className="px-5 pt-8 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-[120px]"
    >
      <Accordion items={questions} className="mx-auto max-w-[1200px]" />
    </section>
  );
}
