"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ParejaAcuarelaProps {
  iniciar: boolean;
}

export default function ParejaAcuarela({ iniciar }: ParejaAcuarelaProps) {
  return (
    <div
      className="relative mx-auto my-4 flex h-48 w-full max-w-sm items-end justify-center overflow-hidden sm:h-56 sm:max-w-md"
      aria-label="Ilustración animada de Edwin y Aurelia encontrándose"
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={iniciar ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        className="absolute bottom-2 h-px w-56 bg-gradient-to-r from-transparent via-[#B89B6A]/70 to-transparent"
      />

      {/* Novia caminando desde la izquierda hacia el centro */}
      <motion.div
        initial={{ x: -85, opacity: 0 }}
        animate={
          iniciar
            ? { x: 10, opacity: 1, y: [0, -3, 0, -2, 0] }
            : { x: -85, opacity: 0 }
        }
        transition={{
          x: { duration: 1.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.6, delay: 0.45 },
          y: { duration: 1.5, delay: 0.45, ease: "easeInOut" },
        }}
        className="relative z-10 h-44 w-28 sm:h-52 sm:w-32"
      >
        <Image
          src="/images/novia-acuarela.jpg"
          alt="Aurelia en acuarela"
          fill
          sizes="(max-width: 640px) 112px, 128px"
          className="object-contain object-bottom mix-blend-multiply"
        />
      </motion.div>

      {/* Novio caminando desde la derecha hacia el centro */}
      <motion.div
        initial={{ x: 85, opacity: 0 }}
        animate={
          iniciar
            ? { x: -10, opacity: 1, y: [0, -2, 0, -3, 0] }
            : { x: 85, opacity: 0 }
        }
        transition={{
          x: { duration: 1.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.6, delay: 0.45 },
          y: { duration: 1.5, delay: 0.45, ease: "easeInOut" },
        }}
        className="relative z-10 h-44 w-28 sm:h-52 sm:w-32"
      >
        <Image
          src="/images/novio-acuarela.jpg"
          alt="Edwin en acuarela"
          fill
          sizes="(max-width: 640px) 112px, 128px"
          className="object-contain object-bottom mix-blend-multiply"
        />
      </motion.div>
    </div>
  );
}
