"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { BODA_CONFIG } from "@/config/boda";
import PortadaSobre from "@/components/PortadaSobre";
import Countdown from "@/components/Countdown";
import DetallesBoda from "@/components/DetallesBoda";
import AudioPlayer from "@/components/AudioPlayer";

export default function HomePage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenEnvelope = async () => {
    if (!BODA_CONFIG.musica.habilitada || !audioRef.current) return;
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      // Si aún no existe el mp3 en public/audio/cancion.mp3, ignorar silenciosamente
    }
  };

  const handleToggleMusic = async () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // Sin archivo de audio disponible
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={BODA_CONFIG.musica.src} loop preload="none" />

      <PortadaSobre onOpen={handleOpenEnvelope} />
      <AudioPlayer isPlaying={isPlaying} onToggle={handleToggleMusic} />

      <main className="paper-texture min-h-dvh px-3 py-6 sm:px-6 sm:py-10">
        {/* Tarjeta interior crema con marco fino dorado y esquinas florales */}
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#C8A24A]/65 bg-[#F6EFE6] px-4 py-12 shadow-[0_20px_60px_rgba(58,8,16,0.14)] sm:px-10 sm:py-16">
          {/* Marco rectangular fino dorado con margen interior */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C8A24A]/80 sm:inset-5" />
          <div className="pointer-events-none absolute inset-4 rounded-lg border border-[#C8A24A]/35 sm:inset-6" />

          {/* Arreglo floral esquina superior derecha */}
          <div className="pointer-events-none absolute -top-3 -right-3 z-0 w-36 opacity-85 sm:w-52">
            <Image
              src="/images/flores-boda.jpg"
              alt="Arreglo floral borgoña y crema"
              width={240}
              height={240}
              priority
              className="h-auto w-full scale-x-[-1] object-contain mix-blend-multiply"
            />
          </div>

          {/* Arreglo floral esquina inferior izquierda */}
          <div className="pointer-events-none absolute -bottom-3 -left-3 z-0 w-36 opacity-85 sm:w-52">
            <Image
              src="/images/flores-boda.jpg"
              alt="Arreglo floral borgoña y crema"
              width={240}
              height={240}
              className="h-auto w-full scale-y-[-1] object-contain mix-blend-multiply"
            />
          </div>

          {/* Contenido principal */}
          <div className="relative z-10 space-y-10">
            {/* Encabezado elegante */}
            <motion.header
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="pt-4 text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A24A]/60 bg-white/70 px-4 py-1 text-xs font-semibold tracking-[0.25em] text-[#5A0F1B] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C8A24A]" />
                <span>¡Nos Casamos!</span>
              </div>

              <p className="mt-5 text-lg italic text-[#3A0810]/85 sm:text-xl">
                &ldquo;{BODA_CONFIG.novios.fraseBienvenida}&rdquo;
              </p>

              {/* Dos corazones dorados */}
              <div className="my-4 flex items-center justify-center gap-1 text-[#C8A24A]">
                <Heart className="h-5 w-5 fill-[#E5C97B]/50 stroke-[#C8A24A]" />
                <Heart className="-ml-2 h-5 w-5 fill-[#E5C97B]/50 stroke-[#C8A24A]" />
              </div>

              <h1 className="font-script text-6xl leading-tight text-[#5A0F1B] sm:text-8xl">
                {BODA_CONFIG.novios.novia}
                <span className="mx-3 text-4xl text-[#C8A24A] sm:text-6xl">
                  &amp;
                </span>
                {BODA_CONFIG.novios.novio}
              </h1>

              <div className="mx-auto my-5 h-px w-40 bg-gradient-to-r from-transparent via-[#C8A24A] to-transparent" />

              <p className="text-base font-medium tracking-[0.2em] text-[#3A0810] uppercase sm:text-lg">
                {BODA_CONFIG.fecha.mostrarFecha}
              </p>
              <p className="mt-1 text-sm text-[#5A0F1B]/85 sm:text-base">
                {BODA_CONFIG.fecha.ubicacionCorta}
              </p>
            </motion.header>

            {/* Contador Regresivo */}
            <Countdown />

            {/* Detalles del Evento (Ceremonia, Hacienda Emma, Vestimenta, QR) */}
            <DetallesBoda />

            {/* Pie de tarjeta */}
            <footer className="border-t border-[#C8A24A]/40 pt-8 text-center">
              <p className="font-script text-4xl text-[#5A0F1B] sm:text-5xl">
                {BODA_CONFIG.novios.nombresCompletos}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.24em] text-[#C8A24A] uppercase">
                {BODA_CONFIG.novios.hashtag}
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm italic text-[#3A0810]/80 sm:text-base">
                {BODA_CONFIG.novios.notaCierre}
              </p>
            </footer>
          </div>
        </div>
      </main>
    </>
  );
}
