"use client";
import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxImage = { src: string; alt: string; caption: string };
type Props = { images: LightboxImage[]; index: number | null; onClose: () => void; onNavigate: (i: number) => void };

export default function Lightbox({ images, index, onClose, onNavigate }: Props) {
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prev = useCallback(() => { if (index !== null) onNavigate((index - 1 + images.length) % images.length); }, [index, images.length, onNavigate]);
  const next = useCallback(() => { if (index !== null) onNavigate((index + 1) % images.length); }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (index === null) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        const items = [...document.querySelectorAll<HTMLElement>("[data-lightbox] button")];
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener("keydown", onKey); returnFocusRef.current?.focus?.(); };
  }, [index, onClose, prev, next]);

  if (index === null) return null;
  const image = images[index];
  const btn = "inline-flex h-11 w-11 items-center justify-center border border-white/30 bg-iron/80 text-white transition-colors hover:border-accent hover:text-accent-light";
  return (
    <div data-lightbox role="dialog" aria-modal="true" aria-label={`Gallery image: ${image.caption}`}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8" onClick={onClose}>
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className={`${btn} absolute top-4 right-4`}><X size={20} aria-hidden="true" /></button>
      <div className="relative max-h-[76vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <Image src={image.src} alt={image.alt} width={1200} height={800} className="max-h-[76vh] w-full object-contain" />
      </div>
      <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={prev} aria-label="Previous image" className={btn}><ChevronLeft size={20} aria-hidden="true" /></button>
        <p className="min-w-40 text-center text-sm text-white">{image.caption} <span className="text-muted">· {index + 1} / {images.length}</span></p>
        <button type="button" onClick={next} aria-label="Next image" className={btn}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
