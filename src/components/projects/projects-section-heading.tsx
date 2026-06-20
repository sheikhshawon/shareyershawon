export function ProjectsSectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.55fr)] lg:items-end">
      <div>
        <p className="text-muted-foreground mb-5 text-xs font-semibold tracking-[0.22em] uppercase">
          {eyebrow}
        </p>
        <h2 className="text-[clamp(2.65rem,5.6vw,5.4rem)] leading-[1.02] font-light tracking-[-0.045em] text-balance">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="text-muted-foreground max-w-md text-base leading-7 lg:pb-2">
          {description}
        </p>
      ) : null}
    </header>
  );
}
