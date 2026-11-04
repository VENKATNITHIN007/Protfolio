"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { sound } from "@/lib/sound";

export function SoundToggle() {
  const muted = useSyncExternalStore(
    (callback) => sound.subscribe(callback),
    () => sound.isMuted(),
    () => false
  );

  const handleToggle = () => {
    const next = sound.toggleMute();
    if (!next) {
      sound.playPop();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
      title={muted ? "Unmute sound effects" : "Mute sound effects"}
      aria-label="Toggle sound effects"
    >
      {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-primary" />}
    </button>
  );
}
