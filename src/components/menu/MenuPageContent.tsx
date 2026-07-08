"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ContactBar from "@/components/sections/ContactBar";
import PageHero from "@/components/ui/PageHero";
import SquiggleDivider from "@/components/ui/SquiggleDivider";
import { MAPS_URL, ORDER_URL } from "@/lib/constants";
import {
  formatPrice,
  MENU_NAV_ITEMS,
  MENU_SECTIONS,
  TAG_CONFIG,
  type MenuItem,
  type MenuSectionId,
  type MenuTag,
} from "@/lib/menu-data";

const NAVBAR_OFFSET = 128;

function TagChip({ tag }: { tag: MenuTag }) {
  const config = TAG_CONFIG[tag];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${config.className}`}
    >
      <span aria-hidden="true">{config.emoji}</span>
      {config.label}
    </span>
  );
}

function DishRow({ item, index }: { item: MenuItem; index: number }) {
  const reducedMotion = useReducedMotion();

  if (item.image) {
    return (
      <motion.div
        className="col-span-full overflow-hidden rounded-card border border-coffee/5 bg-cream shadow-soft md:col-span-2"
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
      >
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[200px]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
            />
            {item.chefsPick && (
              <span className="absolute top-3 left-3 rounded-pill bg-burnt px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Chef&apos;s Pick
              </span>
            )}
          </div>
          <div className="flex flex-col justify-center p-6">
            <DishContent item={item} />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="border-b border-coffee/8 pb-5 last:border-0"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <DishContent item={item} />
    </motion.div>
  );
}

function DishContent({ item }: { item: MenuItem }) {
  return (
    <>
      <div className="flex items-baseline gap-2">
        <h3 className="shrink-0 font-display text-lg font-semibold text-coffee">
          {item.name}
        </h3>
        <span className="flex-1 border-b border-dotted border-coffee/25 min-w-[1rem]" />
        <span className="shrink-0 font-semibold text-coffee">{formatPrice(item.price)}</span>
      </div>
      <p className="mt-1.5 text-sm italic text-coffee/65">{item.description}</p>
      {item.tags && item.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>
      )}
    </>
  );
}

function MimosaCallout() {
  return (
    <motion.section
      className="relative my-16 overflow-hidden rounded-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative min-h-[280px]">
        <Image
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80"
          alt="Bottomless mimosa brunch"
          fill
          className="object-cover"
          sizes="100vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee/90 via-coffee/70 to-coffee/40" />
        <div className="relative flex min-h-[280px] flex-col justify-center p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-yolk">
            Weekend Brunch Special
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-cream md:text-4xl">
            Bottomless Mimosa Brunch
          </h2>
          <p className="mt-3 max-w-lg text-cream/80">
            Unlimited mimosas made with fresh-squeezed orange juice and Wyoming-crafted
            vodka — the perfect way to spend your Saturday or Sunday morning downtown.
          </p>
          <p className="mt-4 font-display text-2xl font-bold text-yolk">$15.95 / person</p>
        </div>
      </div>
    </motion.section>
  );
}

export default function MenuPageContent() {
  const [activeSection, setActiveSection] = useState<MenuSectionId>(
    MENU_NAV_ITEMS[0].id
  );
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isScrollingRef = useRef(false);

  const scrollToSection = useCallback((id: MenuSectionId) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    isScrollingRef.current = true;
    setActiveSection(id);
    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    MENU_NAV_ITEMS.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isScrollingRef.current) {
            setActiveSection(id);
          }
        },
        { rootMargin: `-${NAVBAR_OFFSET}px 0px -60% 0px`, threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <PageHero
        title="Our Menu"
        subtitle="Fresh eggs, giant portions, and a little Mexican flair — served daily, 6am to 2pm."
        badge="Ask about our Bottomless Mimosas 🥂"
      />

      {/* Sticky category nav */}
      <div className="sticky top-[72px] z-30 border-b border-coffee/10 bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {MENU_NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`shrink-0 rounded-pill px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-burnt text-white shadow-soft"
                      : "border border-coffee/20 text-coffee hover:border-coffee/40 hover:bg-coffee/5"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {MENU_SECTIONS.map((section, sectionIndex) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => {
              sectionRefs.current[section.id] = el;
            }}
            className="mb-16 scroll-mt-32"
          >
            <div className="mb-8">
              <h2 className="font-display text-3xl font-bold text-coffee">{section.title}</h2>
              <SquiggleDivider className="mt-3" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {section.items.map((item, index) => (
                <DishRow key={item.id} item={item} index={sectionIndex * 10 + index} />
              ))}
            </div>

            {sectionIndex === 3 && <MimosaCallout />}
          </section>
        ))}

        <p className="mt-8 text-center text-sm text-coffee/60">
          Vegetarian options available. Please let your server know of any allergies.
        </p>

        <motion.div
          className="mt-16 rounded-card border border-coffee/5 bg-cream/80 p-8 text-center shadow-soft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-2xl font-bold text-coffee md:text-3xl">
            Ready to eat?
          </h2>
          <p className="mt-2 text-coffee/70">
            Order online or find us downtown.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-pill bg-burnt px-8 py-3 text-sm font-semibold text-white shadow-soft transition-shadow hover:shadow-soft-lg"
            >
              Order Online
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-pill border-2 border-coffee/30 px-8 py-3 text-sm font-semibold text-coffee transition-colors hover:border-coffee hover:bg-coffee/5"
            >
              Get Directions
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      <ContactBar />
    </>
  );
}
