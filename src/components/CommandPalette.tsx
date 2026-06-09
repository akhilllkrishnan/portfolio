import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data";

type Cmd = {
  id: string;
  label: string;
  group: string;
  keywords?: string;
  run: () => void;
};

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
function openUrl(u: string) {
  window.open(u, "_blank", "noreferrer");
}
function toggleTheme() {
  const el = document.documentElement;
  const next = !el.classList.contains("dark");
  el.classList.toggle("dark", next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {
    /* ignore */
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Cmd[] = useMemo(
    () => [
      { id: "works", label: "Go to Selected Works", group: "Navigate", keywords: "projects case study messageplus rescue cloudproud", run: () => go("works") },
      { id: "tools", label: "Go to Tools & Products", group: "Navigate", keywords: "zephr decode file token toolkit", run: () => go("tools") },
      { id: "about", label: "Go to About", group: "Navigate", keywords: "bio story experience", run: () => go("about") },
      { id: "testimonials", label: "Go to Testimonials", group: "Navigate", keywords: "reviews quotes recommendations", run: () => go("testimonials") },
      { id: "contact", label: "Go to Contact", group: "Navigate", keywords: "email reach hire", run: () => go("contact") },
      { id: "resume", label: "Open Résumé (PDF)", group: "Links", keywords: "cv download", run: () => openUrl(profile.resumeUrl) },
      { id: "email", label: "Copy email address", group: "Links", keywords: "mail gmail contact", run: () => { navigator.clipboard?.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1400); } },
      { id: "linkedin", label: "Open LinkedIn", group: "Links", keywords: "social", run: () => openUrl(profile.linkedin) },
      { id: "x", label: "Open X (Twitter)", group: "Links", keywords: "social twitter", run: () => openUrl(profile.twitter) },
      { id: "theme", label: "Toggle dark / light theme", group: "Theme", keywords: "dark mode light appearance", run: toggleTheme },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => (c.label + " " + (c.keywords ?? "") + " " + c.group).toLowerCase().includes(q));
  }, [query, commands]);

  // global ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const runCmd = (c: Cmd) => {
    c.run();
    if (c.id !== "email" && c.id !== "theme") setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[active];
      if (c) runCmd(c);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <>
      {/* Trigger hint (desktop) */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-muted-2 backdrop-blur transition-colors hover:text-ink md:flex"
      >
        <SearchIcon className="h-4 w-4" />
        <span className="font-geist text-[13px]">Search</span>
        <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] leading-none">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onKeyDown}
              className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_70px_rgba(7,7,7,0.35)]"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <SearchIcon className="h-[18px] w-[18px] text-muted-2" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search…"
                  className="h-14 w-full bg-transparent font-geist text-[15px] text-ink outline-none placeholder:text-muted-2"
                />
                <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted-2">esc</kbd>
              </div>

              <div className="max-h-[340px] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-3 py-8 text-center font-geist text-[14px] text-muted-2">
                    No matching commands
                  </p>
                ) : (
                  filtered.map((c, i) => (
                    <button
                      key={c.id}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => runCmd(c)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${i === active ? "bg-canvas" : ""}`}
                    >
                      <span className="font-geist text-[14px] text-ink">
                        {c.id === "email" && copied ? "Copied to clipboard ✓" : c.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-2">
                        {c.group}
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted-2">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
