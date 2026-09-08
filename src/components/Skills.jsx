import { skillGroups } from "../data/skills";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section className="section">
      <div className="page">
        <SectionHeading
          kicker="Capabilities"
          title="Practice areas."
          subtitle="Strategy, systems, and digital execution around the engineering work."
        />
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.id} className="surface p-6">
              <h3 className="font-display text-2xl text-snow">{group.title}</h3>
              <ul className="mt-5 space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-[15px] text-mist">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
