"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { n: "01", title: "Consultation", desc: "An intimate conversation to understand your lifestyle, vision, and the emotions you want your space to evoke." },
  { n: "02", title: "Concept", desc: "Mood boards, material palettes, and spatial sketches that translate your story into a tangible visual language." },
  { n: "03", title: "Design", desc: "Detailed 3D renderings, technical drawings, and curated specifications — every element considered." },
  { n: "04", title: "Execution", desc: "Our network of artisans and contractors bring the design to life under Aleena's meticulous oversight." },
  { n: "05", title: "Reveal", desc: "The final styling and handover of your transformed, beautifully curated luxury space." },
];


export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="bg-[#3B0A1A] text-[#F3E9DC]">
      {/* Label bar */}
      <div className="border-b border-[#C9A24B]/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#F3E9DC]/30">How We Work</span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#F3E9DC]/30">Curation Notes</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* LEFT — Header + Stats */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="sticky top-32"
            >
              <p className="text-[9px] uppercase tracking-[0.45em] text-[#C9A24B] mb-6">The Process</p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.15] mb-10">
                Thoughtful,<br />
                <em className="text-[#C9A24B] not-italic">Expressive,</em><br />
                Precise.
              </h2>
              <p className="text-sm text-[#F3E9DC]/45 leading-relaxed mb-14 max-w-xs">
                Viora's process is as considered as the spaces it creates — each phase designed to ensure clarity, collaboration, and flawless results.
              </p>
            </motion.div>
          </div>

          {/* RIGHT — Timeline */}
          <div className="lg:col-span-8" ref={containerRef}>
            <div className="relative pl-10 border-l border-[#C9A24B]/15">
              {/* Animated draw line */}
              <motion.div
                className="absolute top-0 left-0 w-[1px] bg-[#C9A24B] origin-top"
                style={{ height: lineH }}
              />

              {steps.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: i * 0.1 }}
                  className={`relative mb-14 last:mb-0`}
                >
                  {/* Node */}
                  <div className="absolute -left-[2.6rem] top-0 flex items-center justify-center">
                    <div className="w-3 h-3 rotate-45 border border-[#C9A24B] bg-[#3B0A1A]" />
                  </div>

                  <p className="text-[9px] uppercase tracking-[0.4em] text-[#C9A24B]/50 mb-3">{s.n}</p>
                  <h3 className="font-serif text-2xl text-[#F3E9DC] mb-3">{s.title}</h3>
                  <p className="text-sm text-[#F3E9DC]/50 leading-[1.85] max-w-md">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
