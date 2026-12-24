"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface Mariposa3DProps {
  className?: string;
  size?: number;
  rotate?: number;
  delay?: number;
  withSpecks?: boolean;
}

export function Mariposa3D({
  className = "",
  size = 54,
  rotate = -14,
  delay = 0,
  withSpecks = true,
}: Mariposa3DProps) {
  const uid = useId().replace(/:/g, "");
  const gradL = `wingGoldL-${uid}`;
  const gradR = `wingGoldR-${uid}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: 8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          y: [0, -4, 0],
          rotate: [rotate, rotate + 3, rotate],
        }}
        transition={{
          duration: 3.6 + (delay % 1.2),
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[3px_6px_6px_rgba(68,42,18,0.28)]"
        >
          <defs>
            <linearGradient id={gradL} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5E6CC" />
              <stop offset="55%" stopColor="#D8BC8E" />
              <stop offset="100%" stopColor="#A6824C" />
            </linearGradient>
            <linearGradient id={gradR} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EBD6B3" />
              <stop offset="55%" stopColor="#C8A26A" />
              <stop offset="100%" stopColor="#8F6B38" />
            </linearGradient>
          </defs>

          {/* Destellos / hojuelas doradas alrededor como en la referencia */}
          {withSpecks && (
            <>
              <circle cx="14" cy="18" r="1.4" fill="#C8A24A" opacity="0.85" />
              <polygon points="64,14 67,16 65,19 62,17" fill="#B8924C" opacity="0.8" />
              <circle cx="68" cy="54" r="1.2" fill="#A6824C" opacity="0.75" />
              <polygon points="18,62 21,64 19,67 16,65" fill="#C8A24A" opacity="0.8" />
            </>
          )}

          {/* Ala superior izquierda */}
          <path
            d="M40 38 C32 18, 12 10, 10 24 C8 34, 24 42, 39 41 Z"
            fill={`url(#${gradL})`}
            stroke="#9A7642"
            strokeWidth="0.7"
          />
          {/* Ala superior derecha */}
          <path
            d="M40 38 C48 18, 68 10, 70 24 C72 34, 56 42, 41 41 Z"
            fill={`url(#${gradR})`}
            stroke="#8A6634"
            strokeWidth="0.7"
          />
          {/* Ala inferior izquierda */}
          <path
            d="M39 42 C26 42, 14 52, 20 62 C26 70, 36 58, 39 45 Z"
            fill={`url(#${gradL})`}
            stroke="#9A7642"
            strokeWidth="0.7"
          />
          {/* Ala inferior derecha */}
          <path
            d="M41 42 C54 42, 66 52, 60 62 C54 70, 44 58, 41 45 Z"
            fill={`url(#${gradR})`}
            stroke="#8A6634"
            strokeWidth="0.7"
          />

          {/* Cuerpo y antenas */}
          <ellipse cx="40" cy="43" rx="1.8" ry="8" fill="#7D5A2B" />
          <path
            d="M39.5 35 C37 29, 34 27, 32 27"
            stroke="#7D5A2B"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path
            d="M40.5 35 C43 29, 46 27, 48 27"
            stroke="#7D5A2B"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export function RacimoMariposas({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none relative h-28 w-28 ${className}`} aria-hidden="true">
      <Mariposa3D size={46} rotate={18} delay={0.05} className="absolute top-0 right-1" />
      <Mariposa3D size={56} rotate={-16} delay={0.2} className="absolute top-8 left-1" />
      <Mariposa3D size={34} rotate={-8} delay={0.35} withSpecks={false} className="absolute bottom-0 left-7" />
    </div>
  );
}
