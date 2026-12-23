/**
 * CONFIGURACIÓN PRINCIPAL DE LA INVITACIÓN DE BODA
 * Datos tomados de la invitación física de Aurelia y Edwin.
 */
const WEDDING_CONFIG = {
  // Nombres de los novios
  couple: {
    partner1: "Aurelia",
    partner2: "Edwin",
    fullNames: "Aurelia & Edwin",
    hashtag: "#AureliaYEdwin2027",
    welcomeQuote: "Lo que está destinado a ti, tarde o temprano llega a tu vida.",
    closingNote: "Nuestra mayor alegría será compartir este momento especial con ustedes."
  },

  // Fecha y hora del evento (Formato ISO: YYYY-MM-DDTHH:MM:SS)
  date: {
    iso: "2027-01-02T13:30:00",
    displayDate: "Sábado 2 de enero de 2027",
    displayDay: "Sábado",
    locationShort: "El Paso, Quillacollo"
  },

  // Música de fondo (opcional: coloca tu archivo mp3 en assets/audio/cancion.mp3)
  music: {
    enabled: true,
    src: "assets/audio/cancion.mp3",
    title: "Nuestra Canción"
  },

  // Eventos (Ceremonia y Recepción)
  events: {
    ceremony: {
      title: "Ceremonia Religiosa",
      time: "13:30 hrs",
      place: "Parroquia Santiago Apóstol de El Paso",
      address: "Plaza 27 de Mayo, lado norte — El Paso, Quillacollo",
      mapsUrl: "https://maps.google.com/?q=Parroquia+Santiago+Apostol+de+El+Paso+Quillacollo"
    },
    reception: {
      title: "Recepción",
      time: "Después de la ceremonia",
      place: "Raquet Wally Anghelo",
      address: "Calle Forrestal, Av. Tercera, zona Amancayas",
      mapsUrl: "https://maps.google.com/?q=Raquet+Wally+Anghelo+Calle+Forrestal+Amancayas"
    }
  },

  // Datos bancarios / Mesa de regalos (puedes editarlos o dejar solo Lluvia de Sobres)
  gifts: {
    message: "Nuestra mayor alegría será compartir este momento especial con ustedes. Si desean tener un detalle con nosotros, pueden hacerlo mediante:",
    bankName: "Banco / Cuenta",
    accountHolder: "Aurelia / Edwin",
    clabe: "Agrega aquí tu número de cuenta o QR",
    stores: []
  }
};
