"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }
  }),
};

export default function About() {
  const credentials = [
    { label: "Qualification", value: "BA (Hons) Interior Design" },
    { label: "Specialisation", value: "Residential & Commercial Luxury" },
    { label: "Philosophy", value: "Curating Bespoke, Elevated Living" },
  ];

  return (
    <section id="about" className="bg-[#F5EDE4] text-[#3B0A1A]">
      {/* Top label bar */}
      <div className="border-b border-[#3B0A1A]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Founder & Creative Director</span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Studio</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">

          {/* LEFT — Portrait in arched frame */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Arch frame container */}
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Background offset frame */}
              <div className="absolute top-4 left-4 right-[-8px] bottom-[-8px] border border-[#C9A24B]/30 rounded-t-[140px]" />

              {/* Main portrait */}
              <div className="relative aspect-[3/4] rounded-t-[130px] overflow-hidden bg-[#3B0A1A]/10 border border-[#3B0A1A]/10">
                <Image
                  src="/aleena-portrait.jpg"
                  alt="Aleena Ibtesam — Founder, Viora Interiors"
                  fill
                  className="object-cover object-top"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
                {/* Portrait placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-end p-8 bg-gradient-to-t from-[#3B0A1A]/70 to-transparent">
                  <p className="font-serif text-xl text-[#F3E9DC] tracking-wide">Aleena Ibtesam</p>
                  <p className="text-[9px] tracking-[0.4em] text-[#C9A24B] uppercase mt-1">BA (Hons) Interior Design</p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-8 -right-6 w-24 h-24 rounded-full bg-[#3B0A1A] border border-[#C9A24B]/30 flex flex-col items-center justify-center"
              >
                <span className="font-serif text-xs text-[#C9A24B] tracking-widest leading-none">DESIGN</span>
                <span className="w-8 h-[1px] bg-[#C9A24B]/40 my-1" />
                <span className="text-[8px] tracking-[0.25em] text-[#F3E9DC]/60 uppercase">With Soul</span>
              </motion.div>
            </div>
          </motion.div>

          {/* SPACER col */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* RIGHT — Bio & credentials */}
          <div className="lg:col-span-6 flex flex-col justify-center pt-4 lg:pt-12">
            <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-[9px] uppercase tracking-[0.45em] text-[#C9A24B] mb-6">About The Founder</p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#3B0A1A] leading-[1.1] mb-8">
                Where Intuition<br />
                <em className="text-[#C9A24B] not-italic">Meets Precision.</em>
              </h2>
            </motion.div>

            <motion.p
              custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-sm leading-[1.9] text-[#3B0A1A]/65 mb-6 max-w-lg"
            >
              Aleena Ibtesam founded Viora Interiors on the belief that a space should tell a story — yours. With a degree in Interior Design and years of bespoke project experience, she approaches every commission as a curator would: with a discerning eye and an unwavering commitment to the extraordinary.
            </motion.p>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-sm leading-[1.9] text-[#3B0A1A]/65 mb-12 max-w-lg"
            >
              "Designing spaces isn't about placing objects. It's about choreographing light, texture, and flow to craft an emotion."
              <br /><em className="text-[#C9A24B] not-italic">— Aleena Ibtesam</em>
            </motion.p>

            {/* Credentials grid */}
            <motion.div
              custom={3} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#3B0A1A]/10 pt-8"
            >
              {credentials.map((c, i) => (
                <div key={i}>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#C9A24B] mb-1">{c.label}</p>
                  <p className="text-xs text-[#3B0A1A]/70 leading-relaxed">{c.value}</p>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
