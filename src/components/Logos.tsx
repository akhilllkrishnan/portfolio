import { logos, logosHeading } from "../data";
import { Reveal } from "./Reveal";

export function Logos() {
  return (
    <section className="bg-canvas px-6 py-[60px]">
      <div className="mx-auto max-w-[1020px]">
        <Reveal>
          <h2 className="mb-10 text-center font-display text-[20px] font-normal leading-[28px] text-ink">
            {logosHeading}
          </h2>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap items-stretch justify-center gap-4">
            {logos.map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                target="_blank"
                rel="noreferrer"
                title={logo.caption}
                className="group relative flex h-[100px] w-[calc(50%-0.5rem)] items-center justify-center rounded-[10px] bg-white px-6 shadow-[0_8px_24px_rgba(32,42,77,0.05)] transition-transform hover:-translate-y-1 sm:w-[180px]"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[40px] w-auto max-w-[140px] object-contain"
                />
                {/* hover caption */}
                <span className="pointer-events-none absolute -top-3 left-1/2 z-10 w-[240px] -translate-x-1/2 -translate-y-full rounded-xl bg-ink-strong px-4 py-3 text-center font-geist text-[10px] font-medium uppercase leading-[1.5] tracking-[0.04em] text-white/90 opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
                  {logo.caption}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
