import Reveal from "@/components/Reveal";

export default function SectionHeading({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {index}
        </span>
        <h2 className="font-display text-3xl leading-none text-fg sm:text-4xl">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </Reveal>
  );
}