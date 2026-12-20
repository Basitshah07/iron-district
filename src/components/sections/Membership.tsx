"use client";
import { Check } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import { plans } from "@/data/content";
import { useTrialSelection } from "@/components/TrialSelection";

export default function Membership() {
  const { choosePlan } = useTrialSelection();
  return (
    <section id="membership" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Membership" title="Simple Monthly Plans" description="No long lock-in. Pick the level of coaching that fits your goals — start with a free trial." />
        <p className="mt-4 inline-block border border-line px-3 py-1.5 text-xs font-semibold tracking-wider text-muted uppercase">Demonstration pricing — sample rates in PKR</p>
        <ul className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id}
              className={`relative flex flex-col border p-8 transition-all duration-300 hover:-translate-y-1 ${plan.recommended ? "border-accent bg-card shadow-[0_0_40px_rgba(217,45,32,0.15)]" : "border-line bg-card hover:border-accent"}`}>
              {plan.recommended && (
                <span className="absolute -top-3.5 left-8 bg-accent px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">Recommended</span>
              )}
              <h3 className="font-display text-3xl tracking-wide text-white">{plan.name}</h3>
              <p className="mt-4 text-white">
                <span className="text-sm font-semibold text-muted">Rs.</span>{" "}
                <span className="font-display text-5xl tracking-wide">{plan.price.toLocaleString("en-PK")}</span>{" "}
                <span className="text-sm text-muted">/ month</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {plan.benefits.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm text-muted"><Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />{b}</li>
                ))}
              </ul>
              <button type="button" onClick={() => choosePlan(plan.name)}
                aria-label={`Choose ${plan.name} membership and book a free trial`}
                className={`mt-8 inline-flex min-h-11 items-center justify-center px-7 py-3 text-sm font-semibold tracking-wider uppercase transition-colors ${plan.recommended ? "bg-accent text-white hover:bg-accent-dark" : "border border-white/40 text-white hover:border-accent hover:text-accent-light"}`}>
                Start Free Trial
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
