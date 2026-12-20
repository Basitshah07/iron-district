import Image from "next/image";
import SectionHeading from "@/components/layout/SectionHeading";
import SocialIcons from "@/components/ui/SocialIcons";
import { trainers } from "@/data/content";

export default function Trainers() {
  return (
    <section id="trainers" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Our Trainers" title="Coaches in Your Corner" description="Experienced coaching for every level — from your first session to your next personal record." />
        <p className="mt-4 inline-block border border-line px-3 py-1.5 text-xs font-semibold tracking-wider text-muted uppercase">Demo content — fictional trainer profiles</p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <li key={t.name} className="group border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={t.image} alt={t.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-12 bg-accent transition-all duration-300 group-hover:w-full" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl tracking-wide text-white">{t.name}</h3>
                <p className="mt-1 text-xs font-semibold tracking-wider text-accent-light uppercase">{t.specialty}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.bio}</p>
                <div className="mt-5"><SocialIcons label={`${t.name} social links (demo)`} /></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
