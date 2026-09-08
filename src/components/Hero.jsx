import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/site";

function Portrait() {
  const wrapRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });

  const onMove = (event) => {
    const node = wrapRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 8);
  };

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-52 sm:w-72 lg:w-full lg:max-w-sm"
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 bottom-16 top-24 rounded-full bg-[radial-gradient(circle_at_50%_55%,rgba(232,194,122,0.38),transparent_70%)] blur-3xl"
      />
      <motion.img
        src={profile.image}
        alt={profile.legalName}
        className="relative z-10 block w-full select-none"
        draggable="false"
        style={{ x: springX, y: springY }}
      />
      <p className="relative z-10 mt-3 text-center text-[13px] text-mist lg:text-left">
        {profile.location}
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="dawn relative flex items-center pt-[calc(4.5rem+env(safe-area-inset-top))] lg:min-h-[100svh]">
      <div className="page grid w-full items-center gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
        <div>
          <p className="text-[14px] font-medium text-accent sm:text-[15px]">
            {profile.pronouns}
          </p>
          <h1 className="mt-3 font-display text-[2.5rem] leading-none text-snow sm:mt-4 sm:text-6xl lg:text-[84px]">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed tracking-[-0.02em] text-snow sm:text-[17px] sm:leading-snug">
            {profile.role}
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-mist sm:text-[16px]">
            {profile.intro}
          </p>
          <p className="mt-3 text-[14px] text-mist">{profile.current.join(" · ")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <Link to="/work" className="btn btn-fill w-full sm:w-auto">
              Selected work
            </Link>
            <Link to="/contact" className="btn btn-ghost w-full sm:w-auto">
              Enquire
            </Link>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
