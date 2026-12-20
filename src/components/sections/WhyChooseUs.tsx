import { CalendarClock, Dumbbell, HeartHandshake, Trophy } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";

const features = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description:
      "A complete strength and cardio floor, maintained daily so your session never waits on a broken machine.",
  },
  {
    icon: Trophy,
    title: "Professional Training",
    description:
      "Structured programs and coaching cues that keep your form safe and your progress measurable.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Membership",
    description:
      "Monthly plans that fit student and professional schedules alike — train early, late, or between classes.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Environment",
    description:
      "A disciplined but welcoming floor where beginners are coached, not judged, and regulars push each other.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built for People Who Show Up"
          description="Everything at the District is designed around one thing: consistent, progressive training."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <span className="flex h-12 w-12 items-center justify-center bg-accent/10 text-accent-light transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl tracking-wide text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
              <span aria-hidden="true" className="mt-5 block h-0.5 w-8 bg-accent transition-all duration-300 group-hover:w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
