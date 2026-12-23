"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BODA_CONFIG } from "@/config/boda";

interface TimeLeft {
  dias: string;
  horas: string;
  minutos: string;
  segundos: string;
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function calculateTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { dias: "00", horas: "00", minutos: "00", segundos: "00" };
  }

  return {
    dias: pad(Math.floor(diff / (1000 * 60 * 60 * 24))),
    horas: pad(Math.floor((diff / (1000 * 60 * 60)) % 24)),
    minutos: pad(Math.floor((diff / (1000 * 60)) % 60)),
    segundos: pad(Math.floor((diff / 1000) % 60)),
  };
}

export default function Countdown() {
  const targetMs = new Date(BODA_CONFIG.fecha.iso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    dias: "00",
    horas: "00",
    minutos: "00",
    segundos: "00",
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetMs));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetMs));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetMs]);

  const units = [
    { label: "Días", value: timeLeft.dias },
    { label: "Horas", value: timeLeft.horas },
    { label: "Minutos", value: timeLeft.minutos },
    { label: "Segundos", value: timeLeft.segundos },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-2xl border border-[#C8A24A]/65 bg-gradient-to-br from-[#5A0F1B] via-[#4A0B15] to-[#3A0810] px-4 py-9 text-center shadow-[0_14px_36px_rgba(58,8,16,0.25)] sm:px-8 sm:py-11"
    >
      {/* Patrón de encaje fino en el fondo vino */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="wineLacePattern"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="32"
              cy="32"
              r="22"
              fill="none"
              stroke="#E5C97B"
              strokeWidth="0.9"
              strokeDasharray="2 3"
            />
            <path
              d="M32 6 C38 18, 46 26, 58 32 C46 38, 38 46, 32 58 C26 46, 18 38, 6 32 C18 26, 26 18, 32 6 Z"
              fill="none"
              stroke="#E5C97B"
              strokeWidth="0.85"
            />
            <circle cx="32" cy="32" r="5" fill="none" stroke="#E5C97B" strokeWidth="0.85" />
            <circle cx="0" cy="0" r="10" fill="none" stroke="#C8A24A" strokeWidth="0.7" />
            <circle cx="64" cy="0" r="10" fill="none" stroke="#C8A24A" strokeWidth="0.7" />
            <circle cx="0" cy="64" r="10" fill="none" stroke="#C8A24A" strokeWidth="0.7" />
            <circle cx="64" cy="64" r="10" fill="none" stroke="#C8A24A" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wineLacePattern)" />
      </svg>

      {/* Borde interior dorado fino */}
      <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C8A24A]/40" />

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#E5C97B] uppercase">
          {BODA_CONFIG.fecha.mostrarFecha}
        </p>
        <h2 className="mt-1 text-3xl font-medium tracking-[0.06em] text-[#FDFBF7] italic sm:text-4xl">
          Falta muy poco
        </h2>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-xl border border-[#C8A24A]/70 bg-[#FDFBF7]/95 px-1 py-3 shadow-sm sm:px-3 sm:py-4"
            >
              <span className="block text-2xl font-semibold text-[#5A0F1B] sm:text-4xl">
                {unit.value}
              </span>
              <span className="mt-1 block text-[10px] font-medium tracking-[0.16em] text-[#3A0810]/80 uppercase sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
