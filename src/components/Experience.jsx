import { Link } from "react-router-dom";
import { experience } from "../data/experience";
import { ImageStrip } from "./MediaBlock";
import LogoMark from "./LogoMark";
import RecordNav from "./RecordNav";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="section bg-ink-soft">
      <div className="page">
        <RecordNav />
        <SectionHeading
          kicker="Experience"
          title="Professional history."
          subtitle="Current roles, the Siemens internship, and earlier operations."
        />
        <ol className="mt-10 divide-y divide-line border-y border-line md:mt-14">
          {experience.map((item) => (
            <li key={item.id} className="grid gap-6 py-10 md:grid-cols-[11rem_1fr] md:gap-12">
              <p className="text-[13px] text-mist">{item.dates}</p>
              <div>
                <div className="mb-4">
                  <LogoMark src={item.logo} alt={`${item.company} logo`} className="h-10 w-40" />
                </div>
                <h3 className="font-display text-2xl text-snow">{item.role}</h3>
                <p className="mt-1 text-[15px] text-mist">{item.company}</p>
                <ul className="mt-5 max-w-2xl space-y-2 text-[15px] leading-relaxed text-mist">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ImageStrip images={item.images} alt={item.company} />
                {item.href ? (
                  <Link to={item.href} className="mt-4 inline-block text-[15px] text-accent">
                    Open case study
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
