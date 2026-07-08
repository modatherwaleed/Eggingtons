import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { ADDRESS, ORDER_URL } from "@/lib/constants";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { href: "https://facebook.com", label: "Facebook", Icon: Facebook },
  { href: "https://instagram.com", label: "Instagram", Icon: Instagram },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-coffee text-cream">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold">
              Egg<span className="text-yolk">ı</span>ngton&apos;s
            </p>
            <p className="mt-3 text-sm text-cream/70 leading-relaxed">
              Casper&apos;s favorite breakfast, brunch &amp; lunch since 1985.
              <br />
              {ADDRESS}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-yolk">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-yolk"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/80 transition-colors hover:text-yolk"
                >
                  Order Online
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-yolk">
              Follow Us
            </p>
            <div className="mt-4 flex gap-4">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-yolk hover:text-yolk"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-cream/50">Open Daily · 6am – 2pm</p>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-center text-xs text-cream/40">
          © {year} Eggington&apos;s. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
