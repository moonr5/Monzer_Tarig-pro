import { NavLink } from "react-router-dom";
import { recordLinks } from "../data/site";

export default function RecordNav() {
  return (
    <nav className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-1 md:mb-10 md:flex-wrap">
      {recordLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end
          className={({ isActive }) =>
            `shrink-0 rounded-full px-4 py-2 text-[13px] ${
              isActive ? "bg-accent text-panel" : "text-mist hover:text-snow"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
