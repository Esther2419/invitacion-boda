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

function CoronaMonograma() {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      <svg
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Corona floral dorada alrededor de E | A */}
        <circle
          cx="70"
          cy="70"
          r="50"
          stroke="#C8A24A"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        <circle cx="70" cy="70" r="44" stroke="#B89B6A" strokeWidth="1" opacity="0.85" />
        {/* Hojas y flores doradas de la corona */}
        <path
          d="M70 12 C56 16, 42 24, 30 38 C20 52, 16 70, 22 90 C28 108, 44 122, 66 126"
          stroke="#B89B6A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M70 12 C84 16, 98 24, 110 38 C120 52, 124 70, 118 90 C112 108, 96 122, 74 126"
          stroke="#B89B6A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Detalles de pétalos y hojas */}
        {[
          [34, 34],
          [22, 56],
          [20, 78],
          [32, 102],
          [50, 118],
          [106, 34],
          [118, 56],
          [120, 78],
          [108, 102],
          [90, 118],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx % 2 === 0 ? 4.2 : 3}
            fill="#E5C97B"
            stroke="#9A7843"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="70" cy="14" r="4.5" fill="#C8A24A" />
        <circle cx="70" cy="126" r="4" fill="#C8A24A" />
      </svg>

      {/* Iniciales E | A al centro de la corona */}
      <div className="relative z-10 flex items-center gap-1.5 font-serif-elegant text-2xl font-semibold tracking-[0.06em] text-[#3A0810] sm:text-3xl">
        <span>E</span>
        <span className="h-6 w-px bg-[#C8A24A]" />
        <span>A</span>
      </div>
    </div>
  );
}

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
      {/* Tarjeta crema interior visible en el centro y a través del calado */}
      <div className="paper-texture absolute inset-0 flex flex-col items-center justify-between px-6 py-10 text-center sm:py-14">
        <div className="pointer-events-none absolute inset-4 border border-[#C8A24A]/65 sm:inset-6" />

        <motion.div
          initial={{ scale: 0.96, opacity: 0.95 }}
          animate={
            isOpening
              ? { scale: 1.05, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{
            duration: isOpening ? 0.9 : 0.5,
            delay: isOpening ? 0.55 : 0,
            ease: "easeOut",
          }}
          className="relative z-10 flex h-full w-full max-w-md flex-col items-center justify-between py-4"
        >
          {/* Parte superior: Corona dorada con E | A */}
          <div className="flex flex-col items-center pt-2">
            <CoronaMonograma />
            <p className="mt-2 text-[11px] font-semibold tracking-[0.26em] text-[#5A0F1B]/80 uppercase sm:text-xs">
              Con la bendición de Dios
            </p>
          </div>

          {/* Parte inferior visible bajo el encaje calado */}
          <div className="space-y-1.5 pb-14 sm:pb-16">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#5A0F1B] uppercase sm:text-sm">
              {BODA_CONFIG.fecha.mostrarFecha}
            </p>
            <p className="font-script text-3xl text-[#A65E4E] sm:text-4xl">
              {BODA_CONFIG.novios.nombresCompletos}
            </p>
            <p className="text-xs tracking-[0.16em] text-[#3A0810]/75 uppercase">
              {BODA_CONFIG.eventos.ceremonia.lugar}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Pétalos al abrir */}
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

      {/* Solapa Izquierda en color vino con corte láser calado real (SVG Mask) */}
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
          className="h-full w-full drop-shadow-[8px_0_18px_rgba(20,2,5,0.45)]"
          viewBox="0 0 260 640"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="winePaperL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D1322" />
              <stop offset="55%" stopColor="#5A0F1B" />
              <stop offset="100%" stopColor="#3A0810" />
            </linearGradient>
            {/* Patrón de agujeros reales (negro = calado transparente, blanco = papel vino) */}
            <pattern id="filigreeCutL" width="56" height="56" patternUnits="userSpaceOnUse">
              <rect width="56" height="56" fill="white" />
              <circle cx="28" cy="28" r="9" fill="black" />
              <circle cx="11" cy="14" r="5.5" fill="black" />
              <circle cx="45" cy="14" r="5.5" fill="black" />
              <circle cx="11" cy="42" r="5.5" fill="black" />
              <circle cx="45" cy="42" r="5.5" fill="black" />
              <path
                d="M28 4 C34 12, 34 18, 28 22 C22 18, 22 12, 28 4 Z"
                fill="black"
              />
              <path
                d="M28 52 C34 44, 34 38, 28 34 C22 38, 22 44, 28 52 Z"
                fill="black"
              />
            </pattern>
            <mask id="laserMaskL">
              {/* Base sólida vino */}
              <path
                d="M0 0 L118 0 C172 65, 224 148, 248 265 C228 365, 178 465, 128 640 L0 640 Z"
                fill="white"
              />
              {/* Zona de encaje calado en el borde curvo */}
              <path
                d="M78 0 C145 72, 198 158, 226 265 C202 365, 152 465, 96 640 L145 640 C198 468, 245 366, 256 265 C242 152, 190 66, 134 0 Z"
                fill="url(#filigreeCutL)"
              />
            </mask>
          </defs>

          <rect width="260" height="640" fill="url(#winePaperL)" mask="url(#laserMaskL)" />
          {/* Borde sutil de filigrana dorada */}
          <path
            d="M120 0 C174 66, 225 149, 248 265 C228 365, 178 465, 130 640"
            fill="none"
            stroke="#C8A24A"
            strokeWidth="1.4"
            opacity="0.65"
          />
        </svg>
      </motion.div>

      {/* Solapa Derecha en color vino con corte láser calado real (SVG Mask) */}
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
          className="h-full w-full drop-shadow-[-8px_0_18px_rgba(20,2,5,0.45)]"
          viewBox="0 0 260 640"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="winePaperR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6D1322" />
              <stop offset="55%" stopColor="#5A0F1B" />
              <stop offset="100%" stopColor="#3A0810" />
            </linearGradient>
            <pattern id="filigreeCutR" width="56" height="56" patternUnits="userSpaceOnUse">
              <rect width="56" height="56" fill="white" />
              <circle cx="28" cy="28" r="9" fill="black" />
              <circle cx="11" cy="14" r="5.5" fill="black" />
              <circle cx="45" cy="14" r="5.5" fill="black" />
              <circle cx="11" cy="42" r="5.5" fill="black" />
              <circle cx="45" cy="42" r="5.5" fill="black" />
              <path
                d="M28 4 C34 12, 34 18, 28 22 C22 18, 22 12, 28 4 Z"
                fill="black"
              />
              <path
                d="M28 52 C34 44, 34 38, 28 34 C22 38, 22 44, 28 52 Z"
                fill="black"
              />
            </pattern>
            <mask id="laserMaskR">
              <path
                d="M260 0 L142 0 C88 65, 36 148, 12 265 C32 365, 82 465, 132 640 L260 640 Z"
                fill="white"
              />
              <path
                d="M182 0 C115 72, 62 158, 34 265 C58 365, 108 465, 164 640 L115 640 C62 468, 15 366, 4 265 C18 152, 70 66, 126 0 Z"
                fill="url(#filigreeCutR)"
              />
            </mask>
          </defs>

          <rect width="260" height="640" fill="url(#winePaperR)" mask="url(#laserMaskR)" />
          <path
            d="M140 0 C86 66, 35 149, 12 265 C32 365, 82 465, 130 640"
            fill="none"
            stroke="#C8A24A"
            strokeWidth="1.4"
            opacity="0.65"
          />
        </svg>
      </motion.div>

      {/* Cintas de satén vino horizontales */}
      <motion.div
        initial={{ x: "0%", opacity: 1 }}
        animate={isOpening ? { x: "-105%", opacity: 0 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.42, delay: isOpening ? 0.08 : 0, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[43%] left-0 z-30 h-11 w-1/2 -translate-y-1/2 border-y border-[#E5C97B]/65 bg-gradient-to-b from-[#3A0810] via-[#7A1424] to-[#3A0810] shadow-[0_8px_22px_rgba(0,0,0,0.45)] sm:h-14"
      />
      <motion.div
        initial={{ x: "0%", opacity: 1 }}
        animate={isOpening ? { x: "105%", opacity: 0 } : { x: "0%", opacity: 1 }}
        transition={{ duration: 0.42, delay: isOpening ? 0.08 : 0, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[43%] right-0 z-30 h-11 w-1/2 -translate-y-1/2 border-y border-[#E5C97B]/65 bg-gradient-to-b from-[#3A0810] via-[#7A1424] to-[#3A0810] shadow-[0_8px_22px_rgba(0,0,0,0.45)] sm:h-14"
      />

      {/* Lazo de satén vino con broche central de perlas y dorado (botón principal en el centro) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleOpen();
        }}
        aria-label="Abrir invitación y reproducir música"
        className="absolute top-[43%] left-1/2 z-40 w-56 -translate-x-1/2 -translate-y-[38%] cursor-pointer bg-transparent p-0 focus:outline-none sm:w-72"
      >
        <motion.div
          animate={
            isOpening
              ? { scale: 0.72, y: -18, opacity: 0 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: 0.36, ease: "easeInOut" }}
        >
          <motion.div
            animate={isOpening ? { scale: 1 } : { scale: [1, 1.035, 1] }}
            transition={
              isOpening
                ? { duration: 0.2 }
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <svg
              viewBox="0 0 260 165"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
            >
              <defs>
                <linearGradient id="satinBow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8C1A2D" />
                  <stop offset="50%" stopColor="#5A0F1B" />
                  <stop offset="100%" stopColor="#3A0810" />
                </linearGradient>
                <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#F5ECE2" />
                  <stop offset="100%" stopColor="#CBB9A8" />
                </radialGradient>
              </defs>

              {/* Colas largas del moño */}
              <path
                d="M118 68 L42 146 L72 136 L86 154 L126 74 Z"
                fill="url(#satinBow)"
                stroke="#C8A24A"
                strokeWidth="0.9"
              />
              <path
                d="M142 68 L218 146 L188 136 L174 154 L134 74 Z"
                fill="url(#satinBow)"
                stroke="#C8A24A"
                strokeWidth="0.9"
              />

              {/* Lazos izquierdo y derecho */}
              <path
                d="M122 58 C78 16, 18 22, 24 62 C30 96, 88 86, 122 68 Z"
                fill="url(#satinBow)"
                stroke="#E5C97B"
                strokeWidth="1.1"
              />
              <path
                d="M138 58 C182 16, 242 22, 236 62 C230 96, 172 86, 138 68 Z"
                fill="url(#satinBow)"
                stroke="#E5C97B"
                strokeWidth="1.1"
              />

              {/* Broche floral de perlas y cristales dorados al centro */}
              <circle cx="130" cy="63" r="22" fill="#C8A24A" opacity="0.9" />
              {[
                [130, 46],
                [145, 55],
                [145, 71],
                [130, 80],
                [115, 71],
                [115, 55],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="7.2"
                  fill="url(#pearlGrad)"
                  stroke="#B89B6A"
                  strokeWidth="0.8"
                />
              ))}
              <circle
                cx="130"
                cy="63"
                r="7.8"
                fill="url(#pearlGrad)"
                stroke="#E5C97B"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>
        </motion.div>
      </button>

      {/* Indicación inferior */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isOpening ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute bottom-5 left-1/2 z-40 -translate-x-1/2"
      >
        <span className="inline-block rounded-full border border-[#E5C97B]/80 bg-[#3A0810]/92 px-6 py-2 text-xs font-medium tracking-[0.22em] whitespace-nowrap text-[#E5C97B] uppercase shadow-xl sm:text-sm">
          Toca para abrir
        </span>
      </motion.div>
    </motion.div>
  );
}
