"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import { faqs } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <SectionHeading eyebrow="FAQ" title="Before Your First Session" />
        <ul className="mt-12 divide-y divide-line border border-line bg-card">
          {faqs.map((faq, i) => {
            const expanded = open === i;
            return (
              <li key={faq.q}>
                <h3>
                  <button type="button" id={`faq-button-${i}`} aria-expanded={expanded} aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex min-h-11 w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white transition-colors hover:text-accent-light">
                    {faq.q}
                    <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-accent-light transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={!expanded}
                  className="grid transition-all duration-300">
                  <p className="px-6 pb-6 leading-relaxed text-muted">{faq.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
