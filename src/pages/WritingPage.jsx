import SectionHeading from "../components/SectionHeading";
import { articles } from "../data/articles";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function WritingPage() {
  useDocumentTitle("Writing");

  return (
    <section className="dawn section">
      <div className="page">
        <SectionHeading
          kicker="Writing"
          title="Notes on delivering enterprise AI."
          subtitle="Lessons from ERP, AI agents, cloud deployment, IoT, robotics and data protection in Indonesia."
        />
        <p className="mt-6 text-[15px] text-mist">
          <a className="text-snow underline" href={`${import.meta.env.BASE_URL}cv/`}>
            Full experience and CV
          </a>
          {" · "}
          <a className="text-snow underline" href={`${import.meta.env.BASE_URL}articles/`}>
            All articles
          </a>
        </p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line md:mt-14">
          {articles.map((article) => (
            <li key={article.slug} className="bg-white">
              <a
                href={`${import.meta.env.BASE_URL}articles/${article.slug}.html`}
                className="flex h-full flex-col px-5 py-6 transition hover:bg-[#faf7f1] md:px-7 md:py-8"
              >
                <span className="font-display text-[22px] leading-snug text-snow md:text-[26px]">{article.title}</span>
                <span className="mt-2 text-[15px] leading-relaxed text-mist">{article.summary}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
