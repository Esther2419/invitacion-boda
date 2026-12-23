"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BODA_CONFIG } from "@/config/boda";
import PortadaSobre from "@/components/PortadaSobre";
import Countdown from "@/components/Countdown";
import DetallesBoda from "@/components/DetallesBoda";
import AudioPlayer from "@/components/AudioPlayer";
import ParejaAcuarela from "@/components/ParejaAcuarela";

function MariposaDorada({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Trazo punteado decorativo */}
      <path
        d="M6 48 C18 28, 36 22, 48 34 C56 42, 68 38, 78 24"
        stroke="#B89B6A"
        strokeWidth="1"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
      {/* Mariposa dorada */}
      <g transform="translate(50,12) rotate(12)">
        <path
          d="M12 12 C4 2, 0 8, 4 14 C7 18, 11 15, 12 12 Z"
          stroke="#B89B6A"
          strokeWidth="1.2"
          fill="#E5C97B"
          fillOpacity="0.3"
        />
        <path
          d="M12 12 C20 2, 24 8, 20 14 C17 18, 13 15, 12 12 Z"
          stroke="#B89B6A"
          strokeWidth="1.2"
          fill="#E5C97B"
          fillOpacity="0.3"
        />
        <path
          d="M12 13 C6 15, 5 22, 9 23 C11 23, 12 18, 12 13 Z"
          stroke="#B89B6A"
          strokeWidth="1.1"
          fill="#E5C97B"
          fillOpacity="0.25"
        />
        <path
          d="M12 13 C18 15, 19 22, 15 23 C13 23, 12 18, 12 13 Z"
          stroke="#B89B6A"
          strokeWidth="1.1"
          fill="#E5C97B"
          fillOpacity="0.25"
        />
        <line x1="12" y1="8" x2="12" y2="23" stroke="#9A7843" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenEnvelope = async () => {
    setIsOpened(true);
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
        {/* Tarjeta inspirada fielmente en la invitación física */}
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#B89B6A]/45 bg-[#FDFBF7] px-4 py-10 shadow-[0_20px_60px_rgba(47,42,38,0.1)] sm:px-10 sm:py-14">
          {/* Marco geométrico dorado diagonal */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 800 1200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="170" y1="68" x2="720" y2="14" stroke="#B89B6A" strokeWidth="1.4" opacity="0.8" />
            <line x1="560" y1="10" x2="785" y2="210" stroke="#B89B6A" strokeWidth="1.4" opacity="0.8" />
            <line x1="775" y1="145" x2="695" y2="1150" stroke="#B89B6A" strokeWidth="1.4" opacity="0.8" />
            <line x1="720" y1="1120" x2="155" y2="1185" stroke="#B89B6A" strokeWidth="1.4" opacity="0.8" />
            <line x1="185" y1="1180" x2="65" y2="920" stroke="#B89B6A" strokeWidth="1.4" opacity="0.7" />
            <line x1="85" y1="980" x2="95" y2="260" stroke="#B89B6A" strokeWidth="1.2" opacity="0.55" />
            <line x1="740" y1="170" x2="670" y2="1145" stroke="#B89B6A" strokeWidth="0.9" opacity="0.45" />
          </svg>

          {/* Arreglo floral acuarela izquierdo de la invitación física */}
          <div className="pointer-events-none absolute top-16 -left-8 z-0 w-40 opacity-85 sm:top-10 sm:-left-6 sm:w-64 md:w-72">
            <Image
              src="/images/flores-izquierda.jpg"
              alt="Arreglo floral de boda"
              width={320}
              height={680}
              priority
              className="h-auto w-full object-contain mix-blend-multiply"
            />
          </div>

          {/* Mariposas doradas decorativas */}
          <MariposaDorada className="pointer-events-none absolute top-5 left-28 z-0 hidden w-24 opacity-85 sm:block" />
          <MariposaDorada className="pointer-events-none absolute right-6 bottom-5 z-0 w-24 opacity-80 sm:w-28" />

          {/* Contenido principal */}
          <div className="relative z-10 space-y-10">
            {/* Primera sección con video de los novios en forma de corazón */}
            <motion.header
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-xl rounded-2xl bg-[#FDFBF7]/80 px-4 pt-6 pb-4 text-center backdrop-blur-[2px] sm:bg-transparent sm:pl-24 sm:backdrop-blur-none md:pl-28"
            >
              <div className="relative z-10">
                <p className="text-lg font-medium text-[#A65E4E] sm:text-2xl">
                  {BODA_CONFIG.fecha.mostrarFecha}
                </p>

                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#2F2A26] sm:text-xl">
                  {BODA_CONFIG.novios.fraseBienvenida}
                </p>

                {/* Video en forma de corazón con borde dorado */}
                {BODA_CONFIG.videoPareja && (
                  <div className="relative mx-auto my-5 h-52 w-56 sm:h-60 sm:w-64">
                    <svg className="absolute h-0 w-0" aria-hidden="true">
                      <defs>
                        <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
                          <path d="M 0.5,0.92 C 0.25,0.75 0.04,0.56 0.04,0.34 C 0.04,0.17 0.17,0.06 0.31,0.06 C 0.40,0.06 0.47,0.12 0.50,0.20 C 0.53,0.12 0.60,0.06 0.69,0.06 C 0.83,0.06 0.96,0.17 0.96,0.34 C 0.96,0.56 0.75,0.75 0.50,0.92 Z" />
                        </clipPath>
                      </defs>
                    </svg>
                    <video
                      src={BODA_CONFIG.videoPareja}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ clipPath: "url(#heartClip)" }}
                      className="h-full w-full object-cover"
                    />
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_14px_rgba(166,94,78,0.22)]"
                    >
                      <path
                        d="M 50,92 C 25,75 4,56 4,34 C 4,17 17,6 31,6 C 40,6 47,12 50,20 C 53,12 60,6 69,6 C 83,6 96,17 96,34 C 96,56 75,75 50,92 Z"
                        fill="none"
                        stroke="#C8A24A"
                        strokeWidth="2.2"
                      />
                    </svg>
                  </div>
                )}

              {/* Anillos entrelazados dorados */}
              <div className="my-5 flex justify-center" aria-hidden="true">
                <svg
                  width="76"
                  height="38"
                  viewBox="0 0 76 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="27"
                    cy="19"
                    r="14.5"
                    stroke="#C8A24A"
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="49"
                    cy="19"
                    r="14.5"
                    stroke="#C8A24A"
                    strokeWidth="2.4"
                  />
                </svg>
              </div>

              {/* Nombres en serif cursiva mayúscula terracota */}
              <div className="relative inline-block">
                <MariposaDorada className="pointer-events-none absolute top-1/2 -left-16 hidden w-20 -translate-y-1/2 opacity-80 sm:block" />
                <h1 className="flex flex-col items-center font-serif-elegant text-4xl font-medium tracking-[0.14em] text-[#A65E4E] italic sm:text-6xl">
                  <span>{BODA_CONFIG.novios.novia}</span>
                  <span className="my-1 text-xl font-normal not-italic text-[#A65E4E] sm:text-2xl">
                    Y
                  </span>
                  <span>{BODA_CONFIG.novios.novio}</span>
                </h1>
              </div>

              {/* Línea divisoria dorada */}
              <div className="mx-auto my-6 h-px w-52 bg-[#B89B6A]/75" />

              <p className="mx-auto max-w-md text-base font-medium italic text-[#2F2A26] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] sm:text-lg">
                {BODA_CONFIG.novios.notaCierre}
              </p>
              </div>
            </motion.header>

            {/* Contador Regresivo */}
            <Countdown />

            {/* Detalles del Evento (Ceremonia, Recepción, Vestimenta, QR) */}
            <DetallesBoda />

            {/* Pie de tarjeta con ilustración en acuarela al final */}
            <footer className="border-t border-[#B89B6A]/40 pt-8 text-center">
              <ParejaAcuarela iniciar={isOpened} />
              <p className="text-3xl font-medium tracking-[0.12em] text-[#A65E4E] italic sm:text-4xl">
                {BODA_CONFIG.novios.nombresCompletos}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                {BODA_CONFIG.novios.hashtag}
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#2F2A26]/80 sm:text-base">
                {BODA_CONFIG.novios.notaCierre}
              </p>
            </footer>
          </div>
        </div>
      </main>
    </>
  );
}
