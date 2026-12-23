"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BODA_CONFIG } from "@/config/boda";

interface PortadaSobreProps {
  onOpen: () => void;
}

export default function PortadaSobre({ onOpen }: PortadaSobreProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();

    setTimeout(() => {
      setIsDismissed(true);
    }, 1550);
  };

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          key="portada-sobre"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.45, delay: isOpening ? 1.1 : 0 }}
          className="fixed inset-0 z-50 h-dvh w-full overflow-hidden select-none [perspective:1800px]"
        >
          {/* Fondo crema interior que se revela al abrir las solapas */}
          <div className="paper-texture absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <div className="pointer-events-none absolute inset-4 border border-[#C8A24A]/70 sm:inset-6" />
            <div className="pointer-events-none absolute inset-6 border border-[#C8A24A]/35 sm:inset-8" />

            <motion.div
              animate={
                isOpening
                  ? { scale: 1.05, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.6, delay: isOpening ? 0.85 : 0 }}
              className="relative z-10 flex flex-col items-center"
            >
              <p className="text-sm tracking-[0.28em] text-[#5A0F1B] uppercase sm:text-base">
                Nuestra Boda
              </p>
              <h2 className="font-script mt-2 text-6xl text-[#C8A24A] drop-shadow-sm sm:text-7xl">
                {BODA_CONFIG.novios.iniciales}
              </h2>
              <div className="my-3 h-px w-24 bg-[#C8A24A]/70" />
              <p className="text-sm tracking-[0.22em] text-[#3A0810]/80 uppercase">
                {BODA_CONFIG.fecha.mostrarFecha}
              </p>
            </motion.div>
          </div>

          {/* Solapa Izquierda (corte láser borgoña #5A0F1B) */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: isOpening ? -115 : 0 }}
            transition={{
              duration: 1.25,
              delay: isOpening ? 0.25 : 0,
              ease: [0.65, 0, 0.35, 1],
            }}
            style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
            className="absolute top-0 left-0 z-20 h-full w-1/2 overflow-hidden [backface-visibility:hidden]"
          >
            <svg
              className="h-full w-full drop-shadow-[6px_0_18px_rgba(20,2,5,0.55)]"
              viewBox="0 0 240 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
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
                  <circle
                    cx="28"
                    cy="20"
                    r="6"
                    fill="none"
                    stroke="#5A0F1B"
                    strokeWidth="3.2"
                  />
                  <circle
                    cx="42"
                    cy="54"
                    r="7"
                    fill="none"
                    stroke="#3A0810"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M12 68 Q28 52 46 68"
                    fill="none"
                    stroke="#3A0810"
                    strokeWidth="2.8"
                  />
                </pattern>
              </defs>
              <path
                d="M0 0 L155 0 C215 90, 225 190, 178 300 C225 410, 215 510, 155 600 L0 600 Z"
                fill="#5A0F1B"
              />
              <path
                d="M130 0 C192 90, 202 190, 155 300 C202 410, 192 510, 130 600 L218 600 C240 500, 240 100, 218 0 Z"
                fill="url(#laserLaceLeft)"
                opacity="0.96"
              />
              <path
                d="M153 0 C214 90, 224 190, 176 300 C224 410, 214 510, 153 600"
                fill="none"
                stroke="#C8A24A"
                strokeWidth="1.5"
                opacity="0.7"
              />
            </svg>
          </motion.div>

          {/* Solapa Derecha (corte láser borgoña #5A0F1B) */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: isOpening ? 115 : 0 }}
            transition={{
              duration: 1.25,
              delay: isOpening ? 0.25 : 0,
              ease: [0.65, 0, 0.35, 1],
            }}
            style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
            className="absolute top-0 right-0 z-20 h-full w-1/2 overflow-hidden [backface-visibility:hidden]"
          >
            <svg
              className="h-full w-full drop-shadow-[-6px_0_18px_rgba(20,2,5,0.55)]"
              viewBox="0 0 240 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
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
                  <circle
                    cx="32"
                    cy="20"
                    r="6"
                    fill="none"
                    stroke="#5A0F1B"
                    strokeWidth="3.2"
                  />
                  <circle
                    cx="18"
                    cy="54"
                    r="7"
                    fill="none"
                    stroke="#3A0810"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M48 68 Q32 52 14 68"
                    fill="none"
                    stroke="#3A0810"
                    strokeWidth="2.8"
                  />
                </pattern>
              </defs>
              <path
                d="M240 0 L85 0 C25 90, 15 190, 62 300 C15 410, 25 510, 85 600 L240 600 Z"
                fill="#5A0F1B"
              />
              <path
                d="M110 0 C48 90, 38 190, 85 300 C38 410, 48 510, 110 600 L22 600 C0 500, 0 100, 22 0 Z"
                fill="url(#laserLaceRight)"
                opacity="0.96"
              />
              <path
                d="M87 0 C26 90, 16 190, 64 300 C16 410, 26 510, 87 600"
                fill="none"
                stroke="#C8A24A"
                strokeWidth="1.5"
                opacity="0.7"
              />
            </svg>
          </motion.div>

          {/* Cinta horizontal de satén borgoña con filo dorado */}
          <motion.div
            initial={{ opacity: 1, scaleX: 1 }}
            animate={
              isOpening
                ? { opacity: 0, scaleX: 1.06 }
                : { opacity: 1, scaleX: 1 }
            }
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="pointer-events-none absolute top-1/2 right-0 left-0 z-30 h-11 -translate-y-1/2 border-y border-[#E5C97B]/80 bg-gradient-to-b from-[#3A0810] via-[#6E1422] to-[#3A0810] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-14"
          />

          {/* Lazo / Moño central de satén borgoña con corazones dorados (Disparador) */}
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Abrir invitación de boda"
            initial={{ scale: 1, opacity: 1 }}
            animate={
              isOpening
                ? { scale: 0.8, y: -14, opacity: 0 }
                : { scale: [1, 1.04, 1], opacity: 1 }
            }
            transition={
              isOpening
                ? { duration: 0.35, ease: "easeIn" }
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
            }
            className="group absolute top-1/2 left-1/2 z-40 w-48 -translate-x-1/2 -translate-y-[44%] cursor-pointer focus:outline-none sm:w-60"
          >
            <svg
              viewBox="0 0 240 175"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)]"
            >
              <defs>
                <linearGradient id="satinBurgundy" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#821829" />
                  <stop offset="50%" stopColor="#5A0F1B" />
                  <stop offset="100%" stopColor="#3A0810" />
                </linearGradient>
                <linearGradient id="goldHeart" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="50%" stopColor="#E5C97B" />
                  <stop offset="100%" stopColor="#C8A24A" />
                </linearGradient>
              </defs>

              {/* Colas del moño */}
              <path
                d="M110 66 L54 148 L82 135 L94 156 L118 72 Z"
                fill="url(#satinBurgundy)"
                stroke="#C8A24A"
                strokeWidth="1"
              />
              <path
                d="M130 66 L186 148 L158 135 L146 156 L122 72 Z"
                fill="url(#satinBurgundy)"
                stroke="#C8A24A"
                strokeWidth="1"
              />
              {/* Lazos izquierdo y derecho */}
              <path
                d="M114 60 C74 16, 22 26, 28 62 C34 94, 84 86, 114 66 Z"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.3"
              />
              <path
                d="M126 60 C166 16, 218 26, 212 62 C206 94, 156 86, 126 66 Z"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.3"
              />
              {/* Nudo central */}
              <rect
                x="108"
                y="49"
                width="24"
                height="28"
                rx="8"
                fill="url(#satinBurgundy)"
                stroke="#E5C97B"
                strokeWidth="1.4"
              />
              {/* Dos corazones dorados brillantes entrelazados */}
              <circle
                cx="120"
                cy="80"
                r="4.5"
                stroke="#E5C97B"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M110 92 C104 84, 92 86, 92 95 C92 104, 110 116, 110 116 C110 116, 128 104, 128 95 C128 86, 116 84, 110 92 Z"
                stroke="url(#goldHeart)"
                strokeWidth="3.4"
                fill="none"
              />
              <path
                d="M130 92 C124 84, 112 86, 112 95 C112 104, 130 116, 130 116 C130 116, 148 104, 148 95 C148 86, 136 84, 130 92 Z"
                stroke="url(#goldHeart)"
                strokeWidth="3.4"
                fill="none"
              />
            </svg>
          </motion.button>

          {/* Indicación inferior */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={isOpening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-40 -translate-x-1/2"
          >
            <span className="inline-block rounded-full border border-[#E5C97B]/65 bg-[#3A0810]/85 px-5 py-2 text-xs tracking-[0.2em] whitespace-nowrap text-[#E5C97B] uppercase shadow-lg sm:text-sm">
              Toca el lazo para abrir
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
