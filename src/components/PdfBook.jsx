import { ChevronLeft, ChevronRight } from "lucide-react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef, useState } from "react";

GlobalWorkerOptions.workerSrc = workerSrc;

export default function PdfBook({ src, title = "Document" }) {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [leftPage, setLeftPage] = useState(1);
  const [error, setError] = useState("");
  const [spread, setSpread] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const sync = () => setSpread(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setPdf(null);
    setPageCount(0);
    setLeftPage(1);
    setError("");

    getDocument({ url: src, withCredentials: false }).promise
      .then((doc) => {
        if (cancelled) return;
        setPdf(doc);
        setPageCount(doc.numPages);
      })
      .catch(() => {
        if (!cancelled) setError("This document could not be opened.");
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  const step = spread ? 2 : 1;
  const rightPage = spread && leftPage < pageCount ? leftPage + 1 : null;
  const canPrev = leftPage > 1;
  const canNext = leftPage + step - 1 < pageCount;

  useEffect(() => {
    if (!pdf) return undefined;
    let cancelled = false;

    const paint = async (pageNumber, canvas) => {
      if (!canvas || !pageNumber) {
        if (canvas) {
          const ctx = canvas.getContext("2d");
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
        }
        return;
      }
      const page = await pdf.getPage(pageNumber);
      if (cancelled) return;
      const box = canvas.parentElement?.getBoundingClientRect();
      const width = Math.max(box?.width ?? 320, 200);
      const viewport = page.getViewport({ scale: 1 });
      const scale = (width / viewport.width) * (window.devicePixelRatio || 1);
      const drawn = page.getViewport({ scale });
      canvas.width = drawn.width;
      canvas.height = drawn.height;
      const context = canvas.getContext("2d");
      await page.render({ canvas, canvasContext: context, viewport: drawn }).promise;
    };

    paint(leftPage, leftRef.current);
    paint(rightPage, rightRef.current);

    return () => {
      cancelled = true;
    };
  }, [pdf, leftPage, rightPage]);

  return (
    <div className="page mt-14">
      <p className="text-[13px] font-medium text-accent">Book</p>
      <h2 className="mt-2 font-display text-2xl text-snow md:text-3xl">{title}</h2>

      {error ? <p className="mt-6 text-[15px] text-mist">{error}</p> : null}

      <div className="mt-8">
        <div
          className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[1.5rem] border border-line bg-[#3a2a1c] p-3 shadow-glass md:p-5"
          style={{ perspective: "1600px" }}
        >
          <div className="relative flex overflow-hidden rounded-[1rem] bg-[#f3e6d0]">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-black/15 via-transparent to-black/15 md:block"
            />
            <PageCanvas
              canvasRef={leftRef}
              onClick={() => {
                if (spread && canPrev) setLeftPage((page) => Math.max(1, page - step));
                else if (!spread && canNext) setLeftPage((page) => Math.min(page + step, pageCount));
              }}
            />
            {spread ? (
              <PageCanvas
                canvasRef={rightRef}
                empty={!rightPage}
                onClick={() => canNext && setLeftPage((page) => Math.min(page + step, Math.max(1, pageCount - step + 1)))}
              />
            ) : null}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1 text-[15px] text-snow disabled:text-mist"
            onClick={() => setLeftPage((page) => Math.max(1, page - step))}
            disabled={!canPrev}
          >
            <ChevronLeft size={18} />
            Previous
          </button>
          <p className="text-[13px] text-mist">
            {pageCount
              ? spread && rightPage
                ? `Pages ${leftPage}–${rightPage} of ${pageCount}`
                : `Page ${leftPage} of ${pageCount}`
              : "Opening book…"}
          </p>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1 text-[15px] text-snow disabled:text-mist"
            onClick={() => setLeftPage((page) => Math.min(page + step, Math.max(1, pageCount - step + 1)))}
            disabled={!canNext}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>

        <a href={src} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[15px] text-accent">
          Open PDF
        </a>
      </div>
    </div>
  );
}

function PageCanvas({ canvasRef, empty = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative min-h-48 flex-1 bg-[#f7efe2] text-left"
    >
      <canvas ref={canvasRef} className={`block h-auto w-full ${empty ? "opacity-0" : ""}`} />
    </button>
  );
}
