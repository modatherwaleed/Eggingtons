"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Coffee, ForkKnife, Sun } from "lucide-react";
import { ESTABLISHED_YEAR, HERO_CARDS, MENU_URL, ORDER_URL } from "@/lib/constants";

const SCATTERED_ICONS = [
  { Icon: Coffee, top: "12%", left: "18%", size: 28, rotate: -12 },
  { Icon: Sun, top: "22%", right: "22%", size: 32, rotate: 8 },
  { Icon: ForkKnife, top: "55%", left: "12%", size: 24, rotate: 15 },
  { Icon: Coffee, top: "68%", right: "15%", size: 26, rotate: -8 },
  { Icon: Sun, top: "38%", left: "45%", size: 22, rotate: 20 },
  { Icon: ForkKnife, top: "78%", left: "38%", size: 20, rotate: -15 },
];

function FloatingCard({
  id,
  caption,
  label,
  image,
  rotation,
  floatDuration,
  floatDelay,
  position,
}: (typeof HERO_CARDS)[number]) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute hidden lg:block w-36 xl:w-44 ${position}`}
      style={{ rotate: `${rotation}deg` }}
      animate={
        reducedMotion
          ? undefined
          : { y: [0, -10, 0] }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: floatDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: floatDelay,
            }
      }
      whileHover={
        reducedMotion
          ? undefined
          : { y: -14, scale: 1.05, boxShadow: "0 16px 48px rgba(58, 42, 30, 0.22)" }
      }
    >
      <div className="relative overflow-hidden rounded-card bg-cream shadow-soft-lg border border-coffee/5">
        <div className="relative aspect-square">
          <Image
            src={image}
            alt={label}
            fill
            className="object-cover"
            sizes="176px"
            priority={id === "benedict" || id === "tamales"}
          />
        </div>
        <div className="absolute top-2 left-2">
          <span className="rounded-pill bg-yolk px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-coffee">
            {caption}
          </span>
        </div>
        <p className="px-3 py-2 text-xs font-medium text-coffee">{label}</p>
      </div>
    </motion.div>
  );
}

function MobileCardStrip() {
  const sorted = [...HERO_CARDS].sort((a, b) => a.mobileOrder - b.mobileOrder);

  return (
    <div className="mt-8 lg:hidden -mx-4 px-4">
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
        {sorted.map((card) => (
          <div
            key={card.id}
            className="snap-start shrink-0 w-36 overflow-hidden rounded-card bg-cream shadow-soft border border-coffee/5"
            style={{ rotate: `${card.rotation}deg` }}
          >
            <div className="relative aspect-square">
              <Image
                src={card.image}
                alt={card.label}
                fill
                className="object-cover"
                sizes="144px"
                priority={card.mobileOrder <= 2}
              />
              <span className="absolute top-2 left-2 rounded-pill bg-yolk px-2 py-0.5 text-[10px] font-semibold uppercase text-coffee">
                {card.caption}
              </span>
            </div>
            <p className="px-2 py-2 text-xs font-medium text-coffee">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroBillboardBrandFloatingCards() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-[#FDF6E8] to-yolk/20">
      {/* Scattered icon pattern */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SCATTERED_ICONS.map(({ Icon, top, left, right, size, rotate }, i) => (
          <Icon
            key={i}
            className="absolute text-coffee/[0.06]"
            style={{ top, left, right, width: size, height: size, rotate: `${rotate}deg` }}
          />
        ))}
      </div>

      {/* Desktop floating cards */}
      {HERO_CARDS.map((card) => (
        <FloatingCard key={card.id} {...card} />
      ))}

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center">
        <motion.h1
          className="font-display text-[clamp(2.25rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-coffee"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Eggington&apos;s
        </motion.h1>

        <motion.p
          className="mt-4 font-display text-lg italic text-coffee/75 md:text-xl"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Casper&apos;s Favorite Breakfast, Brunch &amp; Lunch Since {ESTABLISHED_YEAR}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={MENU_URL}
            className="rounded-pill bg-burnt px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-shadow hover:shadow-soft-lg"
          >
            View Menu
          </Link>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-pill border-2 border-coffee/30 bg-transparent px-8 py-3.5 text-sm font-semibold text-coffee transition-colors hover:border-coffee hover:bg-coffee/5"
          >
            Order Online
          </a>
        </motion.div>

        <MobileCardStrip />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <ChevronDown className="h-6 w-6 text-coffee/40" aria-hidden="true" />
        <span className="sr-only">Scroll down</span>
      </motion.div>
    </section>
  );
}
