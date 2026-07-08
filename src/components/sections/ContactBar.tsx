"use client";

import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { ADDRESS, MAPS_URL, ORDER_URL, PHONE, PHONE_HREF } from "@/lib/constants";

const SEGMENTS = [
  {
    id: "address",
    content: (
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 transition-colors hover:text-yolk"
      >
        <MapPin className="h-5 w-5 shrink-0 text-yolk" aria-hidden="true" />
        <span className="text-sm font-medium">{ADDRESS}</span>
      </a>
    ),
  },
  {
    id: "hours",
    content: (
      <div className="text-sm">
        <span className="font-semibold text-yolk">Open Daily</span>
        <span className="mx-2 text-cream/40">·</span>
        <span className="font-medium">6am – 2pm</span>
      </div>
    ),
  },
  {
    id: "phone",
    content: (
      <a
        href={PHONE_HREF}
        className="group flex items-center gap-3 transition-colors hover:text-yolk"
      >
        <Phone className="h-5 w-5 shrink-0 text-yolk" aria-hidden="true" />
        <span className="text-sm font-medium">{PHONE}</span>
      </a>
    ),
  },
];

export default function ContactBar() {
  return (
    <section className="bg-coffee py-10 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-[1fr_auto_auto_auto] md:items-center md:gap-0">
          {SEGMENTS.map((segment, index) => (
            <motion.div
              key={segment.id}
              className={`${
                index === 2 ? "col-span-2 md:col-span-1" : ""
              } md:px-6 ${index > 0 ? "md:border-l md:border-cream/15" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {segment.content}
            </motion.div>
          ))}

          <motion.div
            className="col-span-2 md:col-span-1 md:pl-6 md:border-l md:border-cream/15"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-pill bg-yolk px-6 py-3 text-center text-sm font-bold text-coffee shadow-soft transition-shadow hover:shadow-soft-lg md:w-auto md:whitespace-nowrap"
            >
              Order Online
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
