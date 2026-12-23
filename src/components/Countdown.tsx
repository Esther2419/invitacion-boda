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
      className="py-10 text-center"
    >
      <p className="text-xs font-semibold tracking-[0.28em] text-[#C8A24A] uppercase">
        {BODA_CONFIG.fecha.mostrarFecha}
      </p>
      <h2 className="font-script mt-1 text-4xl text-[#5A0F1B] sm:text-5xl">
        Falta muy poco
      </h2>

      <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl border border-[#C8A24A]/50 bg-white/75 px-1 py-3 shadow-sm backdrop-blur-xs sm:px-3 sm:py-4"
          >
            <span className="block text-2xl font-semibold text-[#5A0F1B] sm:text-4xl">
              {unit.value}
            </span>
            <span className="mt-1 block text-[10px] font-medium tracking-[0.16em] text-[#3A0810]/75 uppercase sm:text-xs">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
