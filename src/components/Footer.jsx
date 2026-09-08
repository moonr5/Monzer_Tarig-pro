import { Link } from "react-router-dom";
import { navLinks, profile } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-[#1c1713] text-[#cfc4b6]">
      <div className="page grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:gap-12 md:py-16">
        <div>
          <p className="text-[21px] font-semibold tracking-[-0.03em] text-white">{profile.name}</p>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#a89c90] md:text-[14px]">
            {profile.role}
          </p>
        </div>
        <div>
          <p className="text-[12px] font-medium text-[#8a8076]">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-[14px] text-[#e8dfd4] transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-medium text-[#8a8076]">Connect</p>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="text-[14px] text-[#e8dfd4] transition hover:text-white"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[14px] text-[#e8dfd4] transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.researchgate}
              target="_blank"
              rel="noreferrer"
              className="text-[14px] text-[#e8dfd4] transition hover:text-white"
            >
              ResearchGate
            </a>
          </div>
          <p className="mt-3 text-[14px] text-[#a89c90]">{profile.location}</p>
        </div>
      </div>
      <div className="page border-t border-white/10 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[12px] text-[#8a8076]">
        © {new Date().getFullYear()} {profile.legalName}
      </div>
    </footer>
  );
}
