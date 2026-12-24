"use client";

import { BODA_CONFIG } from "@/config/boda";

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function AudioPlayer({ isPlaying, onToggle }: AudioPlayerProps) {
  if (!BODA_CONFIG.musica.habilitada) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
      title={isPlaying ? "Pausar música" : "Reproducir música"}
      className={`fixed right-4 bottom-4 z-40 cursor-pointer border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase shadow-md transition-all duration-300 sm:right-6 sm:bottom-6 ${
        isPlaying
          ? "border-[#E5C97B] bg-[#5A0F1B] text-[#F6EFE6] hover:bg-[#3A0810]"
          : "border-[#C8A24A] bg-[#FDFBF7]/95 text-[#3A0810] hover:bg-[#EFE4D6]"
      }`}
    >
      {isPlaying ? "Pausar música" : "Reproducir música"}
    </button>
  );
}
