"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";

const projects = [
  { n: "01", title: "Lumière", tag: "Residential Design", location: "India Marina", imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" },
  { n: "02", title: "Solstice", tag: "Commercial Interior", location: "Downtown India", imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop" },
  { n: "03", title: "Vérité", tag: "Full Renovation", location: "Palm Jumeirah", imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" },
  { n: "04", title: "Forma", tag: "Space Planning", location: "Abu Dhabi", imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop" },
];

export default function Portfolio() {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="bg-[#F5EDE4] text-[#3B0A1A] overflow-hidden">
      {/* Label bar */}
      <div className="border-b border-[#3B0A1A]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Project Exhibition</span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Selected Works</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[9px] uppercase tracking-[0.45em] text-[#C9A24B] mb-4">Curated Work</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#3B0A1A] leading-[1.1]">
              A Curated Collection<br />
              of <em className="text-[#C9A24B] not-italic">Visual Stories.</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-xs"
          >
            <p className="text-sm text-[#3B0A1A]/55 leading-relaxed mb-5">
              Each project is approached with a curator's eye and a designer's intuition.
            </p>
            <Link href="/portfolio" className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#3B0A1A] border-b border-[#3B0A1A]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors">
              Explore the Work →
            </Link>
          </motion.div>
        </div>

        {/* Project grid — matching the numbered card style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              onClick={() => setSelected(p)}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#3B0A1A]/10 mb-3">
                {/* Numbered badge */}
                <span className="absolute top-3 left-3 z-10 font-serif text-xs text-[#F3E9DC]/60 tracking-wider">{p.n}</span>

                {/* Placeholder pattern */}
                <div className="absolute inset-0 flex items-center justify-center text-[#3B0A1A]/20 font-serif text-2xl">
                  {p.title}
                </div>

                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={p.imageUrl}
                    alt={p.title}
                    fill
                    className="object-cover"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </motion.div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#3B0A1A]/0 group-hover:bg-[#3B0A1A]/30 transition-colors duration-500 flex items-center justify-center">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#F3E9DC] opacity-0 group-hover:opacity-100 transition-opacity duration-300">View →</span>
                </div>
              </div>

              {/* Labels below image */}
              <p className="font-serif text-lg text-[#3B0A1A] leading-tight">{p.title}</p>
              <p className="text-[8px] uppercase tracking-[0.3em] text-[#C9A24B] mt-1">{p.tag}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-[#3B0A1A]/90 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-4xl bg-[#F5EDE4] z-10 overflow-hidden"
          >
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center border border-[#3B0A1A]/20 text-[#3B0A1A]">
              <X size={18} />
            </button>
            <div className="relative aspect-video bg-[#3B0A1A]/10 flex items-center justify-center text-[#3B0A1A]/20 font-serif text-4xl">
              {selected.title}
              <Image src={selected.imageUrl} alt={selected.title} fill className="object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            </div>
            <div className="p-8">
              <p className="text-[9px] uppercase tracking-[0.4em] text-[#C9A24B] mb-2">{selected.tag} · {selected.location}</p>
              <h3 className="font-serif text-3xl text-[#3B0A1A]">{selected.title}</h3>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
