import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";

const highlights = [
  "Modern equipment",
  "Experienced coaching",
  "Clean training environment",
  "Flexible training options",
];

export default function About() {
  return (
    <section id="about" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/gym-interior.jpg"
              alt="The IRON DISTRICT training floor with treadmills, benches and strength equipment"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 hidden h-24 w-24 border-b-4 border-l-4 border-accent sm:block" />
          <div className="absolute right-3 -bottom-8 w-36 border-4 border-iron sm:w-48 lg:-right-8">
            <Image
              src="/images/dumbbell-rack.jpg"
              alt="Rows of dumbbells on the free-weights rack"
              width={640}
              height={427}
              sizes="192px"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>

        <div className="pt-6 sm:pt-10 lg:pt-0">
          <SectionHeading
            eyebrow="About the District"
            title="More Than a Gym. A Standard."
          />
          <p className="mt-6 leading-relaxed text-muted">
            IRON DISTRICT FITNESS is built for people who take their training seriously —
            whether it is your first session or your five-hundredth. A focused floor,
            well-maintained equipment and structured programs give every workout a purpose.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Our mission is simple: make disciplined training accessible. No intimidation,
            no guesswork — clear programs, honest coaching and a community that shows up
            for each other, every single day.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium text-white">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-accent">
                  <Check size={14} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
