import { platforms } from "../data/platforms";
import { VideoPlayer } from "./MediaBlock";

export default function Platforms() {
  const walkthrough = platforms.find((item) => item.video);

  return (
    <div className="mt-20">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">Live platforms</p>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
        Systems and company sites built and shipped.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
        {platforms.map((item) => (
          <li key={item.id}>
            <a href={item.href} target="_blank" rel="noreferrer" className="group block">
              <div className="overflow-hidden rounded-2xl border border-line bg-panel">
                <img
                  src={item.image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 font-display text-lg text-snow group-hover:underline group-hover:underline-offset-4">
                {item.name}
              </p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-mist">{item.note}</p>
            </a>
          </li>
        ))}
      </ul>
      {walkthrough ? (
        <div className="mt-14 max-w-sm">
          <p className="text-[13px] text-mist">{walkthrough.name} — app walkthrough</p>
          <div className="mt-3">
            <VideoPlayer src={walkthrough.video} poster={walkthrough.image} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
