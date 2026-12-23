"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BODA_CONFIG } from "@/config/boda";

interface PortadaSobreProps {
  onOpen: () => void;
}

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 5.6) % 84)}%`,
  delay: 0.35 + (i % 6) * 0.1,
  duration: 2.0 + (i % 4) * 0.3,
  drift: (i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 12),
  rotate: (i % 2 === 0 ? 1 : -1) * (130 + i * 22),
  color: ["#7A1424", "#C8A24A", "#E5C97B", "#D8A3A8"][i % 4],
}));

export default function PortadaSobre({ onOpen }: PortadaSobreProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (!isOpening) return;
    const timer = setTimeout(() => {
      setIsDismissed(true);
    }, 1850);
    return () => clearTimeout(timer);
  }, [isOpening]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  if (isDismissed) return null;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Abrir invitación de boda"
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: 0.5, delay: isOpening ? 1.35 : 0, ease: "easeOut" }}
      style={{ perspective: 2000 }}
      className={`fixed inset-0 z-50 h-dvh w-full cursor-pointer overflow-hidden select-none ${
        isOpening ? "pointer-events-none" : ""
      }`}
    >
      {/* Tarjeta crema interior que se revela al abrir */}
      <div className="paper-texture absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div className="pointer-events-none absolute inset-4 border border-[#C8A24A]/75 sm:inset-6" />
        <div className="pointer-events-none absolute inset-6 border border-[#C8A24A]/35 sm:inset-8" />

        <motion.div
          initial={{ scale: 0.94, opacity: 0.9 }}
          animate={
            isOpening
              ? { scale: 1.06, opacity: 0 }
              : { scale: 0.96, opacity: 0.95 }
          }
          transition={{
            duration: isOpening ? 0.95 : 0.5,
            delay: isOpening ? 0.55 : 0,
            ease: "easeOut",
          }}
          className="relative z-10 flex flex-col items-center"
        >
          <p className="text-xs font-semibold tracking-[0.32em] text-[#5A0F1B] uppercase sm:text-sm">
            Nuestra Boda
          </p>
          <h2 className="font-script mt-2 text-6xl text-[#C8A24A] drop-shadow-[0_2px_10px_rgba(200,162,74,0.3)] sm:text-8xl">
            {BODA_CONFIG.novios.iniciales}
          </h2>
          <div className="my-3 h-px w-28 bg-gradient-to-r from-transparent via-[#C8A24A] to-transparent" />
          <p className="text-sm font-medium tracking-[0.22em] text-[#3A0810]/85 uppercase sm:text-base">
            {BODA_CONFIG.novios.nombresCompletos}
          </p>
          <p className="mt-1 text-xs tracking-[0.24em] text-[#A65E4E] uppercase">
            {BODA_CONFIG.fecha.mostrarFecha}
          </p>
        </motion.div>
      </div>

      {/* Pétalos y destellos dorados al abrir */}
      {isOpening && (
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {PETALS.map((p) => (
            <motion.span
              key={p.id}
              initial={{ y: -20, x: 0, opacity: 0, rotate: 0, scale: 0.75 }}
              animate={{
                y: "105dvh",
                x: p.drift,
                opacity: [0, 0.9, 0.8, 0],
                rotate: p.rotate,
                scale: 1,
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeInOut",
              }}
              style={{ left: p.left, backgroundColor: p.color }}
              className="absolute top-0 h-3.5 w-2.5 rounded-[70%_10%_70%_10%]"
            />
          ))}
        </div>
      )}

      {/* Solapa Izquierda */}
      <motion.div
        initial={{ rotateY: 0, x: "0%", opacity: 1 }}
        animate={
          isOpening
            ? { rotateY: -98, x: "-18%", opacity: 0 }
            : { rotateY: 0, x: "0%", opacity: 1 }
        }
        transition={{
          duration: 1.25,
          delay: isOpening ? 0.25 : 0,
          ease: [0.65, 0, 0.3, 1],
          opacity: { duration: 0.45, delay: isOpening ? 1.0 : 0 },
        }}
        style={{ transformOrigin: "left center" }}
        className="absolute top-0 left-0 z-20 h-full w-1/2"
      >
        <svg
          className="h-full w-full drop-shadow-[10px_0_24px_rgba(15,2,5,0.65)]"
          viewBox="0 0 240 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="velvetLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D1322" />
              <stop offset="55%" stopColor="#5A0F1B" />
              <stop offset="100%" stopColor="#3A0810" />
            </linearGradient>
            <pattern
              id="laserLaceLeft"
              width="60"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M5 10 C30 5, 45 25, 25 40 C5 55, 35 75, 55 65"
                fill="none"
                stroke="#5A0F1B"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="28" cy="20" r="6" fill="none" stroke="#5A0F1B" strokeWidth="3.2" />
              <circle cx="42" cy="54" r="7" fill="none" stroke="#3A0810" strokeWidth="3.2" />
              <path d="M12 68 Q28 52 46 68" fill="none" stroke="#3A0810" strokeWidth="2.8" />
            </pattern>
          </defs>
          <path
            d="M0 0 L155 0 C215 90, 225 190, 178 300 C225 410, 215 510, 155 600 L0 600 Z"
            fill="url(#velvetLeft)"
          />
          <path
            d="M130 0 C192 90, 202 190, 155 300 C202 410, 192 510, 130 600 L218 600 C240 500, 240 100, 218 0 Z"
            fill="url(#laserLaceLeft)"
            opacity="0.96"
          />
          <path
            d="M153 0 C214 90, 224 190, 176 300 C224 410, 214 510, 153 600"
            fill="none"
            stroke="#E5C97B"
            strokeWidth="1.6"
            opacity="0.8"
          />
        </svg>
      </motion.div>

      {/* Solapa Derecha */}
      <motion.div
        initial={{ rotateY: 0, x: "0%", opacity: 1 }}
        animate={
          isOpening
            ? { rotateY: 98, x: "18%", opacity: 0 }
            : { rotateY: 0, x: "0%", opacity: 1 }
        }
        transition={{
          duration: 1.25,
          delay: isOpening ? 0.25 : 0,
          ease: [0.65, 0, 0.3, 1],
          opacity: { duration: 0.45, delay: isOpening ? 1.0 : 0 },
        }}
        style={{ transformOrigin: "right center" }}
        className="absolute top-0 right-0 z-20 h-full w-1/2"
      >
        <svg
          className="h-full w-full drop-shadow-[-10px_0_24px_rgba(15,2,5,0.65)]"
          viewBox="0 0 240 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="velvetRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6D1322" />
              <stop offset="55%" stopColor="#5A0F1B" />
              <stop offset="100%" stopColor="#3A0810" />
            </linearGradient>
            <pattern
              id="laserLaceRight"
              width="60"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M55 10 C30 5, 15 25, 35 40 C55 55, 25 75, 5 65"
                fill="none"
                stroke="#5A0F1B"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="32" cy="20" r="6" fill="none" stroke="#5A0F1B" strokeWidth="3.2" />
              <circle cx="18" cy="54" r="7" fill="none" stroke="#3A0810" strokeWidth="3.2" />
              <path d="M48 68 Q32 52 14 68" fill="none" stroke="#3A0810" strokeWidth="2.8" />
            </pattern>
          </defs>
          <path
            d="M240 0 L85 0 C25 90, 15 190, 62 300 C15 410, 25 510, 85 600 L240 600 Z"
            fill="url(#velvetRight)"
          />
          <path
            d="M110 0 C48 90, 38 190, 85 300 C38 410, 48 510, 110 600 L22 600 C0 500, 0 100, 22 0 Z"
            fill="url(#laserLaceRight)"
            opacity="0.96"
          />
          <path
            d="M87 0 C26 90, 16 190, 64 300 C16 410, 26 510, 87 600"
            fill="none"
            stroke="#E5C97B"
            strokeWidth="1.6"
            opacity="0.8"
          />
        </svg>
      </motion.div>

      {/* Cintas izquierda y derecha que se desatan hacia los lados */}
      <motion.div
        initial={{ x: "0%", opacity: 1 }}
        animate={isOpening ? { x: "-105%", opacity: 0 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.42, delay: isOpening ? 0.08 : 0, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-0 z-30 h-11 w-1/2 -translate-y-1/2 border-y border-[#E5C97B]/85 bg-gradient-to-b from-[#3A0810] via-[#751626] to-[#3A0810] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-14"
      />
      <motion.div
        initial={{ x: "0%", opacity: 1 }}
        animate={isOpening ? { x: "105%", opacity: 0 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.42, delay: isOpening ? 0.08 : 0, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 right-0 z-30 h-11 w-1/2 -translate-y-1/2 border-y border-[#E5C97B]/85 bg-gradient-to-b from-[#3A0810] via-[#751626] to-[#3A0810] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-14"
      />

      {/* Contenedor centrado fijo para el lazo (evita conflicto de translate con Framer Motion) */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-40 w-52 -translate-x-1/2 -translate-y-[44%] sm:w-64">
        <motion.div
          animate={
            isOpening
              ? { scale: 0.72, y: -18, opacity: 0 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: 0.36, ease: "easeInOut" }}
        >
          <motion.div
            animate={isOpening ? { scale: 1 } : { scale: [1, 1.045, 1] }}
            transition={
              isOpening
                ? { duration: 0.2 }
                : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <svg
              viewBox="0 0 240 175"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.6)]"
            >
              <defs>
                <linearGradient id="satinBurgundy" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8C1A2D" />
                  <stop offset="50%" stopColor="#5A0F1B" />
                  <stop offset="100%" stopColor="#3A0810" />
                </linearGradient>
                <linearGradient id="goldHeart" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF4C4" />
                  <stop offset="50%" stopColor="#E5C97B" />
                  <stop offset="100%" stopColor="#C8A24A" />
                </linearGradient>
              </defs>

              <path
                d="M110 66 L54 148 L82 135 L94 156 L118 72 Z"
                fill="url(#satinBurgundy)"
                stroke="#C8A24A"
                strokeWidth="1.1"
              />
              <path
                d="M130 66 L186 148 L158 135 L146 156 L122 72 Z"
                fill="url(#satinBurgundy)"
                stroke="#C8A24A"
                strokeWidth="1.1"
              />
              <path
                d="M114 60 C74 16, 22 26, 28 62 C34 94, 84 86, 114 66 Z"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.4"
              />
              <path
                d="M126 60 C166 16, 218 26, 212 62 C206 94, 156 86, 126 66 Z"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.4"
              />
              <rect
                x="108"
                y="49"
                width="24"
                height="28"
                rx="8"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.5"
              />
              <circle cx="120" cy="80" r="4.5" stroke="#E5C97B" strokeWidth="2" fill="none" />
              <path
                d="M110 92 C104 84, 92 86, 92 95 C92 104, 110 116, 110 116 C110 116, 128 104, 128 95 C128 86, 116 84, 110 92 Z"
                stroke="url(#goldHeart)"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M130 92 C124 84, 112 86, 112 95 C112 104, 130 116, 130 116 C130 116, 148 104, 148 95 C148 86, 136 84, 130 92 Z"
                stroke="url(#goldHeart)"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicación inferior */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isOpening ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-40 -translate-x-1/2"
      >
        <span className="inline-block rounded-full border border-[#E5C97B]/75 bg-[#3A0810]/90 px-6 py-2.5 text-xs font-medium tracking-[0.22em] whitespace-nowrap text-[#E5C97B] uppercase shadow-xl sm:text-sm">
          Toca para abrir
        </span>
      </motion.div>
    </motion.div>
  );
}
