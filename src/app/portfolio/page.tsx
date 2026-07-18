"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const projects = [
  { id: 1, title: "Lumière", tag: "Residential Design", location: "India Marina", imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop", size: "large" },
  { id: 2, title: "Solstice", tag: "Commercial Interior", location: "Downtown India", imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop", size: "small" },
  { id: 3, title: "Vérité", tag: "Full Renovation", location: "Palm Jumeirah", imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop", size: "small" },
  { id: 4, title: "Forma", tag: "Space Planning", location: "Abu Dhabi", imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop", size: "medium" },
  { id: 5, title: "Oasis", tag: "Villa Interior", location: "Emirates Hills", imageUrl: "https://images.unsplash.com/photo-1598928506311-c55d43f127bb?q=80&w=800&auto=format&fit=crop", size: "small" },
  { id: 6, title: "Aura", tag: "Penthouse", location: "Business Bay", imageUrl: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format&fit=crop", size: "medium" },
  { id: 7, title: "Echo", tag: "Concept Store", location: "Al Quoz", imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop", size: "large" },
  { id: 8, title: "Zenith", tag: "Executive Office", location: "DIFC", imageUrl: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=800&auto=format&fit=crop", size: "small" },
];

function ParallaxImage({ src, alt, className }: { src: string, alt: string, className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, height: "130%" }} className="absolute inset-0 top-[-15%]">
        <Image src={src} alt={alt} fill className="object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </motion.div>
    </div>
  );
}

export default function PortfolioPage() {
  const title = "Our Masterpieces";

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 1.2, delay: i * 0.05 + 0.3, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#3B0A1A] text-[#F3E9DC] overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24B] mb-6 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-[#C9A24B]/50" />
            Selected Works
          </p>
        </motion.div>

        <div className="overflow-hidden mb-12" style={{ perspective: "600px" }}>
          {title.split("").map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="inline-block font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider"
              style={{ display: char === " " ? "inline" : "inline-block" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="max-w-md"
        >
          <p className="text-sm text-[#F3E9DC]/60 leading-relaxed">
            A curated exhibition of our most defining projects. Each space is a testament to our commitment to narrative, precision, and timeless elegance.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto w-full pb-32">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="break-inside-avoid relative group block cursor-pointer"
            >
              <div className="relative p-3">
                {/* Gold border frame that expands on hover */}
                <div className="absolute inset-0 border border-[#C9A24B]/0 group-hover:border-[#C9A24B]/40 transition-colors duration-700 pointer-events-none" />

                {/* Image Container */}
                <div className="relative overflow-hidden bg-[#F5EDE4]/5">
                  <div className={`
                    ${project.size === 'large' ? 'aspect-[3/4]' : ''}
                    ${project.size === 'medium' ? 'aspect-square' : ''}
                    ${project.size === 'small' ? 'aspect-[4/3]' : ''}
                  `}>
                    <ParallaxImage src={project.imageUrl} alt={project.title} className="w-full h-full" />
                  </div>

                  {/* Hover overlay darkener */}
                  <div className="absolute inset-0 bg-[#3B0A1A]/0 group-hover:bg-[#3B0A1A]/40 transition-colors duration-500" />

                  {/* Hover Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24B] mb-2">{project.tag}</span>
                    <h3 className="font-serif text-3xl text-[#F3E9DC] mb-1">{project.title}</h3>
                    <span className="text-xs text-[#F3E9DC]/60">{project.location}</span>
                  </div>
                </div>
              </div>

              {/* Default labels (hidden on hover) */}
              <div className="mt-4 flex items-center justify-between opacity-100 group-hover:opacity-0 transition-opacity duration-300 px-3">
                <span className="font-serif text-lg text-[#F3E9DC]">{project.title}</span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A24B]">{project.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="border-t border-[#C9A24B]/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24B] mb-6">Next Steps</p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#F3E9DC] mb-10">
              Ready to begin<br />your own story?
            </h2>
            <Link href="/#contact" className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#F3E9DC] border-b border-[#F3E9DC]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors">
              Schedule a Consultation →
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
