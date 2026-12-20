"use client";
import { useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/layout/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { gallery } from "@/data/content";

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <section id="gallery" className="bg-iron py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading eyebrow="Gallery" title="Inside the District" description="A look at the floor, the equipment and the work that happens here every day." />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((img, i) => (
            <li key={img.src + img.caption} className={i === 0 || i === 5 ? "col-span-2 row-span-2" : ""}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Open gallery image: ${img.caption}`}
                className={`group relative block w-full overflow-hidden border border-line text-left transition-colors hover:border-accent ${i === 0 || i === 5 ? "aspect-square lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[4/3]"}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-sm font-semibold tracking-wider text-white uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">{img.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox images={gallery} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </section>
  );
}
