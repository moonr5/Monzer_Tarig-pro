import { useState } from "react";
import { systems } from "../data/systems";
import { ImageStrip, VideoPlayer } from "./MediaBlock";
import Platforms from "./Platforms";
import SectionHeading from "./SectionHeading";

export default function Systems() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="section">
      <div className="page">
        <SectionHeading
          kicker="Systems"
          title="Systems and technology."
          subtitle="Enterprise software, industrial AI, and operational platforms designed and built in practice."
        />

        <ol className="mt-14 divide-y divide-line border-y border-line">
          {systems.map((item, index) => {
            const open = openId === item.id;
            const number = String(index + 1).padStart(2, "0");

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="grid w-full gap-2 py-6 text-left md:grid-cols-[3.5rem_1fr_auto] md:items-baseline md:gap-8 md:py-7"
                  aria-expanded={open}
                >
                  <span className="text-[12px] uppercase tracking-[0.14em] text-mist">{number}</span>
                  <span>
                    <span className="block font-display text-2xl text-snow">{item.name}</span>
                    <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed text-mist">{item.summary}</span>
                  </span>
                  <span className="text-[13px] text-mist">{item.stack}</span>
                </button>
                {open ? (
                  <div className="space-y-4 pb-8 md:pl-[5.5rem]">
                    <ul className="max-w-2xl space-y-2 text-[15px] leading-relaxed text-mist">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {item.images?.length ? (
                      <ImageStrip images={item.images} alt={item.name} />
                    ) : item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full max-w-4xl rounded-2xl border border-line bg-panel object-contain"
                      />
                    ) : null}
                    {item.video ? <VideoPlayer src={item.video} poster={item.image} /> : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
        <Platforms />
      </div>
    </section>
  );
}
