import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

export default function Lightbox({ images = [], index = 0, onClose, onChange }) {
  const total = images.length;
  const current = images[index];
  const src = typeof current === "string" ? current : current?.src;
  const caption = typeof current === "string" ? "" : current?.caption;

  useEffect(() => {
    if (!current) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % total);
      if (event.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [current, index, onChange, onClose, total]);

  return (
    <AnimatePresence>
      {current ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute right-5 top-5 p-1 text-snow"
            onClick={onClose}
          >
            <X size={18} />
          </button>

          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous image"
                className="absolute left-4 p-1 text-snow md:left-8"
                onClick={(event) => {
                  event.stopPropagation();
                  onChange((index - 1 + total) % total);
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next image"
                className="absolute right-4 p-1 text-snow md:right-8"
                onClick={(event) => {
                  event.stopPropagation();
                  onChange((index + 1) % total);
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          ) : null}

          <figure className="flex max-w-[92vw] flex-col items-center" onClick={(event) => event.stopPropagation()}>
            <motion.img
              key={src}
              src={src}
              alt={caption || ""}
              className="max-h-[82vh] max-w-[92vw] object-contain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            {caption ? (
              <figcaption className="mt-4 max-w-xl text-center text-[14px] leading-relaxed text-[#efe4d3]">
                {caption}
              </figcaption>
            ) : null}
          </figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
