"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { BODA_CONFIG, EventoDetalle } from "@/config/boda";
import { Mariposa3D, RacimoMariposas } from "@/components/Mariposa3D";

function EventCard({
  evento,
  etiqueta,
}: {
  evento: EventoDetalle;
  etiqueta: string;
}) {
  return (
    <article className="relative rounded-2xl border border-[#B89B6A]/45 bg-white/90 p-5 text-center shadow-xs sm:p-7">
      <Mariposa3D size={40} rotate={16} delay={0.1} className="pointer-events-none absolute -top-4 -right-3 z-20" />
      <p className="text-xs font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
        {etiqueta}
      </p>
      <h3 className="mt-1 text-2xl font-semibold tracking-[0.08em] text-[#2F2A26] uppercase sm:text-3xl">
        {evento.titulo}
      </h3>

      <div className="mt-3 flex items-center justify-center gap-2 text-base font-medium text-[#2F2A26] sm:text-lg">
        <Clock className="h-4 w-4 text-[#B89B6A]" />
        <span>{evento.hora}</span>
      </div>

      <p className="mt-2 text-xl font-semibold text-[#A65E4E] sm:text-2xl">
        {evento.lugar}
      </p>
      <p className="mt-1 text-sm text-[#2F2A26]/80 sm:text-base">
        {evento.direccion}
      </p>

      {evento.imagenSrc && (
        <div className="relative mt-4 h-52 w-full overflow-hidden rounded-xl border border-[#B89B6A]/45 sm:h-60">
          <Image
            src={evento.imagenSrc}
            alt={evento.lugar}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover"
          />
        </div>
      )}

      <a
        href={evento.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#A65E4E] bg-[#A65E4E] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#FDFBF7] uppercase transition hover:bg-[#8A4A3C] sm:w-auto"
      >
        <MapPin className="h-4 w-4 text-[#F6EFE6]" />
        <span>Ver Ubicación en Google Maps</span>
      </a>
    </article>
  );
}

export default function DetallesBoda() {
  const handleAddToCalendar = () => {
    const start = new Date(BODA_CONFIG.fecha.iso);
    const end = new Date(start.getTime() + 6 * 60 * 60 * 1000);
    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set(
      "text",
      `Boda de ${BODA_CONFIG.novios.nombresCompletos}`
    );
    url.searchParams.set("dates", `${fmt(start)}/${fmt(end)}`);
    url.searchParams.set("details", BODA_CONFIG.novios.fraseBienvenida);
    url.searchParams.set(
      "location",
      `${BODA_CONFIG.eventos.ceremonia.lugar}, ${BODA_CONFIG.eventos.ceremonia.direccion}`
    );
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8">
      {/* Ceremonia y Recepción */}
      <section id="ubicaciones" className="grid gap-6 md:grid-cols-2">
        <EventCard evento={BODA_CONFIG.eventos.ceremonia} etiqueta="Primer Momento" />
        <EventCard evento={BODA_CONFIG.eventos.recepcion} etiqueta="Segundo Momento" />
      </section>

      {/* Botón Google Calendar */}
      <div className="text-center">
        <button
          type="button"
          onClick={handleAddToCalendar}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B89B6A] bg-white/85 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#2F2A26] uppercase shadow-xs transition hover:bg-[#5C6B57] hover:text-[#FDFBF7] sm:w-auto"
        >
          <CalendarPlus className="h-4 w-4 text-[#B89B6A]" />
          <span>Agendar en Google Calendar</span>
        </button>
      </div>

      {/* Código de Vestimenta */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="relative rounded-2xl border border-[#B89B6A]/45 bg-white/85 p-6 text-center shadow-xs backdrop-blur-xs sm:p-8"
      >
        <RacimoMariposas className="pointer-events-none absolute -top-6 -left-4 z-20 scale-75 sm:-left-6 sm:scale-90" />
        <Mariposa3D size={38} rotate={18} delay={0.2} className="pointer-events-none absolute -right-3 bottom-3 z-20" />
        <p className="text-xs font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
          Etiqueta
        </p>
        <h3 className="mt-1 text-3xl font-medium tracking-[0.06em] text-[#A65E4E] italic sm:text-4xl">
          Código de Vestimenta
        </h3>

        <div className="mx-auto my-4 w-44 sm:w-52">
          <Image
            src="/images/vestimenta.png"
            alt="Código de vestimenta formal"
            width={220}
            height={220}
            className="h-auto w-full object-contain mix-blend-multiply"
          />
        </div>

        <p className="text-xl font-semibold text-[#2F2A26]">
          {BODA_CONFIG.vestimenta.tipo}
        </p>
        <p className="mt-1 text-base text-[#2F2A26]/80">
          {BODA_CONFIG.vestimenta.descripcion}
        </p>
        <p className="mt-1 text-sm italic text-[#A65E4E]">
          {BODA_CONFIG.vestimenta.nota}
        </p>
      </motion.section>
    </div>
  );
}
