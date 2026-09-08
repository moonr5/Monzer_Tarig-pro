import { overview, pillars, stats } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function Overview() {
  return (
    <section className="section">
      <div className="page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading kicker="About" title={overview.heading} />
          <div className="space-y-6">
            {overview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-relaxed text-mist md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.id} className="surface p-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">{pillar.number}</p>
              <h3 className="mt-3 font-display text-2xl text-snow">{pillar.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{pillar.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="rounded-3xl bg-sky/70 p-6">
              <p className="font-display text-4xl text-snow">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-[13px] font-medium text-snow">{stat.label}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-mist">{stat.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
