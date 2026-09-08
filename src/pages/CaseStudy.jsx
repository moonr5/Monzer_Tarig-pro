import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Lightbox from "../components/Lightbox";
import { VideoPlayer } from "../components/MediaBlock";
import PdfBook from "../components/PdfBook";
import ProjectCover from "../components/ProjectCover";
import { listedProjects, projects } from "../data/projects";
import { mediaList } from "../lib/media";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function CaseStudy() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setActive(0);
    setLightboxIndex(null);
  }, [id]);

  useDocumentTitle(project?.name);

  if (!project || !isListedSafe(project)) return <Navigate to="/work" replace />;

  const gallery = mediaList(project.gallery);
  const current = gallery[active];
  const visible = listedProjects();
  const index = visible.findIndex((item) => item.id === project.id);
  const previous = visible[index - 1];
  const next = visible[index + 1];
  const books = project.books ?? (project.book ? [project.book].flat() : []);

  return (
    <article className="section">
      <div className="page">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mist">
          <Link to="/work" className="hover:text-snow">
            Work
          </Link>
          <span className="mx-3">/</span>
          <span className="text-accent">{project.category}</span>
        </p>
        <h1 className="mt-4 font-display text-4xl text-snow md:text-6xl">{project.name}</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist md:text-base">{project.tagline}</p>
      </div>

      {current ? (
        <div className="mt-12 bg-ink-soft">
          <button
            type="button"
            className="flex w-full flex-col items-center justify-center px-4 py-8 md:px-10"
            onClick={() => setLightboxIndex(active)}
          >
            <img
              src={current.src}
              alt={current.caption || project.name}
              className="max-h-[82vh] w-auto max-w-full object-contain"
            />
            {current.caption ? (
              <p className="mt-5 max-w-2xl text-center text-[14px] leading-relaxed text-mist">{current.caption}</p>
            ) : null}
          </button>
          {gallery.length > 1 ? (
            <div className="page flex gap-2 overflow-x-auto pb-6 no-scrollbar">
              {gallery.map((item, imageIndex) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActive(imageIndex)}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border bg-panel ${
                    imageIndex === active ? "border-accent" : "border-line opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={item.src} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="page mt-12 overflow-hidden rounded-3xl">
          <ProjectCover name={project.name} category={project.category} className="min-h-64 md:min-h-80" />
        </div>
      )}

      {project.videos?.length ? (
        <div className="page mt-8 grid gap-8 md:grid-cols-2">
          {project.videos.map((item) => (
            <VideoPlayer key={item.src} src={item.src} caption={item.caption} />
          ))}
        </div>
      ) : null}

      {books.map((book) => (
        <PdfBook key={book.src || book} src={book.src || book} title={book.title || "Book"} />
      ))}

      <div className="page mt-16 grid gap-14 lg:grid-cols-[1fr_0.7fr]">
        <div className="space-y-10">
          <Block title="Context" body={project.problem} />
          <Block title="Approach" body={project.solution} />
          <Block title="Outcome" body={project.outcome} />
        </div>
        <aside className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[11px] uppercase tracking-[0.16em] text-mist">Scope</p>
          <p className="mt-4 text-[15px] leading-relaxed text-snow">{project.techStack.join("  ·  ")}</p>
        </aside>
      </div>

      <div className="page mt-20 flex justify-between gap-8 border-t border-line pt-8 text-[12px] uppercase tracking-[0.14em]">
        {previous ? (
          <Link to={`/work/${previous.id}`} className="text-mist hover:text-snow">
            Previous — {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/work/${next.id}`} className="text-right text-mist hover:text-snow">
            Next — {next.name}
          </Link>
        ) : null}
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          images={gallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      ) : null}
    </article>
  );
}

function isListedSafe(project) {
  return project.listed !== false;
}

function Block({ title, body }) {
  if (!body) return null;
  const items = Array.isArray(body) ? body : [body];

  return (
    <div>
      <h2 className="text-[11px] uppercase tracking-[0.16em] text-accent">{title}</h2>
      {items.length === 1 && !Array.isArray(body) ? (
        <p className="mt-3 text-[15px] leading-relaxed text-mist md:text-base">{items[0]}</p>
      ) : (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-mist md:text-base">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
