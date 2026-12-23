"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { BODA_CONFIG } from "@/config/boda";

interface ParejaAcuarelaProps {
  iniciar: boolean;
}

export default function ParejaAcuarela({ iniciar }: ParejaAcuarelaProps) {
  if (BODA_CONFIG.videoPareja) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={iniciar ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="mx-auto my-5 w-full max-w-sm overflow-hidden rounded-2xl border border-[#B89B6A]/60 bg-[#FDFBF7] shadow-sm sm:max-w-md"
      >
        <video
          src={BODA_CONFIG.videoPareja}
          autoPlay
          loop
          muted
          playsInline
          className="aspect-video w-full object-cover"
        />
      </motion.div>
    );
  }

  return (
    <div
      className="relative mx-auto my-4 flex h-48 w-full max-w-sm items-end justify-center overflow-hidden sm:h-56 sm:max-w-md"
      aria-label="Ilustración animada de Aurelia y Edwin encontrándose"
    >
      {/* Suelo sutil dorado bajo los novios */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={iniciar ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        className="absolute bottom-2 h-px w-56 bg-gradient-to-r from-transparent via-[#B89B6A]/70 to-transparent"
      />

      {/* Corazón dorado que aparece al encontrarse */}
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 12 }}
        animate={
          iniciar
            ? { scale: [0, 1.2, 1], opacity: 1, y: 0 }
            : { scale: 0, opacity: 0, y: 12 }
        }
        transition={{ duration: 0.7, delay: 1.85, ease: "easeOut" }}
        className="absolute top-3 left-1/2 z-20 -translate-x-1/2"
      >
        <Heart className="h-5 w-5 fill-[#E5C97B]/60 stroke-[#A65E4E]" />
      </motion.div>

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
