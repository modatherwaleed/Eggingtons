"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, DISHES, MENU_URL, type DishCategory } from "@/lib/constants";

export default function FeaturesFilterGrid() {
  const [activeCategory, setActiveCategory] = useState<DishCategory>("all");
  const reducedMotion = useReducedMotion();

  const filteredDishes =
    activeCategory === "all"
      ? DISHES
      : DISHES.filter((d) => d.category === activeCategory);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl font-bold text-coffee md:text-4xl lg:text-5xl">
            What&apos;s Cooking
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-coffee/70">
            A little bit of everything — from classic eggs to our famous Mexican specialties.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="mt-10 -mx-6 px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-pill px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-burnt text-white shadow-soft"
                      : "border border-coffee/20 text-coffee hover:border-coffee/40 hover:bg-coffee/5"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dish grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish, index) => (
              <motion.article
                key={dish.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: reducedMotion ? 0 : index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group overflow-hidden rounded-card border border-coffee/5 bg-cream shadow-soft transition-shadow hover:shadow-soft-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                  {dish.tag && (
                    <span className="absolute top-3 left-3 rounded-pill bg-yolk px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-coffee">
                      {dish.tag}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold text-coffee">{dish.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-coffee/65">
                    {dish.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href={MENU_URL}
            className="inline-flex items-center gap-2 font-semibold text-burnt transition-colors hover:text-burnt/80"
          >
            See Full Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
