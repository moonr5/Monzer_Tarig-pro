import { Link } from "react-router-dom";
import { robotics } from "../data/robotics";
import { ImageStrip } from "./MediaBlock";
import SectionHeading from "./SectionHeading";

export default function Robotics() {
  return (
    <div>
      <SectionHeading
        kicker="Practice"
        title="Robotics and autonomous systems."
        subtitle="Embedded mechatronics, ROS, sensor fusion, and industrial automation — the engineering core behind the commercial work."
      />
      <ol className="mt-10 divide-y divide-line border-y border-line md:mt-14">
        {robotics.map((item, index) => {
          const number = String(index + 1).padStart(2, "0");
          const title = <span className="block font-display text-2xl text-snow">{item.name}</span>;

          return (
            <li key={item.id} className="grid gap-2 py-6 md:grid-cols-[3.5rem_1fr] md:gap-8 md:py-8">
              <span className="text-[13px] text-mist">{number}</span>
              <div>
                {item.href ? <Link to={item.href}>{title}</Link> : title}
                <p className="mt-2 text-[13px] text-mist">{item.stack}</p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mist">{item.summary}</p>
                <ul className="mt-4 max-w-2xl space-y-2 text-[15px] leading-relaxed text-mist">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ImageStrip images={item.images} alt={item.name} />
                {item.href ? (
                  <Link to={item.href} className="mt-4 inline-block text-[15px] text-accent">
                    Open case study
                  </Link>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
