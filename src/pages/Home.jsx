import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import { siteIndex } from "../data/site";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function Home() {
  useDocumentTitle();

  return (
    <>
      <Hero />
      <section className="bg-white">
        <div className="page py-16 md:py-28">
          <p className="text-[13px] font-medium text-mist">Explore</p>
          <h2 className="mt-2 max-w-xl font-display text-[2rem] text-snow md:text-5xl">
            The practice, in one place.
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line md:mt-14 md:grid-cols-2">
            {siteIndex.map((item, index) => (
              <li key={item.path} className="bg-white">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col px-5 py-6 transition hover:bg-[#faf7f1] md:px-7 md:py-8"
                >
                  <span className="text-[13px] text-mist">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-4 font-display text-[28px] text-snow md:text-[32px]">{item.label}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-mist">{item.copy}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
