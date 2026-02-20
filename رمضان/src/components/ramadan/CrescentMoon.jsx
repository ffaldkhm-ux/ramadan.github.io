import React from "react";
import { motion } from "framer-motion";

export default function CrescentMoon() {
  return (
    <motion.div
      className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10"
      animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#moonGlow)" />
        <path
          d="M50 5 C75 5, 95 25, 95 50 C95 75, 75 95, 50 95 C65 85, 70 65, 70 50 C70 35, 65 15, 50 5Z"
          fill="#FFD700"
        />
        <path
          d="M50 5 C75 5, 95 25, 95 50 C95 75, 75 95, 50 95 C65 85, 70 65, 70 50 C70 35, 65 15, 50 5Z"
          fill="url(#moonInner)"
          opacity="0.3"
        />
        <defs>
          <linearGradient id="moonInner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8DC" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}