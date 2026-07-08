"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ORDER_URL } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-baseline gap-0.5 ${className}`}>
      <span className="font-display text-xl font-bold tracking-tight text-coffee md:text-2xl">
        Egg
        <span className="relative inline-block">
          i
          <span
            className="absolute -top-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-yolk shadow-sm"
            aria-hidden="true"
          />
        </span>
        ngton&apos;s
      </span>
    </Link>
  );
}

function NavLink({
  href,
  label,
  isActive,
  onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group relative py-1 text-sm font-medium text-coffee transition-colors hover:text-burnt"
    >
      {label}
      <span
        className={`absolute -bottom-0.5 left-0 h-0.5 bg-burnt transition-all duration-300 ease-out ${
          isActive ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
      {isActive && (
        <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-burnt" />
      )}
    </Link>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="relative h-5 w-6">
      <motion.span
        className="absolute left-0 block h-0.5 w-full rounded-full bg-coffee"
        animate={open ? { top: 9, rotate: 45 } : { top: 2, rotate: 0 }}
        transition={{ duration: 0.25 }}
        style={{ top: open ? 9 : 2 }}
      />
      <motion.span
        className="absolute left-0 top-[9px] block h-0.5 w-full rounded-full bg-coffee"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute left-0 block h-0.5 w-full rounded-full bg-coffee"
        animate={open ? { top: 9, rotate: -45 } : { top: 16, rotate: 0 }}
        transition={{ duration: 0.25 }}
        style={{ top: open ? 9 : 16 }}
      />
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/#about") return pathname === "/" && false;
    if (href === "/") return pathname === "/";
    return pathname === href;
  };

  const solid = scrolled || mobileOpen || pathname !== "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid ? "bg-cream/95 shadow-soft backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        {/* Scroll progress bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-coffee/5">
          <motion.div
            className="h-full bg-yolk"
            style={{ width: `${scrollProgress * 100}%` }}
            transition={reducedMotion ? { duration: 0 } : undefined}
          />
        </div>

        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={isActive(link.href)}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-pill bg-yolk px-5 py-2 text-sm font-bold text-coffee shadow-soft transition-shadow hover:shadow-soft-lg sm:inline-block"
            >
              Order Online
            </a>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center md:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-cream md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-1 flex-col justify-center px-8 pt-20">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 font-display text-3xl font-bold text-coffee transition-colors hover:text-burnt"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="border-t border-coffee/10 p-6"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-pill bg-yolk py-4 text-center text-base font-bold text-coffee shadow-soft"
              >
                Order Online
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
