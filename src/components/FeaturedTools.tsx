import { tools } from "../data";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";

export function FeaturedTools() {
  return (
    <section id="tools" className="bg-canvas px-6 py-[60px]">
      <div className="mx-auto flex max-w-[980px] flex-col gap-[70px]">
        {tools.map((tool) => (
          <Reveal key={tool.title}>
            <article className="group grid grid-cols-1 items-center gap-10 rounded-[30px] border border-transparent bg-surface p-10 shadow-[0_20px_60px_rgba(32,42,77,0.06)] transition-transform duration-300 hover:-translate-y-1 dark:border-line dark:shadow-none md:grid-cols-2 md:gap-[60px]">
              <div className="flex flex-col gap-4">
                <p className="eyebrow">{tool.eyebrow}</p>
                <h3 className="content-heading">{tool.title}</h3>
                <p className="body-text">{tool.body}</p>
                {tool.bodyExtra && <p className="body-text">{tool.bodyExtra}</p>}
                <Magnetic className="mt-2 self-start">
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-primary"
                  >
                    {tool.cta}
                  </a>
                </Magnetic>
              </div>
              <div className="overflow-hidden rounded-[20px]">
                <img
                  src={tool.visual}
                  alt={tool.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
