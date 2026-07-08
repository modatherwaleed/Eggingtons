"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FEATURES = {
  large: {
    title: "Bottomless Mimosa Brunch",
    description: "Unlimited mimosas with fresh-squeezed OJ — the perfect way to spend your weekend morning.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80",
    href: "/menu",
    linkText: "Learn More",
  },
  small: [
    {
      title: "Big Groups Welcome",
      description:
        "Accommodating large parties efficiently — family reunions, team breakfasts, and celebrations of all sizes.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
      href: "/contact",
    },
    {
      title: "Fresh, Local Ingredients",
      description:
        "Regional breads, seasonal produce, and AA extra-large eggs — sourced with care from Wyoming and beyond.",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
      href: "/#about",
    },
  ],
};

function LargeFeatureCard() {
  const { title, description, image, href, linkText } = FEATURES.large;

  return (
    <motion.div
      className="group relative overflow-hidden rounded-card border border-coffee/5 shadow-soft lg:col-span-2 lg:row-span-2"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(58, 42, 30, 0.16)" }}
    >
      <Link href={href} className="block h-full min-h-[320px] lg:min-h-[480px]">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 1024px) 100vw, 66vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee/85 via-coffee/30 to-transparent" />
        </div>
        <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
          <h3 className="font-display text-2xl font-bold text-cream md:text-3xl lg:text-4xl">
            {title}
          </h3>
          <p className="mt-2 max-w-md text-sm text-cream/80 md:text-base">{description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-yolk">
            {linkText}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function SmallFeatureCard({
  title,
  description,
  image,
  href,
  delay,
}: (typeof FEATURES.small)[number] & { delay: number }) {
  return (
    <motion.div
      className="group overflow-hidden rounded-card border border-coffee/5 bg-cream shadow-soft"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(58, 42, 30, 0.12)" }}
    >
      <Link href={href} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 1024px) 100vw, 33vw"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <h3 className="font-display text-xl font-bold text-coffee">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-coffee/70">{description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FeaturesGridSplitLarge() {
  return (
    <section className="py-20 md:py-28 bg-cream/50">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          className="mb-10 font-display text-3xl font-bold text-coffee md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          The Eggington&apos;s Experience
        </motion.h2>

        <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
          <LargeFeatureCard />
          {FEATURES.small.map((feature, i) => (
            <SmallFeatureCard key={feature.title} {...feature} delay={0.1 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
