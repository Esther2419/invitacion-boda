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
  const doorLeft = document.getElementById("doorLeft");
  const doorRight = document.getElementById("doorRight");
  const envelopeRibbon = document.getElementById("envelopeRibbon");
  const envelopeBow = document.getElementById("envelopeBow");
  const envelopePrompt = document.getElementById("envelopePrompt");
  const petalsContainer = document.getElementById("petalsContainer");

  function launchPetals() {
    if (!petalsContainer || typeof gsap === "undefined") return;
    const colors = ["#7a1622", "#9e5b48", "#f4e6d8", "#d4af37"];
    for (let i = 0; i < 24; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.background = colors[i % colors.length];
      petal.style.left = `${Math.random() * 100}%`;
      petalsContainer.appendChild(petal);

      gsap.to(petal, {
        y: window.innerHeight + 60,
        x: (Math.random() - 0.5) * 160,
        rotation: Math.random() * 540 - 270,
        opacity: 0,
        duration: 3.2 + Math.random() * 2.2,
        delay: Math.random() * 0.9,
        ease: "sine.inOut",
        onComplete: () => petal.remove()
      });
    }
  }

  if (envelopeOverlay) {
    let isOpening = false;
    const openEnvelope = () => {
      if (isOpening) return;
      isOpening = true;
      startBackgroundMusic();
      document.body.classList.remove("envelope-locked");

      if (typeof gsap !== "undefined") {
        const tl = gsap.timeline({
          onComplete: () => {
            envelopeOverlay.classList.add("hidden");
          }
        });

        tl.to(envelopePrompt, { opacity: 0, y: 10, duration: 0.3, ease: "power2.out" }, 0)
          .to(envelopeBow, { scale: 0.82, y: -16, opacity: 0, duration: 0.45, ease: "power2.in" }, 0.05)
          .to(envelopeRibbon, { scaleX: 1.08, opacity: 0, duration: 0.45, ease: "power2.inOut" }, 0.15)
          .to(doorLeft, { rotationY: -112, duration: 1.35, ease: "power3.inOut" }, 0.35)
          .to(doorRight, { rotationY: 112, duration: 1.35, ease: "power3.inOut" }, 0.35)
          .to(".door-shadow", { backgroundColor: "rgba(0, 0, 0, 0.32)", duration: 1.0, ease: "power2.inOut" }, 0.35)
          .call(launchPetals, null, 0.65)
          .to(".envelope-inner-card", { scale: 1.06, opacity: 0, duration: 0.75, ease: "power2.out" }, 1.1)
          .to(envelopeOverlay, { opacity: 0, duration: 0.45, ease: "power1.out" }, 1.35);
      } else {
        envelopeOverlay.classList.add("opening");
        setTimeout(() => envelopeOverlay.classList.add("opened"), 1150);
        setTimeout(() => envelopeOverlay.classList.add("hidden"), 1600);
      }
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
