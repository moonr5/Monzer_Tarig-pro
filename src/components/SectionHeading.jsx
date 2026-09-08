export default function SectionHeading({ kicker, title, subtitle, wide = false }) {
  const label = kicker.includes("—") ? kicker.split("—")[1].trim() : kicker;

  return (
    <div className={wide ? "max-w-3xl" : "max-w-2xl"}>
      <p className="text-[13px] font-medium text-accent">{label}</p>
      <h2 className="mt-2 font-display text-[2rem] leading-[1.1] text-snow md:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist md:text-base">{subtitle}</p> : null}
    </div>
  );
}
