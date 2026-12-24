"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BODA_CONFIG, EventoDetalle } from "@/config/boda";

function EventCard({ evento }: { evento: EventoDetalle }) {
  return (
    <article className="border border-[#B89B6A]/45 bg-[#FDFBF7]/90 px-5 py-7 text-center sm:px-8 sm:py-8">
      <h3 className="text-xl font-semibold tracking-[0.14em] text-[#2F2A26] uppercase sm:text-2xl">
        {evento.titulo}
      </h3>

      <p className="mt-2 text-sm font-medium tracking-[0.18em] text-[#B89B6A] uppercase sm:text-base">
        {evento.hora}
      </p>

      <div className="mx-auto my-3 h-px w-12 bg-[#B89B6A]/50" />

      <p className="text-xl font-semibold text-[#A65E4E] sm:text-2xl">
        {evento.lugar}
      </p>
      <p className="mt-1 text-sm text-[#2F2A26]/80 sm:text-base">
        {evento.direccion}
      </p>

      {evento.imagenSrc && (
        <div className="relative mt-5 h-52 w-full overflow-hidden border border-[#B89B6A]/45 sm:h-60">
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
        className="mt-6 inline-block w-full border border-[#A65E4E] bg-[#A65E4E] px-6 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FDFBF7] uppercase transition hover:bg-[#8A4A3C] sm:w-auto"
      >
        Ver Ubicación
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
      <section id="ubicaciones" className="grid gap-6 md:grid-cols-2">
        <EventCard evento={BODA_CONFIG.eventos.ceremonia} />
        <EventCard evento={BODA_CONFIG.eventos.recepcion} />
      </section>

      <div className="text-center">
        <button
          type="button"
          onClick={handleAddToCalendar}
          className="inline-block w-full cursor-pointer border border-[#B89B6A] bg-transparent px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#2F2A26] uppercase transition hover:bg-[#5A0F1B] hover:border-[#5A0F1B] hover:text-[#FDFBF7] sm:w-auto"
        >
          Agendar en Google Calendar
        </button>
      </div>

      {/* Código de Vestimenta */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="border border-[#B89B6A]/45 bg-[#FDFBF7]/90 px-6 py-8 text-center sm:px-8"
      >
        <h3 className="text-3xl font-medium tracking-[0.06em] text-[#A65E4E] italic sm:text-4xl">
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
