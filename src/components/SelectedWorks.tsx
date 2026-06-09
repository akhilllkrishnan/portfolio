import { featuredWork, works, worksNote, worksScribble } from "../data";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";

function CategoryTag({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

function ReadMore({ href }: { href: string }) {
  return (
    <Magnetic className="mt-1">
      <a href={href} target="_blank" rel="noreferrer" className="pill">
        Read More
      </a>
    </Magnetic>
  );
}

/** Image in a clipping frame that zooms on hover of the nearest `.group`. */
function ZoomImg({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-black/5 shadow-[0_14px_40px_rgba(32,42,77,0.10)] dark:border-white/5 dark:shadow-none">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

export function SelectedWorks() {
  return (
    <section id="works" className="bg-canvas px-6 py-[60px]">
      <div className="mx-auto max-w-[980px]">
        {/* Heading with scribble */}
        <Reveal>
          <div className="relative mb-12 flex items-center gap-4">
            <h2 className="section-label">My Selected Works</h2>
            <img
              src={worksScribble}
              alt="those can be shared publicly"
              className="hidden h-[44px] w-auto -translate-y-3 sm:block dark:opacity-90 dark:[filter:invert(1)]"
            />
          </div>
        </Reveal>

        {/* Featured: MessagePlus */}
        <Reveal>
          <div className="group mb-[60px]">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.08fr_0.92fr]">
              <div className="overflow-hidden rounded-[20px] border border-black/5 shadow-[0_14px_40px_rgba(32,42,77,0.10)] dark:border-white/5 dark:shadow-none">
                <video
                  src={featuredWork.cover}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col gap-4">
                <CategoryTag>{featuredWork.category}</CategoryTag>
                <h3 className="content-heading">{featuredWork.title}</h3>
                <ReadMore href={featuredWork.href} />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-6">
              {featuredWork.thumbs.map((t, i) => (
                <ZoomImg key={i} src={t} alt={`MessagePlus screen ${i + 1}`} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Two-up */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {works.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className="group flex flex-col gap-4">
                <ZoomImg src={w.image} alt={w.title} />
                <CategoryTag>{w.category}</CategoryTag>
                <h3 className="content-heading">{w.title}</h3>
                <ReadMore href={w.href} />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="body-text mx-auto mt-14 max-w-[520px] text-center italic">
            {worksNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
