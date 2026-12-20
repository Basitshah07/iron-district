import SectionHeading from "@/components/layout/SectionHeading";
import StarRating from "@/components/ui/StarRating";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Testimonials" title="Members Who Show Up" />
        <p className="mt-4 inline-block border border-line px-3 py-1.5 text-xs font-semibold tracking-wider text-muted uppercase">Sample testimonials — demonstration content</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name} className="flex flex-col border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent">
              <StarRating rating={t.rating} />
              <blockquote className="mt-4 flex-1 leading-relaxed text-white/90">“{t.review}”</blockquote>
              <p className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center bg-accent/15 font-display text-lg text-accent-light">{t.name.charAt(0)}</span>
                <span className="text-sm font-semibold tracking-wider text-white uppercase">{t.name}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
