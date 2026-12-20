import Link from "next/link";
import { gym } from "@/data/gym";

export default function LegalPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.3em] text-accent-light uppercase">{gym.name}</p>
      <h1 className="mt-4 font-display text-5xl tracking-wide text-white">{title}</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-muted">
        {paragraphs.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
      </div>
      <Link href="/" className="mt-10 inline-flex min-h-11 items-center border border-white/40 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:border-accent hover:text-accent-light">
        Back to Home
      </Link>
    </main>
  );
}
