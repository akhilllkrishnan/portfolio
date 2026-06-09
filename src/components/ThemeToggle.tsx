import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SunIcon, MoonIcon } from "./icons";

/** Reads/writes the `dark` class on <html> + persists to localStorage. */
export function useTheme() {
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );

  const toggle = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return { dark, toggle };
}

type Props = { className?: string };

export function ThemeToggle({ className }: Props) {
  const { dark, toggle } = useTheme();
  // avoid hydration mismatch flicker by mounting after first paint
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-[#9ba1a5] transition-colors hover:bg-white/10 hover:text-white ${className ?? ""}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted && dark ? "moon" : "sun"}
          initial={{ y: 14, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.25 }}
          className="absolute"
        >
          {mounted && dark ? <MoonIcon className="h-[15px] w-[15px]" /> : <SunIcon className="h-[17px] w-[17px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
