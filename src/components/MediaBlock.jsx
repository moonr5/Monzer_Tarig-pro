import { useState } from "react";
import { mediaList } from "../lib/media";

export function ImageStrip({ images = [], alt = "" }) {
  const items = mediaList(images);
  if (!items.length) return null;

  return (
    <div
      className={`mt-5 grid gap-3 ${
        items.length === 1 ? "max-w-4xl" : items.length === 2 ? "max-w-xl grid-cols-2" : "grid-cols-2 md:grid-cols-3"
      }`}
    >
      {items.map((item) => (
        <figure key={item.src}>
          <img
            src={item.src}
            alt={item.caption || alt}
            className={`w-full rounded-xl bg-ink-soft object-contain ${
              items.length === 1 ? "" : "aspect-[4/3]"
            }`}
            loading="lazy"
          />
          {item.caption ? (
            <figcaption className="mt-2 text-[13px] leading-relaxed text-mist">{item.caption}</figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

export function VideoPlayer({ src, caption, poster }) {
  const [size, setSize] = useState(null);
  const portrait = size ? size.w < size.h : true;

  return (
    <figure className="w-fit max-w-full">
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        onLoadedMetadata={(event) => {
          const node = event.currentTarget;
          if (node.videoWidth && node.videoHeight) {
            setSize({ w: node.videoWidth, h: node.videoHeight });
          }
        }}
        className="block max-w-full rounded-2xl bg-ink object-cover"
        style={
          size
            ? {
                aspectRatio: `${size.w} / ${size.h}`,
                width: portrait ? "auto" : "100%",
                height: portrait ? "min(36rem, 80vh)" : "auto",
              }
            : {
                width: "auto",
                height: "min(36rem, 80vh)",
                aspectRatio: "9 / 16",
              }
        }
      />
      {caption ? <figcaption className="mt-2 text-[13px] text-mist">{caption}</figcaption> : null}
    </figure>
  );
}
