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
import { Mariposa3D, RacimoMariposas } from "@/components/Mariposa3D";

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

  const handleOpenEnvelope = () => {
    const audio = audioRef.current;
    if (BODA_CONFIG.musica.habilitada && audio) {
      audio.muted = false;
      audio.volume = 1;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      } else {
        setIsPlaying(true);
      }
    }
    setIsOpened(true);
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
      <audio ref={audioRef} src={BODA_CONFIG.musica.src} loop preload="auto" />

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

          {/* Flores alrededor de todos los bordes de la tarjeta */}
          <div className="pointer-events-none absolute top-10 -left-7 z-20 w-36 sm:top-8 sm:-left-6 sm:w-64 md:w-72">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral izquierdo"
              width={320}
              height={680}
              priority
              className="h-auto w-full object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
            />
          </div>

          <div className="pointer-events-none absolute -top-6 -right-8 z-20 w-32 opacity-90 sm:-top-8 sm:-right-8 sm:w-52">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral superior derecho"
              width={320}
              height={680}
              className="h-auto w-full scale-x-[-1] rotate-12 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.2)]"
            />
          </div>

          {/* Bordes florales laterales medios */}
          <div className="pointer-events-none absolute top-[38%] -left-10 z-20 w-28 opacity-85 sm:-left-8 sm:w-44">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral lateral izquierdo"
              width={320}
              height={680}
              className="h-auto w-full -rotate-6 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute top-[34%] -right-10 z-20 w-28 opacity-85 sm:-right-8 sm:w-44">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral lateral derecho"
              width={320}
              height={680}
              className="h-auto w-full scale-x-[-1] rotate-6 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute top-[66%] -left-10 z-20 w-28 opacity-80 sm:-left-8 sm:w-44">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral medio inferior izquierdo"
              width={320}
              height={680}
              className="h-auto w-full scale-y-[-1] rotate-6 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute top-[68%] -right-10 z-20 w-28 opacity-80 sm:-right-8 sm:w-44">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral medio inferior derecho"
              width={320}
              height={680}
              className="h-auto w-full rotate-[174deg] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          {/* Esquinas inferiores y borde superior/inferior */}
          <div className="pointer-events-none absolute -top-24 left-1/2 z-20 w-28 -translate-x-1/2 -rotate-90 opacity-80 sm:-top-32 sm:w-40">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral superior central"
              width={320}
              height={680}
              className="h-auto w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)]"
            />
          </div>

          <div className="pointer-events-none absolute bottom-10 -left-8 z-20 w-32 opacity-85 sm:bottom-8 sm:-left-6 sm:w-52">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral inferior izquierdo"
              width={320}
              height={680}
              className="h-auto w-full scale-y-[-1] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute bottom-6 -right-8 z-20 w-32 opacity-85 sm:bottom-6 sm:-right-6 sm:w-52">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral inferior derecho"
              width={320}
              height={680}
              className="h-auto w-full rotate-180 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute -bottom-24 left-1/2 z-20 w-28 -translate-x-1/2 rotate-90 opacity-80 sm:-bottom-32 sm:w-40">
            <Image
              src="/images/flores-izquierda.png"
              alt="Arreglo floral inferior central"
              width={320}
              height={680}
              className="h-auto w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)]"
            />
          </div>

          {/* Mariposas 3D champán/dorado con sombra como papel recortado en las secciones */}
          <RacimoMariposas className="pointer-events-none absolute top-4 left-20 z-30 hidden sm:block" />
          <Mariposa3D size={44} rotate={-18} delay={0.15} className="pointer-events-none absolute top-6 right-5 z-30 sm:hidden" />
          <RacimoMariposas className="pointer-events-none absolute right-2 bottom-4 z-30 scale-90 sm:right-6 sm:bottom-6 sm:scale-100" />

          {/* Contenido principal */}
          <div className="relative z-10 space-y-10">
            {/* Primera sección clara con video invertido en trazo sepia sobre papel marfil (sin fondo negro) */}
            <motion.header
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#B89B6A]/45 bg-[#FDFBF7] py-9 pr-4 pl-20 text-center sm:ml-auto sm:mr-0 sm:py-11 sm:pr-10 sm:pl-28"
            >
              {BODA_CONFIG.videoPareja && (
                <div className="pointer-events-none absolute inset-0 z-0">
                  <video
                    src={BODA_CONFIG.videoPareja}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-35 invert sepia-[0.3] contrast-125 mix-blend-multiply"
                  />
                  {/* Velo marfil suave encima del video para mantener la textura de papel */}
                  <div className="absolute inset-0 bg-[#FDFBF7]/35" />
                </div>
              )}

              <div className="relative z-10">
                <p className="text-lg font-semibold tracking-[0.04em] text-[#A65E4E] sm:text-2xl">
                  {BODA_CONFIG.fecha.mostrarFecha}
                </p>

                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#2F2A26] sm:text-xl">
                  {BODA_CONFIG.novios.fraseBienvenida}
                </p>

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
                <MariposaDorada className="pointer-events-none absolute top-1/2 -left-16 hidden w-20 -translate-y-1/2 opacity-90 sm:block" />
                <h1 className="flex flex-col items-center font-serif-elegant text-4xl font-medium tracking-[0.14em] text-[#A65E4E] italic sm:text-6xl">
                  <span>{BODA_CONFIG.novios.novio}</span>
                  <span className="my-1 text-xl font-normal not-italic text-[#A65E4E] sm:text-2xl">
                    Y
                  </span>
                  <span>{BODA_CONFIG.novios.novia}</span>
                </h1>
              </div>

              {/* Línea divisoria dorada */}
              <div className="mx-auto my-6 h-px w-52 bg-[#B89B6A]/75" />

              <p className="mx-auto max-w-md text-base italic text-[#2F2A26]/90 sm:text-lg">
                {BODA_CONFIG.novios.notaCierre}
              </p>
              </div>
            </motion.header>

            {/* Divisoria floral horizontal entre portada y cuenta regresiva */}
            <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B89B6A]/70 to-[#B89B6A]/70" />
              <div className="relative h-14 w-32 overflow-hidden sm:h-16 sm:w-40">
                <Image
                  src="/images/flores-izquierda.png"
                  alt=""
                  width={180}
                  height={360}
                  className="mx-auto -mt-12 h-auto w-16 -rotate-90 object-contain sm:-mt-14 sm:w-20"
                />
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B89B6A]/70 to-[#B89B6A]/70" />
            </div>

            {/* Contador Regresivo */}
            <Countdown />

            {/* Versículo bíblico: Eclesiastés 4:9-12 */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto max-w-2xl rounded-2xl border border-[#B89B6A]/55 bg-white/80 px-6 py-7 text-center shadow-xs sm:px-10 sm:py-9"
            >
              <RacimoMariposas className="pointer-events-none absolute -top-7 -left-5 z-20 scale-75 sm:-left-8 sm:scale-90" />
              <Mariposa3D size={42} rotate={20} delay={0.25} className="pointer-events-none absolute -right-3 -bottom-4 z-20" />
              <p className="text-xs font-semibold tracking-[0.26em] text-[#B89B6A] uppercase">
                Palabra de Bendición
              </p>
              <blockquote className="mt-3 text-base leading-relaxed italic text-[#2F2A26] sm:text-lg">
                &ldquo;Más valen dos que uno, pues trabajando unidos les va mejor a ambos. Si uno cae, el otro lo levanta. En cambio, al que está solo le va muy mal cuando cae porque no hay quien lo ayude. Si dos se acuestan juntos, se darán calor, pero si alguien duerme solo, no habrá quién lo caliente. Uno solo puede ser vencido, pero dos se defienden mejor. Es que la cuerda de tres hilos no se rompe fácilmente.&rdquo;
              </blockquote>
              <div className="mx-auto my-4 h-px w-24 bg-[#B89B6A]/65" />
              <cite className="block not-italic text-sm font-semibold tracking-[0.18em] text-[#A65E4E] uppercase">
                Eclesiastés 4:9-12
              </cite>
            </motion.section>

            {/* Divisoria floral horizontal entre versículo y detalles */}
            <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B89B6A]/70 to-[#B89B6A]/70" />
              <div className="relative h-14 w-32 overflow-hidden sm:h-16 sm:w-40">
                <Image
                  src="/images/flores-izquierda.png"
                  alt=""
                  width={180}
                  height={360}
                  className="mx-auto -mt-12 h-auto w-16 rotate-90 object-contain sm:-mt-14 sm:w-20"
                />
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B89B6A]/70 to-[#B89B6A]/70" />
            </div>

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
