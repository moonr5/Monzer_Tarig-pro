import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks, profile } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <nav className="page flex h-[52px] items-center justify-between">
          <NavLink to="/" className="text-[17px] font-semibold tracking-[-0.03em] text-snow">
            {profile.name}
          </NavLink>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => {
                    const record =
                      link.path === "/experience" &&
                      ["/experience", "/education", "/credentials"].includes(location.pathname);
                    return `text-[13px] font-medium tracking-[-0.01em] transition ${
                      isActive || record ? "text-snow" : "text-mist hover:text-snow"
                    }`;
                  }}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="-mr-1 flex h-11 w-11 items-center justify-center text-snow lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-x-0 bottom-0 top-[calc(52px+env(safe-area-inset-top))] z-40 flex flex-col bg-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="page flex flex-1 flex-col justify-center">
              <li>
                <NavLink to="/" className="block w-full py-3 text-left text-[28px] font-semibold tracking-[-0.03em] text-snow">
                  Home
                </NavLink>
              </li>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className="block w-full py-3 text-left text-[28px] font-semibold tracking-[-0.03em] text-snow"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="page border-t border-black/10 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <a href={`mailto:${profile.email}`} className="block break-all text-[15px] text-snow">
                {profile.email}
              </a>
              <div className="mt-3 flex gap-5 text-[15px] text-mist">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={profile.researchgate} target="_blank" rel="noreferrer">
                  ResearchGate
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
