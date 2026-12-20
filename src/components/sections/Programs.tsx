"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Gauge } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import Dialog from "@/components/ui/Dialog";
import { programs, type Program } from "@/data/content";
import { useTrialSelection } from "@/components/TrialSelection";

export default function Programs() {
  const [selected, setSelected] = useState<Program | null>(null);
  const { chooseProgram } = useTrialSelection();
  return (
    <section id="programs" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Training Programs" title="Pick Your Path" description="Six structured programs for every goal and every starting point. Open a program to see what is included." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <li key={p.id} className="group flex flex-col border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt={p.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-iron/85 px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                  <Gauge size={13} aria-hidden="true" className="text-accent-light" /> {p.difficulty}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl tracking-wide text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <button type="button" onClick={() => setSelected(p)} aria-haspopup="dialog"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold tracking-wider text-accent-light uppercase transition-colors hover:text-white">
                  Learn More <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={selected !== null} onClose={() => setSelected(null)} labelledBy="program-dialog-title" wide>
        {selected && (
          <div>
            <div className="relative aspect-[21/9] overflow-hidden">
              <Image src={selected.image} alt={selected.alt} fill sizes="(max-width:768px) 100vw, 768px" className="object-cover" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.3em] text-accent-light uppercase">{selected.difficulty}</p>
              <h3 id="program-dialog-title" className="mt-2 font-display text-4xl tracking-wide text-white">{selected.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{selected.description}</p>
              <h4 className="mt-6 text-sm font-semibold tracking-wider text-white uppercase">What&apos;s included</h4>
              <ul className="mt-3 space-y-2">
                {selected.included.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-muted"><Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />{item}</li>
                ))}
              </ul>
              <h4 className="mt-6 text-sm font-semibold tracking-wider text-white uppercase">Who it&apos;s for</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{selected.whoFor}</p>
              <button type="button"
                onClick={() => { const title = selected.title; setSelected(null); chooseProgram(title); }}
                className="mt-8 inline-flex min-h-11 items-center gap-2 bg-accent px-7 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent-dark">
                Book a Free Trial <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
