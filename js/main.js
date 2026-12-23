/**
 * Lógica general: inyectar configuración, menú móvil, música, copiar CLABE, calendario y animaciones
 */
(function initMain() {
  // 0. Portada animada (sobre rojo con listón dorado) y música automática
  const musicBtn = document.getElementById("musicToggle");
  const bgMusic = document.getElementById("bgMusic");
  let userPausedMusic = false;

  async function startBackgroundMusic() {
    if (!WEDDING_CONFIG.music.enabled || !bgMusic || userPausedMusic || !bgMusic.paused) return;
    try {
      await bgMusic.play();
      if (musicBtn) {
        musicBtn.classList.add("playing");
        musicBtn.querySelector(".music-label").textContent = "Pausar";
      }
    } catch {
      // Los navegadores bloquean el autoplay con sonido hasta que el usuario toca la pantalla
    }
  }

  if (musicBtn && bgMusic) {
    if (!WEDDING_CONFIG.music.enabled) {
      musicBtn.classList.add("hidden");
    } else {
      bgMusic.src = WEDDING_CONFIG.music.src;
      startBackgroundMusic();
    }
  }

  const envelopeOverlay = document.getElementById("envelopeOverlay");
  if (envelopeOverlay) {
    let isOpening = false;
    const openEnvelope = () => {
      if (isOpening) return;
      isOpening = true;
      startBackgroundMusic();
      envelopeOverlay.classList.add("opening");
      document.body.classList.remove("envelope-locked");

      setTimeout(() => {
        envelopeOverlay.classList.add("opened");
      }, 1150);

      setTimeout(() => {
        envelopeOverlay.classList.add("hidden");
      }, 1600);
    };

    envelopeOverlay.addEventListener("click", openEnvelope);
    envelopeOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  // 1. Inyectar valores de WEDDING_CONFIG en elementos con [data-config]
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  document.querySelectorAll("[data-config]").forEach((el) => {
    const value = getNestedValue(WEDDING_CONFIG, el.dataset.config);
    if (typeof value === "string") {
      el.textContent = value;
    }
  });

  document.title = `Invitación de Boda — ${WEDDING_CONFIG.couple.fullNames}`;

  // Links de mapas
  const ceremonyMapBtn = document.getElementById("ceremonyMapBtn");
  const receptionMapBtn = document.getElementById("receptionMapBtn");
  if (ceremonyMapBtn) ceremonyMapBtn.href = WEDDING_CONFIG.events.ceremony.mapsUrl;
  if (receptionMapBtn) receptionMapBtn.href = WEDDING_CONFIG.events.reception.mapsUrl;

  // Tiendas de mesa de regalos
  const giftStoresEl = document.getElementById("giftStores");
  if (giftStoresEl && Array.isArray(WEDDING_CONFIG.gifts.stores)) {
    WEDDING_CONFIG.gifts.stores.forEach((store) => {
      const link = document.createElement("a");
      link.href = store.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.className = "store-link";
      link.innerHTML = `<span><strong>${store.name}</strong><br><small>${store.code}</small></span><span>Ver →</span>`;
      giftStoresEl.appendChild(link);
    });
  }

  // 2. Menú móvil
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 3. Control manual de música de fondo
  if (musicBtn && bgMusic && WEDDING_CONFIG.music.enabled) {
    musicBtn.addEventListener("click", async () => {
      if (bgMusic.paused) {
        userPausedMusic = false;
        try {
          await bgMusic.play();
          musicBtn.classList.add("playing");
          musicBtn.querySelector(".music-label").textContent = "Pausar";
        } catch {
          alert("Agrega un archivo de audio en " + WEDDING_CONFIG.music.src + " para reproducir música.");
        }
      } else {
        userPausedMusic = true;
        bgMusic.pause();
        musicBtn.classList.remove("playing");
        musicBtn.querySelector(".music-label").textContent = "Música";
      }
    });
  }

  // 4. Copiar CLABE
  const copyClabeBtn = document.getElementById("copyClabeBtn");
  const clabeText = document.getElementById("clabeText");
  const copyFeedback = document.getElementById("copyFeedback");
  if (copyClabeBtn && clabeText) {
    copyClabeBtn.addEventListener("click", async () => {
      const cleanClabe = clabeText.textContent.replace(/\s+/g, "");
      try {
        await navigator.clipboard.writeText(cleanClabe);
        copyFeedback.classList.remove("hidden");
        setTimeout(() => copyFeedback.classList.add("hidden"), 2000);
      } catch {
        alert("CLABE: " + cleanClabe);
      }
    });
  }

  // 5. Agregar a Google Calendar
  const addToCalendarBtn = document.getElementById("addToCalendarBtn");
  if (addToCalendarBtn) {
    addToCalendarBtn.addEventListener("click", () => {
      const start = new Date(WEDDING_CONFIG.date.iso);
      const end = new Date(start.getTime() + 6 * 60 * 60 * 1000); // +6 horas
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

      const url = new URL("https://calendar.google.com/calendar/render");
      url.searchParams.set("action", "TEMPLATE");
      url.searchParams.set("text", `Boda de ${WEDDING_CONFIG.couple.fullNames}`);
      url.searchParams.set("dates", `${fmt(start)}/${fmt(end)}`);
      url.searchParams.set("details", WEDDING_CONFIG.couple.welcomeQuote);
      url.searchParams.set(
        "location",
        `${WEDDING_CONFIG.events.ceremony.place}, ${WEDDING_CONFIG.events.ceremony.address}`
      );
      window.open(url.toString(), "_blank", "noopener");
    });
  }

  // 6. Animación reveal al hacer scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
