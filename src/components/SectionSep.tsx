"use client";

import { motion } from "framer-motion";

// Invisible spacer with a subtle centred diamond — keeps the rhythm between sections
export default function SectionSep() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex items-center justify-center py-0 bg-[#3B0A1A]"
    >
      {/* no visible height — transitions handled by alternating section bg-colors */}
    </motion.div>
  );
}
