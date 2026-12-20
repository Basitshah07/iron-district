import Image from "next/image";
import { ArrowRight, CalendarCheck, Clock, Users } from "lucide-react";
import Button from "@/components/ui/Button";

const trustIndicators = [
  { icon: CalendarCheck, label: "Free trial session" },
  { icon: Users, label: "All fitness levels welcome" },
  { icon: Clock, label: "Open 7 days a week" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      <Image
        src="/images/hero-deadlift.jpg"
        alt="An athlete preparing to deadlift a loaded barbell on a dark gym floor"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-iron via-iron/80 to-iron/30" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-iron to-transparent" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pt-36 pb-24 sm:px-8">
        <p className="hero-rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.34em] text-accent-light">
          <span aria-hidden="true" className="h-px w-10 bg-accent" />
          Iron District Fitness Club
        </p>
        <h1 className="hero-rise hero-rise-delay-1 mt-6 max-w-3xl font-display text-6xl leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-8xl">
          Build Your <span className="text-accent-light">Stronger</span> Self.
        </h1>
        <p className="hero-rise hero-rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-white/85">
          Train with purpose. Push your limits. Become stronger every day.
        </p>
        <div className="hero-rise hero-rise-delay-3 mt-10 flex flex-wrap gap-4">
          <Button href="#trial">
            Join Now <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button href="#programs" variant="outline">
            Explore Programs
          </Button>
        </div>
        <ul className="hero-rise hero-rise-delay-3 mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {trustIndicators.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-sm font-medium text-white/85">
              <Icon size={18} className="text-accent-light" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
