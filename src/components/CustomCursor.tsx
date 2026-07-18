"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Slight lag for the house to "walk" behind the cursor
  const springX = useSpring(cursorX, { damping: 30, stiffness: 180, mass: 0.8 });
  const springY = useSpring(cursorY, { damping: 30, stiffness: 180, mass: 0.8 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    // Hide default cursor globally
    document.documentElement.style.cursor = "none";
    window.addEventListener("mousemove", move);

    return () => {
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove", move);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <style>{`
        *, *::before, *::after { cursor: none !important; }
      `}</style>

      {/* House silhouette cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none select-none"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-100%",   // anchor at base of house
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 32 32"
          style={{ filter: "drop-shadow(0 2px 6px rgba(201,162,75,0.45))" }}
        >
          {/* Chimney */}
          <rect x="19" y="4" width="3" height="7" fill="#C9A24B" />
          {/* Roof */}
          <polygon points="16,2 30,15 2,15" fill="#C9A24B" />
          {/* Body */}
          <rect x="5" y="14" width="22" height="17" fill="#C9A24B" />
          {/* Door */}
          <rect x="13" y="21" width="6" height="10" fill="#3B0A1A" opacity="0.85" />
          {/* Windows */}
          <rect x="7"  y="17" width="5" height="5" fill="#3B0A1A" opacity="0.85" />
          <rect x="20" y="17" width="5" height="5" fill="#3B0A1A" opacity="0.85" />
          {/* Door knob */}
          <circle cx="18" cy="27" r="0.8" fill="#C9A24B" />
        </svg>
      </motion.div>

      {/* Tiny gold dot at exact pointer tip */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="w-[5px] h-[5px] rounded-full bg-[#C9A24B]" />
      </motion.div>
    </>
  );
}
