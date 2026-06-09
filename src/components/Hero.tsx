import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { hero } from "../data";
import { ChevronDown } from "./icons";

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // parallax: scribbles drift up at different speeds as you scroll
  const yLeft = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -70]);
  const yRight = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -120]);

  const words = hero.title.split(" ");
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
  };
  const word = {
    hidden: { opacity: 0, y: "0.5em" },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="grid-bg relative flex min-h-[calc(100vh-20px)] items-center justify-center overflow-hidden px-6 pb-28 pt-32">
      <div className="relative mx-auto w-full max-w-[1000px]">
        {/* Handwritten scribbles (with scroll parallax) */}
        <motion.img
          src={hero.scribbleLeft}
          alt="Hey, there! I am a Design Builder"
          style={{ y: yLeft }}
          initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="pointer-events-none absolute left-0 top-[14%] hidden w-[132px] lg:block dark:opacity-90 dark:[filter:invert(1)_hue-rotate(180deg)]"
        />
        <motion.img
          src={hero.scribbleRight}
          alt="Recently built Clazar design system from the ground up"
          style={{ y: yRight }}
          initial={{ opacity: 0, rotate: 6, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="pointer-events-none absolute right-0 top-[44%] hidden w-[205px] lg:block dark:opacity-90 dark:[filter:invert(1)_hue-rotate(180deg)]"
        />

        {/* Headline (word-by-word stagger) + subtitle */}
        <div className="mx-auto w-full max-w-[580px]">
          <motion.h1
            className="hero-title"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {words.map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block whitespace-pre">
                {w}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="body-text mt-6 max-w-[560px]"
          >
            {hero.subtitle}
          </motion.p>
        </div>
      </div>

      {/* Keep scrolling */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-muted-2 md:flex"
      >
        <span className="font-display text-[14px]">Keep Scrolling</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-md border border-line-2">
          <motion.span
            animate={{ y: [0, 2, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
        </span>
      </motion.div>
    </section>
  );
}
