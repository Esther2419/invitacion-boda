"use client";

import { Volume2, VolumeX } from "lucide-react";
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
      className={`fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase shadow-lg transition-all duration-300 sm:right-6 sm:bottom-6 ${
        isPlaying
          ? "border-[#E5C97B] bg-[#5A0F1B] text-[#F6EFE6] hover:bg-[#3A0810]"
          : "border-[#C8A24A] bg-[#F6EFE6]/95 text-[#3A0810] hover:bg-[#EFE4D6]"
      }`}
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-[#E5C97B]" />
      ) : (
        <VolumeX className="h-4 w-4 text-[#5A0F1B]" />
      )}
      <span>{isPlaying ? "Pausar" : "Música"}</span>
    </button>
  );
}
