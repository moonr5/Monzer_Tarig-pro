import { LinkedInIcon, ResearchGateIcon } from "./BrandIcons";
import { profile } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="dawn section">
      <div className="page">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <SectionHeading
            kicker="Contact"
            title="For mandates, partnerships, and introductions."
            subtitle="AI systems, strategic projects, industrial IoT, and digital transformation."
          />
          <div className="flex flex-col gap-3 sm:max-w-sm lg:items-end">
            <a href={`mailto:${profile.email}`} className="btn btn-fill w-full">
              Email
            </a>
            <a href={`mailto:${profile.email}`} className="break-all text-[14px] text-mist lg:text-right">
              {profile.email}
            </a>
            <div className="flex gap-6 pt-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[15px] text-snow"
              >
                <LinkedInIcon size={14} />
                LinkedIn
              </a>
              <a
                href={profile.researchgate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[15px] text-snow"
              >
                <ResearchGateIcon size={14} />
                ResearchGate
              </a>
            </div>
            <p className="text-[13px] text-mist">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
