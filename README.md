# Invitación de Boda Digital — Edwin & Aurelia

Aplicación web en **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** y **Framer Motion**.

## Estructura del proyecto

```text
├── public/
│   ├── audio/cancion.mp3          # Música de fondo
│   ├── images/                    # Arreglos florales, foto de la iglesia, acuarelas y etiqueta
│   └── video/parejam.mp4          # Video de fondo de la portada
└── src/
    ├── app/
    │   ├── layout.tsx             # Fuentes (Great Vibes & Cormorant Garamond) y metadatos
    │   ├── globals.css            # Variables de color y textura papel marfil
    │   └── page.tsx               # Página principal de la invitación
    ├── components/
    │   ├── AudioPlayer.tsx        # Control flotante de música
    │   ├── Countdown.tsx          # Cuenta regresiva en tiempo real
    │   ├── DetallesBoda.tsx       # Ceremonia, Recepción, Google Calendar y Vestimenta
    │   ├── Mariposa3D.tsx         # Mariposas decorativas animadas
    │   ├── ParejaAcuarela.tsx     # Animación en acuarela de los novios
    │   └── PortadaSobre.tsx       # Sobre animado en 3D con encaje calado vino
    └── config/
        └── boda.ts                # Configuración centralizada de datos del evento
```

## Comandos

```bash
pnpm install
pnpm run dev
pnpm run build
```
