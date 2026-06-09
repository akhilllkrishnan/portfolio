import { testimonials, testimonialsHeading } from "../data";
import { Reveal } from "./Reveal";
import { QuoteMark } from "./icons";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-canvas px-6 py-[60px]">
      <div className="mx-auto max-w-[1020px]">
        <Reveal>
          <h2 className="section-label mb-10">{testimonialsHeading}</h2>
        </Reveal>

        <div className="flex flex-col gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <article className="grid grid-cols-1 gap-8 rounded-[20px] border border-transparent bg-surface p-10 shadow-[0_18px_50px_rgba(32,42,77,0.06)] dark:border-line dark:shadow-none sm:grid-cols-[180px_1fr] md:gap-[60px] md:p-[60px]">
                {/* Photo + identity */}
                <div className="flex shrink-0 flex-col gap-4">
                  <div className="relative w-[140px]">
                    <img
                      src={t.photo}
                      alt={t.name}
                      loading="lazy"
                      decoding="async"
                      className="w-[140px] rounded-[16px] object-cover"
                    />
                    <span className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-[#1a1a1a] shadow-md">
                      <QuoteMark className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-[16px] text-ink">
                      {t.name} <span>{t.flag}</span>
                    </p>
                    <p className="body-text mt-1 !leading-tight">{t.role}</p>
                    <p className="body-text !leading-tight">{t.company}</p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="font-display text-[20px] font-normal leading-[28px] text-muted">
                  {t.quote}
                </blockquote>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
