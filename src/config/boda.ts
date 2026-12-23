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
    novia: "Aurelia",
    novio: "Edwin",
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
    ubicacionCorta: "El Paso, Quillacollo",
  },
  musica: {
    habilitada: true,
    src: "/audio/cancion.mp3",
    titulo: "Nuestra Canción",
  },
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
      hora: "Después de la ceremonia (15:30 hrs)",
      lugar: "Hacienda Emma - Salón de Eventos",
      direccion: "Calle Forrestal, Av. Tercera, zona Amancayas",
      mapsUrl: "https://maps.app.goo.gl/YNGNnLRLhERXe1q88",
      embedQuery: "-17.3833254,-66.093231",
    },
  },
  vestimenta: {
    tipo: "Formal / Elegante",
    descripcion: "Agradecemos vestir con traje o vestido formal.",
    nota: "Por favor reservar el color blanco o marfil para la novia.",
    paleta: [
      { nombre: "Borgoña", hex: "#5A0F1B" },
      { nombre: "Vino Oscuro", hex: "#3A0810" },
      { nombre: "Dorado", hex: "#C8A24A" },
      { nombre: "Crema Marfil", hex: "#E8DDD0" },
    ],
  },
  qr: {
    titulo: "Código QR de Ubicación y Detalles",
    subtitulo: "Escanea para abrir el mapa o compartir este pase digital",
    imagenSrc: null, // Coloca tu imagen en public/images/qr-boda.png y cámbialo a "/images/qr-boda.png"
    nota: "Espacio reservado para tu código QR personalizado",
  },
};
