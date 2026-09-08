export default function ProjectCover({ name, category, className = "" }) {
  return (
    <div
      className={`flex min-h-52 flex-col justify-end bg-ink-soft p-6 md:min-h-72 ${className}`}
    >
      {category ? (
        <p className="text-[11px] uppercase tracking-[0.16em] text-accent">{category}</p>
      ) : null}
      <p className="mt-2 font-display text-2xl leading-tight text-snow md:text-3xl">{name}</p>
    </div>
  );
}
