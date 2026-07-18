"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  // Mouse-tracking values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring-damped cursor position for buttery smooth parallax
  const springConfig = { damping: 25, stiffness: 80 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Background parallax transforms (shifts opposite to cursor — like looking around)
  const bgX = useTransform(x, [-1, 1], ["3%", "-3%"]);
  const bgY = useTransform(y, [-1, 1], ["3%", "-3%"]);

  // A second, faster layer for depth illusion (foreground vignette)
  const fgX = useTransform(x, [-1, 1], ["1%", "-1%"]);
  const fgY = useTransform(y, [-1, 1], ["1%", "-1%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize to -1 → 1
    const nx = (e.clientX - rect.left) / rect.width * 2 - 1;
    const ny = (e.clientY - rect.top) / rect.height * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Text letter reveal animation variants
  const wordmark = "VIORA";
  const letterVariants = {
    hidden: { y: 120, opacity: 0, rotateX: -60, skewY: 5 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      skewY: 0,
      transition: {
        duration: 1.2,
        delay: 0.3 + i * 0.12,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1.4, delay: 1.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const taglineVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, delay: 2, ease: "easeOut" },
    },
  };

  return (
    <section
      className="relative h-screen w-full overflow-hidden flex items-center justify-center cursor-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── BACKGROUND: Photorealistic interior with parallax ── */}
      <motion.div
        className="absolute inset-[-6%] z-0"
        style={{ x: bgX, y: bgY }}
      >
        <Image
          src="/hero.jpeg"
          alt="Viora luxury interior"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      {/* ── OVERLAY LAYERS ── */}
      {/* Uniform dark overlay for text legibility */}
      <div className="absolute inset-0 z-10 bg-black/75 pointer-events-none" />

      {/* Subtle film grain texture */}
      <motion.div
        className="absolute inset-[-6%] z-10 opacity-[0.04] pointer-events-none"
        style={{ x: fgX, y: fgY }}
        aria-hidden
      >
        {/* SVG noise filter */}
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </motion.div>

      {/* ── DECORATIVE VERTICAL GOLD LINES ── */}
      {["-35%", "35%"].map((pos, i) => (
        <motion.div
          key={i}
          className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C9A24B]/40 to-transparent z-20 pointer-events-none"
          style={{ left: pos }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.8 + i * 0.2, ease: "easeOut" }}
        />
      ))}

      {/* ── ARCH FRAME ACCENT ── */}
      <motion.div
        className="absolute inset-x-0 z-20 flex justify-center pointer-events-none"
        style={{ top: "8%" }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg width="320" height="400" viewBox="0 0 320 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 400 L10 160 Q10 10 160 10 Q310 10 310 160 L310 400"
            stroke="#C9A24B"
            strokeWidth="1"
            strokeOpacity="0.5"
            fill="none"
          />
          <path
            d="M30 400 L30 165 Q30 30 160 30 Q290 30 290 165 L290 400"
            stroke="#C9A24B"
            strokeWidth="0.5"
            strokeOpacity="0.2"
            fill="none"
          />
          {/* Diamond ornaments */}
          <rect x="156" y="4" width="8" height="8" transform="rotate(45 160 8)" fill="#C9A24B" opacity="0.6" />
          <rect x="4" y="196" width="6" height="6" transform="rotate(45 7 199)" fill="#C9A24B" opacity="0.3" />
          <rect x="309" y="196" width="6" height="6" transform="rotate(45 312 199)" fill="#C9A24B" opacity="0.3" />
        </svg>
      </motion.div>

      {/* ── HERO TEXT CONTENT ── */}
      <div className="relative z-30 flex flex-col items-center justify-center text-center px-4 pointer-events-none select-none">

        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 flex items-center space-x-4"
        >
          <div className="h-[1px] w-10 bg-[#C9A24B]/60" />
          <span className="text-[#C9A24B] text-[10px] tracking-[0.4em] uppercase font-light">
            Interior Studio
          </span>
          <div className="h-[1px] w-10 bg-[#C9A24B]/60" />
        </motion.div>

        {/* VIORA wordmark — per-letter stagger reveal */}
        <div className="overflow-hidden">
          <div className="flex items-end justify-center" style={{ perspective: "600px" }}>
            {wordmark.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block font-serif text-[clamp(80px,14vw,160px)] leading-none text-transparent bg-clip-text tracking-[0.12em]"
                style={{
                  backgroundImage: "linear-gradient(135deg, #C9A24B 0%, #F3E9DC 40%, #D4AF6A 60%, #C9A24B 100%)",
                  // Slight shimmer shift per letter
                  backgroundSize: "200% 100%",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Animated gold divider line */}
        <motion.div
          className="w-[clamp(200px,30vw,380px)] h-[1px] bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent mt-3 origin-center"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
        />

        {/* INTERIORS subtitle */}
        <motion.p
          variants={taglineVariants}
          initial="hidden"
          animate="visible"
          className="mt-4 font-sans text-[10px] md:text-[11px] tracking-[0.55em] text-[#F3E9DC]/80 uppercase font-light"
        >
          Interiors
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4, ease: "easeOut" }}
          className="mt-8 font-sans text-xs md:text-sm tracking-[0.25em] text-[#F3E9DC]/70 uppercase font-light"
        >
          Designing Spaces.&nbsp;&nbsp;Elevating Lifestyles.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4 pointer-events-auto"
        >
          <a
            href="#portfolio"
            className="group relative overflow-hidden border border-[#C9A24B] px-10 py-4 text-[10px] tracking-[0.35em] text-[#C9A24B] uppercase transition-colors duration-500 hover:text-[#3B0A1A]"
          >
            <span className="absolute inset-0 bg-[#C9A24B] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
            <span className="relative z-10">Explore Portfolio</span>
          </a>
          <a
            href="#contact"
            className="text-[10px] tracking-[0.35em] text-[#F3E9DC]/60 uppercase underline-offset-4 hover:text-[#C9A24B] hover:underline transition-colors duration-300"
          >
            Book Consultation
          </a>
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
      >
        <span className="text-[9px] tracking-[0.4em] text-[#F3E9DC]/40 uppercase">Scroll</span>
        <div className="relative w-[1px] h-14 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-[#C9A24B] to-transparent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
