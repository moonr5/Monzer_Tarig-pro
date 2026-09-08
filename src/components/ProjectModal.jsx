import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { ease } from "../lib/motion";
import Lightbox from "./Lightbox";

export default function ProjectModal({ project, onClose }) {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setActive(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape" && lightboxIndex === null) onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, onClose, project]);

  return (
    <>
      <AnimatePresence>
        {project ? (
          <motion.div
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/80 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.article
              className="relative my-6 w-full max-w-3xl border border-line bg-panel"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close project"
                className="absolute right-4 top-4 z-10 p-1 text-snow"
                onClick={onClose}
              >
                <X size={18} />
              </button>

              <button type="button" className="block w-full" onClick={() => setLightboxIndex(active)}>
                <img
                  src={project.gallery[active]}
                  alt={`${project.name} gallery`}
                  className="h-72 w-full object-cover md:h-[28rem]"
                  loading="lazy"
                />
              </button>

              {project.gallery.length > 1 ? (
                <div className="flex gap-2 overflow-x-auto border-b border-line px-6 py-4 no-scrollbar">
                  {project.gallery.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActive(index)}
                      className={`h-14 w-20 shrink-0 overflow-hidden border ${
                        index === active ? "border-snow" : "border-line opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="space-y-10 px-6 py-10 md:px-10">
                <header>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-mist">{project.category}</p>
                  <h3 className="mt-3 font-display text-4xl text-snow">{project.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mist">{project.tagline}</p>
                </header>

                <DetailBlock title="Context" body={project.problem} />
                <DetailBlock title="Approach" body={project.solution} />

                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.16em] text-mist">Scope</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-snow">
                    {project.techStack.join("  ·  ")}
                  </p>
                </div>

                <DetailBlock title="Outcome" body={project.outcome} />
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {lightboxIndex !== null && project ? (
        <Lightbox
          images={project.gallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      ) : null}
    </>
  );
}

function DetailBlock({ title, body }) {
  return (
    <div>
      <h4 className="text-[11px] uppercase tracking-[0.16em] text-mist">{title}</h4>
      <p className="mt-3 text-[15px] leading-relaxed text-mist md:text-base">{body}</p>
    </div>
  );
}
