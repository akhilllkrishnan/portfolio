import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, profile } from "../data";
import { LinkedInIcon, XIcon, MenuIcon, CloseIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

function Logo({ className }: { className?: string }) {
  return (
    <a
      href="/"
      className={`shrink-0 font-geist text-[15px] font-medium leading-[1.2] text-white ${className ?? ""}`}
    >
      <span className="block">/Akhil</span>
      <span className="block">&gt; Krishnan</span>
    </a>
  );
}

// The nav pill is always dark, so its controls use constant (non-theming) colors.
const ICON_BTN =
  "flex h-9 w-9 items-center justify-center rounded-full text-[#9ba1a5] transition-colors hover:bg-white/10 hover:text-white";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ---------------- Desktop: floating top pill ---------------- */}
      <nav className="fixed left-1/2 top-[26px] z-50 hidden -translate-x-1/2 px-3 md:block">
        <div className="flex h-[60px] items-center gap-6 rounded-[90px] bg-near-black py-2 pl-5 pr-2 shadow-[0_10px_30px_rgba(7,7,7,0.18)]">
          <Logo />
          <ul className="flex items-center gap-7 px-1">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="font-geist text-[16px] font-medium text-[#9ba1a5] transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={ICON_BTN}>
              <LinkedInIcon className="h-[17px] w-[17px]" />
            </a>
            <a href={profile.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)" className={ICON_BTN}>
              <XIcon className="h-[15px] w-[15px]" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-1 flex h-11 items-center rounded-[100px] bg-white px-6 font-inter text-[16px] font-medium tracking-[-0.16px] text-[#0a0a0a] transition-transform hover:-translate-y-px"
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* ---------------- Mobile: bottom bar + hamburger ---------------- */}
      <nav className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-24px)] max-w-[460px] -translate-x-1/2 md:hidden">
        <div className="flex h-[60px] items-center justify-between rounded-[40px] bg-near-black pl-6 pr-2.5 shadow-[0_10px_30px_rgba(7,7,7,0.25)]">
          <Logo />
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a0a0a]"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* ---------------- Mobile menu overlay ---------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-near-black/97 px-8 backdrop-blur-md md:hidden"
          >
            <div className="flex items-center justify-between pt-7">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-6">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  className="font-display text-[40px] font-medium tracking-[-1.5px] text-white"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>

            <div className="flex items-center gap-4 pb-10">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center rounded-[100px] bg-white px-7 font-inter text-[16px] font-medium text-[#0a0a0a]"
              >
                Resume
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a href={profile.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                <XIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
