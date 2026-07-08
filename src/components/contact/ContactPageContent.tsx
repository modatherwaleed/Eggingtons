"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  ADDRESS,
  MAPS_URL,
  PHONE,
  PHONE_HREF,
} from "@/lib/constants";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const CONTACT_REASONS = [
  "General Question",
  "Reservations",
  "Catering",
  "Feedback",
  "Careers",
];

const SOCIALS = [
  { href: "https://facebook.com", label: "Facebook", Icon: Facebook },
  { href: "https://instagram.com", label: "Instagram", Icon: Instagram },
];

function useOpenStatus() {
  const now = new Date();
  const hours = now.getHours() + now.getMinutes() / 60;
  const isOpen = hours >= 6 && hours < 14;
  const today = DAYS[now.getDay()];
  return { isOpen, today };
}

function PostcardInfo() {
  const reducedMotion = useReducedMotion();
  const { isOpen, today } = useOpenStatus();

  return (
    <motion.div
      className="relative"
      initial={reducedMotion ? false : { opacity: 0, rotate: -3, y: 20 }}
      whileInView={{ opacity: 1, rotate: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Deckled edge mask */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <filter id="deckled">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
          </filter>
        </defs>
      </svg>

      <div className="rounded-card border border-coffee/10 bg-cream p-8 shadow-soft-lg">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-display text-xl font-bold text-coffee">A postcard from Eggington&apos;s</p>
          <span
            className={`rounded-pill px-3 py-1 text-xs font-bold uppercase tracking-wide ${
              isOpen ? "bg-sage/20 text-sage" : "bg-coffee/10 text-coffee/60"
            }`}
          >
            {isOpen ? "Open Now" : "Closed"}
          </span>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-coffee/50">
              Address
            </p>
            <p className="mt-1 font-medium text-coffee">
              229 E 2nd St, Casper, WY 82601
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-burnt hover:text-burnt/80"
            >
              <MapPin className="h-3.5 w-3.5" />
              Get Directions
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-coffee/50">
              Phone
            </p>
            <a
              href={PHONE_HREF}
              className="mt-1 inline-flex items-center gap-2 font-medium text-coffee hover:text-burnt"
            >
              <Phone className="h-4 w-4 text-burnt" />
              {PHONE}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-coffee/50">
              Hours
            </p>
            <ul className="mt-2 space-y-1">
              {DAYS.map((day) => (
                <li
                  key={day}
                  className={`flex justify-between rounded-lg px-3 py-1.5 text-sm ${
                    day === today ? "bg-yolk/25 font-semibold text-coffee" : "text-coffee/70"
                  }`}
                >
                  <span>{day}</span>
                  <span>6:00 AM – 2:00 PM</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3 pt-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/15 text-coffee/70 transition-colors hover:border-burnt hover:text-burnt"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MapEmbed() {
  return (
    <motion.div
      className="relative h-full min-h-[320px] overflow-hidden rounded-card border border-coffee/10 shadow-soft-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
    >
      <iframe
        title="Eggington's location on Google Maps"
        src="https://maps.google.com/maps?q=229+E+2nd+St,+Casper,+WY+82601&output=embed"
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      {/* Custom pin */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <div className="flex flex-col items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yolk shadow-soft-lg border-2 border-coffee">
            <span className="text-lg" aria-hidden="true">🍳</span>
          </div>
          <div className="h-0 w-0 border-x-8 border-x-transparent border-t-[10px] border-t-yolk" />
        </div>
      </div>
    </motion.div>
  );
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        className={`peer w-full rounded-xl border bg-cream/50 px-4 pb-2 pt-6 text-coffee outline-none transition-colors ${
          error ? "border-burnt" : "border-coffee/15 focus:border-burnt"
        }`}
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          floated
            ? "top-2 text-xs font-semibold text-burnt"
            : "top-4 text-sm text-coffee/50"
        }`}
      >
        {label}
        {required && " *"}
      </label>
      {error && <p className="mt-1 text-xs text-burnt">{error}</p>}
    </div>
  );
}

function ContactForm() {
  const reducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    reason: CONTACT_REASONS[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reasonFocused, setReasonFocused] = useState(false);
  const reasonFloated = reasonFocused || form.reason.length > 0;

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", phone: "", reason: CONTACT_REASONS[0], message: "" });
    setTimeout(() => setSuccess(false), 5000);
  };

  const fields = [
    { id: "name", label: "Name", key: "name" as const, required: true },
    { id: "email", label: "Email", key: "email" as const, type: "email", required: true },
    { id: "phone", label: "Phone (optional)", key: "phone" as const },
  ];

  return (
    <motion.div
      className="rounded-card border border-coffee/10 bg-cream p-8 shadow-soft"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="font-display text-2xl font-bold text-coffee">Send Us a Note</h2>
      <p className="mt-2 text-sm text-coffee/65">
        Questions, catering inquiries, or just want to say hello? We&apos;d love to hear from you.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {fields.map((field, i) => (
          <motion.div
            key={field.id}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <FloatingInput
              id={field.id}
              label={field.label}
              type={field.type}
              value={form[field.key]}
              onChange={(v) => setForm((f) => ({ ...f, [field.key]: v }))}
              error={errors[field.key as keyof FormErrors]}
              required={field.required}
            />
          </motion.div>
        ))}

        <div className="relative">
          <select
            id="reason"
            value={form.reason}
            onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
            onFocus={() => setReasonFocused(true)}
            onBlur={() => setReasonFocused(false)}
            className="w-full appearance-none rounded-xl border border-coffee/15 bg-cream/50 px-4 pb-2 pt-6 text-coffee outline-none transition-colors focus:border-burnt"
          >
            {CONTACT_REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <label
            htmlFor="reason"
            className={`pointer-events-none absolute left-4 transition-all duration-200 ${
              reasonFloated
                ? "top-2 text-xs font-semibold text-burnt"
                : "top-4 text-sm text-coffee/50"
            }`}
          >
            Reason for contact
          </label>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24, duration: 0.4 }}
        >
          <div className="relative">
            <textarea
              id="message"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              rows={4}
              className={`w-full rounded-xl border bg-cream/50 px-4 py-3 text-coffee outline-none transition-colors ${
                errors.message ? "border-burnt" : "border-coffee/15 focus:border-burnt"
              }`}
              placeholder="Your message *"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-burnt">{errors.message}</p>
            )}
          </div>
        </motion.div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-pill bg-burnt py-3.5 text-sm font-semibold text-white shadow-soft transition-shadow hover:shadow-soft-lg disabled:opacity-70 sm:w-auto sm:px-10"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>

      <AnimatePresence>
        {success && (
          <motion.div
            className="mt-4 flex items-center gap-3 rounded-xl bg-sage/15 px-4 py-3 text-sm font-medium text-sage"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <Check className="h-5 w-5 shrink-0" />
            Thanks! We&apos;ll get back to you soon 🍳
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ContactPageContent() {
  return (
    <>
      <PageHero
        title="Come Say Hi"
        subtitle="Downtown Casper's favorite table is waiting for you."
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <PostcardInfo />
          <MapEmbed />
        </div>

        <div className="mt-16">
          <ContactForm />
        </div>

        <motion.aside
          className="mt-10 flex flex-col items-start gap-4 rounded-card border border-yolk/30 bg-yolk/10 p-6 sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="font-display text-lg font-semibold text-coffee">
              Large group or weekend brunch?
            </p>
            <p className="mt-1 text-sm text-coffee/70">
              We recommend calling ahead — average wait without a reservation is 30 minutes.
            </p>
          </div>
          <Link
            href={PHONE_HREF}
            className="inline-flex shrink-0 items-center gap-2 rounded-pill bg-coffee px-6 py-3 text-sm font-semibold text-cream shadow-soft transition-shadow hover:shadow-soft-lg"
          >
            <Phone className="h-4 w-4" />
            Call to Reserve
          </Link>
        </motion.aside>
      </div>

      {/* Closing strip instead of ContactBar */}
      <div className="border-t border-coffee/10 bg-cream py-12 text-center">
        <p className="font-display text-2xl font-bold text-coffee md:text-3xl">
          See you soon, Casper!
        </p>
        <p className="mt-2 text-sm text-coffee/60">{ADDRESS}</p>
      </div>
    </>
  );
}
