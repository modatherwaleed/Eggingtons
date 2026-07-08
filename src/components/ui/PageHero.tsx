"use client";

import { motion, useReducedMotion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  height?: "short" | "tall";
}

export default function PageHero({
  title,
  subtitle,
  badge,
  height = "short",
}: PageHeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-[#FDF6E8] to-yolk/20 ${
        height === "short" ? "min-h-[40vh] pt-24" : "min-h-[90vh]"
      }`}
    >
      <div className="relative z-10 mx-auto w-full max-w-3xl px-6 py-16 text-center">
        {badge && (
          <motion.span
            className="mb-4 inline-block rounded-pill bg-yolk/30 px-4 py-1.5 text-sm font-semibold text-coffee"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {badge}
          </motion.span>
        )}
        <motion.h1
          className="font-display text-4xl font-bold text-coffee md:text-5xl lg:text-6xl"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-coffee/70 md:text-lg"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
