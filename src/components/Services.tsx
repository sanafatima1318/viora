"use client";

import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { Compass, Grid, Home, Gem, Coffee } from "lucide-react";

const services = [
  { n: "01", title: "Interior Design", tag: "Full-Scope", description: "Complete bespoke interiors tailored to your aesthetic and functional needs, from concept to completion.", icon: Compass },
  { n: "02", title: "Space Planning", tag: "Strategic", description: "Optimising flow and spatial organisation to maximise comfort and the potential of every room.", icon: Grid },
  { n: "03", title: "Renovation", tag: "Full-Scale", description: "Full-scale remodelling from structural concept to exquisite execution, breathing new life into existing spaces.", icon: Home },
  { n: "04", title: "Styling", tag: "Detail", description: "Curating furniture, art, and décor to provide the perfect finishing layer of personality and warmth.", icon: Gem },
  { n: "05", title: "Consultation", tag: "Advisory", description: "Expert direction to guide and empower you through your own interior journey at every stage.", icon: Coffee },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="bg-[#3B0A1A] text-[#F3E9DC]">
      {/* Label bar */}
      <div className="border-b border-[#C9A24B]/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#F3E9DC]/30">Expertise</span>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rotate-45 border border-[#C9A24B]/40 inline-block" />
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Our<br />
              <em className="text-[#C9A24B] not-italic">Selected</em><br />
              Services
            </motion.h2>
          </div>
          <div className="md:col-span-5 flex items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.9 }}
              className="text-sm leading-relaxed text-[#F3E9DC]/50 max-w-xs"
            >
              Every service is an opportunity to bring your vision to life with deliberate care, refined taste, and expert craftsmanship.
            </motion.p>
          </div>
        </div>

        {/* Service rows — click to expand */}
        <div className="border-t border-[#C9A24B]/15">
          {services.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              onClick={() => setActive(active === i ? null : i)}
              className="group cursor-pointer border-b border-[#C9A24B]/15 py-6 md:py-8"
            >
              <div className="flex items-center gap-6 md:gap-10">
                {/* Number */}
                <span className="font-serif text-xs text-[#C9A24B]/40 tracking-wider w-8 shrink-0">{s.n}</span>

                {/* Icon */}
                <div className="w-10 h-10 rounded-full border border-[#C9A24B]/20 flex items-center justify-center group-hover:border-[#C9A24B]/60 transition-colors shrink-0">
                  <s.icon size={16} className="text-[#C9A24B]/60 group-hover:text-[#C9A24B] transition-colors" />
                </div>

                {/* Title + tag */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="font-serif text-xl md:text-2xl text-[#F3E9DC] group-hover:text-[#C9A24B] transition-colors duration-300">{s.title}</h3>
                  <span className="text-[8px] uppercase tracking-[0.35em] text-[#C9A24B]/40 border border-[#C9A24B]/20 px-3 py-1 self-start sm:self-auto">{s.tag}</span>
                </div>

                {/* Arrow */}
                <span className={`text-[#C9A24B] text-lg shrink-0 transition-transform duration-300 ${active === i ? "rotate-45" : "group-hover:translate-x-1"}`}>→</span>
              </div>

              {/* Expanded description */}
              {active === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-[4.5rem] md:pl-28 pt-4"
                >
                  <p className="text-sm leading-[1.9] text-[#F3E9DC]/55 max-w-lg">{s.description}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
