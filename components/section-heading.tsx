type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-amber-300/80">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      <p className="mt-3 text-base leading-7 text-zinc-400">{description}</p>
    </div>
  );
}
