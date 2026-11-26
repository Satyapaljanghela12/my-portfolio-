"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const MUSIC_URL = "/velariomusic-lofi-relaxing-598427.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(true);

  // Auto-play on mount
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.3;
      audio.play().catch(() => setPlaying(false));
    }
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />
      <motion.button
        onClick={toggle}
        aria-label={playing ? "Mute music" : "Unmute music"}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-background border border-gray-medium/60 shadow-md flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-colors duration-200"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.4, type: "spring", stiffness: 120 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {playing ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </motion.button>
    </>
  );
}
