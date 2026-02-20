import React from "react";
import { motion } from "framer-motion";

const lanternColors = ["#F6B93B", "#E58E26", "#FA983A", "#F8C291", "#FFD32A"];

function Lantern({ delay, x, size, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: -60 }}
      animate={{
        y: ["0vh", "110vh"],
        rotate: [0, 5, -5, 3, -3, 0],
        opacity: [0, 1, 1, 1, 0.5, 0],
      }}
      transition={{
        duration: 18 + Math.random() * 10,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width={size} height={size * 1.6} viewBox="0 0 40 64" fill="none">
        <rect x="16" y="0" width="8" height="6" rx="1" fill="#8B6914" />
        <ellipse cx="20" cy="10" rx="3" ry="3" fill={color} opacity="0.9" />
        <path
          d="M8 14 C8 8, 32 8, 32 14 L34 42 C34 52, 6 52, 6 42 Z"
          fill={color}
          opacity="0.85"
        />
        <path
          d="M8 14 C8 8, 32 8, 32 14 L34 42 C34 52, 6 52, 6 42 Z"
          fill="url(#lanternGlow)"
          opacity="0.4"
        />
        <ellipse cx="20" cy="30" rx="6" ry="8" fill="#FFF3CD" opacity="0.5" />
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="40%">
            <stop offset="0%" stopColor="#FFF8E1" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function Star({ delay, x, y, size }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 3 + Math.random() * 2, delay, repeat: Infinity }}
    >
      <svg width={size} height={size} viewBox="0 0 12 12" fill="#FFD700">
        <polygon points="6,0 7.5,4.5 12,4.5 8.5,7.5 9.5,12 6,9 2.5,12 3.5,7.5 0,4.5 4.5,4.5" />
      </svg>
    </motion.div>
  );
}

export default function FloatingLanterns() {
  const lanterns = Array.from({ length: 6 }, (_, i) => ({
    delay: i * 3.5,
    x: 5 + Math.random() * 90,
    size: 28 + Math.random() * 18,
    color: lanternColors[i % lanternColors.length],
  }));

  const stars = Array.from({ length: 15 }, (_, i) => ({
    delay: i * 0.5,
    x: Math.random() * 100,
    y: Math.random() * 40,
    size: 6 + Math.random() * 8,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((s, i) => (
        <Star key={`star-${i}`} {...s} />
      ))}
      {lanterns.map((l, i) => (
        <Lantern key={`lantern-${i}`} {...l} />
      ))}
    </div>
  );
}