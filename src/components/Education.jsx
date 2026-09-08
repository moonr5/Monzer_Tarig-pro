import { education } from "../data/education";
import { ImageStrip } from "./MediaBlock";
import LogoMark from "./LogoMark";
import RecordNav from "./RecordNav";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section className="section">
      <div className="page">
        <RecordNav />
        <SectionHeading
          kicker="Education"
          title="Academic and industrial training."
        />
        <ol className="mt-10 divide-y divide-line border-y border-line md:mt-14">
          {education.map((item) => (
            <li key={item.id} className="grid gap-6 py-10 md:grid-cols-[11rem_1fr] md:gap-12">
              <p className="text-[13px] text-mist">{item.dates}</p>
              <div>
                <LogoMark src={item.logo} alt={`${item.institution} logo`} className="mb-4 h-10 w-44" />
                <h3 className="font-display text-2xl text-snow">{item.program}</h3>
                <p className="mt-1 text-[15px] text-mist">{item.institution}</p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">{item.description}</p>
                <ImageStrip images={item.images} alt={item.institution} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
