"use client";

import { motion } from "framer-motion";

const leaves = [
  { size: 16, x: "10%", delay: 0, duration: 8, opacity: 0.15 },
  { size: 12, x: "25%", delay: 2, duration: 10, opacity: 0.1 },
  { size: 20, x: "60%", delay: 1, duration: 12, opacity: 0.12 },
  { size: 14, x: "80%", delay: 4, duration: 9, opacity: 0.08 },
  { size: 10, x: "45%", delay: 3, duration: 11, opacity: 0.15 },
  { size: 18, x: "90%", delay: 5, duration: 13, opacity: 0.1 },
];

export function FloatingLeaves() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute -top-6 text-white"
          style={{ left: leaf.x }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360],
            opacity: [0, leaf.opacity, leaf.opacity, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.9C11.5 5 14 4 17 4C17 7 16 9.5 14.1 11.2A7 7 0 0 1 11 20Z" />
            <path d="M11 20A7 7 0 0 0 12.2 6.9C14 5 16.5 4 19.5 4C19.5 7 18.5 9.5 16.6 11.2A7 7 0 0 0 11 20Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
