import { certificates } from "../data/certificates";
import LogoMark from "./LogoMark";
import RecordNav from "./RecordNav";
import SectionHeading from "./SectionHeading";

function yearOf(date) {
  return date.match(/\d{4}/)?.[0] ?? "";
}

const groups = certificates.reduce((acc, item) => {
  const year = yearOf(item.date);
  (acc[year] ||= []).push(item);
  return acc;
}, {});

const years = Object.keys(groups).sort((a, b) => b.localeCompare(a));

export default function Certificates() {
  return (
    <section className="section">
      <div className="page">
        <RecordNav />
        <SectionHeading
          kicker="Credentials"
          title="Licenses and certificates."
          subtitle="Issued records from Siemens, Google, Coursera, LinkedIn Learning, and related programmes."
        />

        {years.map((year) => (
          <div key={year} className="mt-12 md:mt-16">
            <p className="font-display text-2xl text-snow">{year}</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {groups[year].map((item) => {
                const card = (
                  <>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink">
                      <LogoMark src={item.logo} alt="" className="h-8 w-10" />
                    </span>
                    <h3 className="mt-5 font-display text-xl leading-snug text-snow">{item.name}</h3>
                    <p className="mt-2 text-[14px] text-mist">{item.issuer}</p>
                    <p className="mt-1 text-[13px] text-mist">{item.date}</p>
                    {item.href ? <p className="mt-4 text-[15px] text-accent">Verify</p> : null}
                  </>
                );

                return (
                  <li key={item.id}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="surface block h-full p-6 transition hover:-translate-y-0.5 hover:shadow-glass"
                      >
                        {card}
                      </a>
                    ) : (
                      <div className="surface h-full p-6">{card}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
