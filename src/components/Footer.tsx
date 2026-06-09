import { footer, profile } from "../data";

export function Footer() {
  return (
    <footer className="bg-canvas px-6 pt-7 pb-28 md:pb-7">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-3 border-t border-line/70 pt-6 text-center sm:flex-row sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-1.5 font-display text-[16px] font-medium text-muted">
          <span>© {footer.text}</span>
          <span className="text-muted-2">/</span>
          <span>Made with Love</span>
          <span className="inline-flex items-center gap-1">
            Framer
            <img src={footer.framerIcon} alt="Framer" className="h-[15px] w-[15px]" />
          </span>
          <span>and Claude</span>
          <img src={footer.claudeIcon} alt="Claude" className="h-[15px] w-[15px]" />
        </div>
        <div className="flex items-center gap-2 font-display text-[16px] font-medium text-muted">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <span className="text-muted-2">/</span>
          <a
            href={profile.twitter}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            X (Twitter)
          </a>
        </div>
      </div>
    </footer>
  );
}
