import Image from "next/image";
import SectionHeading from "@/components/layout/SectionHeading";
import { facilities } from "@/data/content";

export default function Facilities() {
  return (
    <section id="facilities" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Facilities" title="Train in Every Zone" description="Six dedicated areas, one standard: clean, organised and ready when you are." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <li key={f.title} className="group border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={f.image} alt={f.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-12 bg-accent transition-all duration-300 group-hover:w-full" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl tracking-wide text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
