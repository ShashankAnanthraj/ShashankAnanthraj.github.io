import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import BusinessCardButton from "./BusinessCardButton";
import { useActiveSection } from "../lib/hooks";
import { CONTACT, SECTIONS } from "../data";

const INITIALS = CONTACT.name.split(" ").map((w) => w[0]).join("");
const LINKS = SECTIONS.slice(1);

export default function NavPill() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // Closes when focus or a tap lands anywhere outside the menu.
    const onOutside = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-md lg:w-fit lg:max-w-none">
      <nav aria-label="Main" className="nav-glass rounded-full p-1.5">
        <div className="flex items-center gap-1">
          <a
            href="#top"
            aria-label={`${CONTACT.name}, back to top`}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-glint font-display text-sm text-ink"
          >
            {INITIALS}
          </a>

          <ul className="mx-2 hidden items-center lg:flex">
            {LINKS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "location" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === s.id ? "text-white" : "text-muted hover:text-white"
                  }`}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <BusinessCardButton className="btn-primary hidden h-10 px-4 text-sm lg:flex">Business Card</BusinessCardButton>

          <span aria-hidden="true" className="flex-1 text-center font-mono text-xs text-muted lg:hidden">
            {SECTIONS.find((s) => s.id === active)?.label}
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="nav-glass mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl p-3 lg:hidden"
          >
            <ul>
              {LINKS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === s.id ? "location" : undefined}
                    className={`block rounded-2xl px-4 py-3 font-medium ${
                      active === s.id ? "bg-white/10 text-white" : "text-muted"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <BusinessCardButton className="btn-primary mt-2 flex h-12 w-full">Download Business Card</BusinessCardButton>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
