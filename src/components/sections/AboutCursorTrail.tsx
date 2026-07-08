"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useIsTouchDevice } from "@/lib/hooks";

interface Particle {
  id: number;
  x: number;
  y: number;
  type: "dot" | "egg" | "coffee";
}

const MAX_PARTICLES = 12;

const STATS = [
  { value: "4.6★", label: "Rating" },
  { value: "550+", label: "Reviews" },
  { value: "6am–2pm", label: "Daily" },
];

let particleId = 0;

function TrailContainer({ sectionRef }: { sectionRef: React.RefObject<HTMLElement> }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const sectionOffsetRef = useRef<{ left: number; top: number } | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (reducedMotion || isTouch || !sectionRef.current) return;

      if (!sectionOffsetRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        sectionOffsetRef.current = {
          left: rect.left + window.scrollX,
          top: rect.top + window.scrollY,
        };
      }

      const x = e.pageX - sectionOffsetRef.current.left;
      const y = e.pageY - sectionOffsetRef.current.top;

      const types: Particle["type"][] = ["dot", "dot", "dot", "egg", "coffee"];
      const type = types[Math.floor(Math.random() * types.length)];

      setParticles((prev) => {
        const next = [...prev, { id: ++particleId, x, y, type }];
        return next.slice(-MAX_PARTICLES);
      });
    },
    [reducedMotion, isTouch, sectionRef]
  );

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || isTouch) return;

    const handleResize = () => {
      sectionOffsetRef.current = null;
    };

    const handleMouseEnter = () => {
      const rect = section.getBoundingClientRect();
      sectionOffsetRef.current = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
      };
    };

    window.addEventListener("resize", handleResize);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mousemove", handleMouseMove);
    };
  }, [reducedMotion, isTouch, sectionRef, handleMouseMove]);

  if (reducedMotion || isTouch) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{ left: p.x, top: p.y }}
            initial={{ opacity: 0.7, scale: 1 }}
            animate={{ opacity: 0, scale: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onAnimationComplete={() => removeParticle(p.id)}
          >
            {p.type === "dot" && (
              <div className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yolk/60" />
            )}
            {p.type === "egg" && (
              <div className="h-3 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yolk/50 border border-yolk/30" />
            )}
            {p.type === "coffee" && (
              <div className="h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-burnt/40 rotate-45" />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function AboutCursorTrail() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageTilt = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const imageY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-28"
    >
      <TrailContainer sectionRef={sectionRef} />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
        {/* Image column */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Organic blob behind image */}
          <svg
            className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] text-yolk/30 -z-10"
            viewBox="0 0 400 400"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M320,80 C360,120 380,200 340,280 C300,360 200,380 120,340 C40,300 20,200 60,120 C100,40 200,20 280,60 C300,70 310,75 320,80 Z" />
          </svg>

          <motion.div
            className="relative overflow-hidden rounded-card shadow-soft-lg"
            style={
              isTouch && !reducedMotion
                ? { rotateX: imageTilt, y: imageY }
                : undefined
            }
          >
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Warm, eclectic interior of Eggington's restaurant"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-3xl font-bold text-coffee md:text-4xl lg:text-5xl">
            A Downtown Casper Tradition
          </h2>

          <div className="mt-6 space-y-4 text-coffee/80 leading-relaxed">
            <p>
              For decades, Eggington&apos;s has been the heart of historic downtown Casper — a
              family-run gathering place where neighbors become regulars and every table feels
              like home.
            </p>
            <p>
              We start every morning with extra-large AA eggs and fresh-squeezed orange juice,
              never from concentrate. Our kitchen blends classic American breakfast comfort with
              bold Mexican specialties — chile rellenos, breakfast tamales, and egg quesadillas
              you won&apos;t find anywhere else in town.
            </p>
            <p>
              Step inside and you&apos;ll find checkered curtains, brass diner stools, and an
              eclectic charm that&apos;s impossible to replicate. It&apos;s sunny-morning cozy —
              the kind of place where portions are huge, coffee cups stay full, and nobody leaves
              hungry.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-8 border-t border-coffee/10 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-coffee">{stat.value}</p>
                <p className="mt-1 text-sm text-coffee/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
