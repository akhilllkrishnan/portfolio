import { about } from "../data";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="bg-canvas px-6 py-[60px]">
      <Reveal className="mx-auto max-w-[1020px]">
        <div className="grid grid-cols-1 gap-12 overflow-hidden rounded-[30px] border border-transparent bg-surface px-6 pt-10 dark:border-line md:grid-cols-2 md:gap-[100px] md:px-10">
          {/* Left: narrative */}
          <div className="flex flex-col gap-5 pb-10">
            <p className="eyebrow">{about.label}</p>
            <h2 className="content-heading">{about.heading}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="body-text">
                {p}
              </p>
            ))}
          </div>

          {/* Right: stats + portrait */}
          <div className="relative min-h-[420px] pb-10 md:pb-0">
            <div className="flex flex-col gap-8 md:pr-[200px]">
              {about.stats.map((s) => (
                <div key={s.value} className="flex flex-col gap-2">
                  <h3 className="content-heading">{s.value}</h3>
                  <p className="body-text">{s.desc}</p>
                </div>
              ))}
            </div>
            <img
              src={about.photo}
              alt="Akhil Krishnan holding a dog — stippled blue and white illustration"
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 right-0 w-[170px] object-contain md:w-[200px]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
