export interface EventoDetalle {
  titulo: string;
  hora: string;
  lugar: string;
  direccion: string;
  mapsUrl: string;
  imagenSrc?: string;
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
  };
}

export const BODA_CONFIG: BodaConfig = {
  novios: {
    novia: "AURELIA",
    novio: "EDWIN",
    nombresCompletos: "Edwin & Aurelia",
    iniciales: "E & A",
    hashtag: "#EdwinYAurelia2027",
    fraseBienvenida:
      "Lo que está destinado a ti, tarde o temprano llega a tu vida.",
    notaCierre:
      "Nuestra mayor alegría será compartir este momento especial con ustedes.",
  },
  fecha: {
    iso: "2027-01-02T13:30:00",
    mostrarFecha: "Sábado 2 de enero de 2027",
    ubicacionCorta: "El Paso, Quillacollo — Cochabamba",
  },
  musica: {
    habilitada: true,
    src: "/audio/cancion.mp3",
    titulo: "Can't Help Falling in Love",
  },
  videoPareja: "/video/parejam.mp4",
  eventos: {
    ceremonia: {
      titulo: "Ceremonia Religiosa",
      hora: "13:30 hrs",
      lugar: "Parroquia Santiago Apóstol de El Paso",
      direccion: "Plaza 27 de Mayo, lado norte — El Paso, Quillacollo",
      mapsUrl: "https://maps.app.goo.gl/rvw1LKW2TgRUeYe7A",
      imagenSrc: "/images/iglesia.jpg",
    },
    recepcion: {
      titulo: "Recepción",
      hora: "Después de la ceremonia",
      lugar: "Raquet Wally Anghelo",
      direccion: "Av. Tercera, entre Av. Forestal y Calle Concepción, Cochabamba",
      mapsUrl: "https://maps.app.goo.gl/YNGNnLRLhERXe1q88",
    },
  },
  vestimenta: {
    tipo: "Formal / Elegante",
    descripcion: "Agradecemos vestir con traje o vestido formal.",
    nota: "Por favor reservar el color blanco o marfil para la novia.",
  },
};
