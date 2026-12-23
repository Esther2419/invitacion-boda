export interface EventoDetalle {
  titulo: string;
  hora: string;
  lugar: string;
  direccion: string;
  mapsUrl: string;
  embedQuery: string;
}

export interface BodaConfig {
  novios: {
    novia: string;
    novio: string;
    nombresCompletos: string;
    iniciales: string;
    hashtag: string;
    fraseBienvenida: string;
    notaCierre: string;
  };
  fecha: {
    iso: string;
    mostrarFecha: string;
    dia: string;
    ubicacionCorta: string;
  };
  musica: {
    habilitada: boolean;
    src: string;
    titulo: string;
  };
  videoPareja: string | null;
  eventos: {
    ceremonia: EventoDetalle;
    recepcion: EventoDetalle;
  };
  vestimenta: {
    tipo: string;
    descripcion: string;
    nota: string;
    paleta: Array<{ nombre: string; hex: string }>;
  };
  qr: {
    titulo: string;
    subtitulo: string;
    imagenSrc: string | null;
    nota: string;
  };
}

export const BODA_CONFIG: BodaConfig = {
  novios: {
    novia: "AURELIA",
    novio: "EDWIN",
    nombresCompletos: "Aurelia & Edwin",
    iniciales: "E & A",
    hashtag: "#AureliaYEdwin2027",
    fraseBienvenida:
      "Lo que está destinado a ti, tarde o temprano llega a tu vida.",
    notaCierre:
      "Nuestra mayor alegría será compartir este momento especial con ustedes.",
  },
  fecha: {
    iso: "2027-01-02T13:30:00",
    mostrarFecha: "Sábado 2 de enero de 2027",
    dia: "Sábado",
    ubicacionCorta: "El Paso, Quillacollo — Cochabamba",
  },
  musica: {
    habilitada: true,
    src: "/audio/cancion.mp3",
    titulo: "Nuestra Canción",
  },
  videoPareja: null as string | null, // Coloca tu clip en public/video/pareja.mp4 y cámbialo a "/video/pareja.mp4"
  eventos: {
    ceremonia: {
      titulo: "Ceremonia Religiosa",
      hora: "13:30 hrs",
      lugar: "Parroquia Santiago Apóstol de El Paso",
      direccion: "Plaza 27 de Mayo, lado norte — El Paso, Quillacollo",
      mapsUrl: "https://maps.app.goo.gl/rvw1LKW2TgRUeYe7A",
      embedQuery: "-17.3376929,-66.2653156",
    },
    recepcion: {
      titulo: "Recepción",
      hora: "Después de la ceremonia",
      lugar: "Raquet Wally Anghelo",
      direccion: "Av. Tercera, entre Av. Forestal y Calle Concepción, Cochabamba",
      mapsUrl: "https://maps.app.goo.gl/YNGNnLRLhERXe1q88",
      embedQuery: "-17.3833254,-66.093231",
    },
  },
  vestimenta: {
    tipo: "Formal / Elegante",
    descripcion: "Agradecemos vestir con traje o vestido formal.",
    nota: "Por favor reservar el color blanco o marfil para la novia.",
    paleta: [
      { nombre: "Terracota", hex: "#A65E4E" },
      { nombre: "Rosa Empolvado", hex: "#D8A3A8" },
      { nombre: "Verde Olivo", hex: "#5C6B57" },
      { nombre: "Dorado Suave", hex: "#B89B6A" },
    ],
  },
  qr: {
    titulo: "Código QR de Ubicación",
    subtitulo: "Escanea para abrir la ubicación o compartir esta invitación",
    imagenSrc: null,
    nota: "Espacio reservado para tu código QR personalizado",
  },
};
