type Props = { eyebrow: string; title: string; description?: string };

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent-light">
        <span aria-hidden="true" className="h-px w-10 bg-accent" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-white sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-4 leading-relaxed text-muted">{description}</p> : null}
    </div>
  );
}
