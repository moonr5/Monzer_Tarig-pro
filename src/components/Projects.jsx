import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { listedProjects } from "../data/projects";
import { ease } from "../lib/motion";
import ProjectCover from "./ProjectCover";
import SectionHeading from "./SectionHeading";

const filters = [
  { id: "technology", label: "Technology" },
  { id: "strategy", label: "Strategy" },
  { id: "impact", label: "Impact" },
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const filter = filters.some((item) => item.id === params.get("cat")) ? params.get("cat") : "technology";
  const visible = useMemo(
    () => listedProjects().filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section className="section bg-ink-soft">
      <div className="page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Work"
            title="Selected engagements."
            subtitle="Infrastructure, marine development, digital systems, and partnership work."
          />
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setParams(item.id === "technology" ? {} : { cat: item.id })}
                className={`min-h-11 rounded-full px-4 py-2 text-[13px] transition ${
                  filter === item.id ? "bg-accent text-panel" : "bg-panel text-mist hover:text-snow"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid gap-x-10 gap-y-14 md:grid-cols-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              {visible.map((project) => (
                <Link key={project.id} to={`/work/${project.id}`} className="group text-left">
                  <div className="overflow-hidden rounded-3xl">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        className="h-52 w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-72"
                        loading="lazy"
                      />
                    ) : (
                      <ProjectCover name={project.name} category={project.category} />
                    )}
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-accent">{project.category}</p>
                  <h3 className="mt-2 font-display text-2xl text-snow md:text-3xl">{project.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mist">{project.tagline}</p>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
