"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Sound = "on" | "muted" | "blocked";
const Music = createContext<{
  syncTrack: (intro: boolean, timeline?: Animation, restart?: boolean) => (()=>void) | undefined;
  sound: Sound;
  setSound: React.Dispatch<React.SetStateAction<Sound>>;
  paused: boolean;
  setPaused: (paused: boolean) => void;
} | null>(null);

export function useMusic() {
  const music = useContext(Music);
  if (!music) throw new Error("Music controls need a MusicProvider");
  return music;
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [sound, setSound] = useState<Sound>("on");
  const [paused, setPaused] = useState(false);

  const syncTrack = useCallback((intro: boolean, timeline?: Animation, restart = false) => {
    const player = audio.current;
    if (!player) return;
    player.volume = intro ? .8 : .28;
    if (restart) player.currentTime = 0;
    if (!intro || !timeline || paused || sound !== "on") return;

    // Catch up if the first playback needed a tap or the browser was buffering.
    const sync = () => {
      if (!player.readyState || player.seeking || player.ended) return;
      const elapsed = Number(timeline.currentTime) / 1000;
      const tolerance = player.paused ? .1 : .5;
      if (elapsed < player.duration - .25 && Math.abs(player.currentTime - elapsed) > tolerance) {
        player.currentTime = elapsed;
      }
    };
    sync();
    player.addEventListener("playing", sync);
    player.addEventListener("timeupdate", sync);
    return () => {
      player.removeEventListener("playing", sync);
      player.removeEventListener("timeupdate", sync);
    };
  }, [paused, sound]);

  // A single loop keeps its position when the opening credits are skipped.
  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    if (paused || sound === "muted") {
      player.pause();
      return;
    }
    if (sound === "blocked") {
      // Some browsers require play() to run inside a user gesture.
      const unlock = (event: MouseEvent | KeyboardEvent) => {
        if (event.target instanceof Element && event.target.closest(".music")) return;
        if (event instanceof KeyboardEvent && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return;
        player.play().then(() => {
          setSound(value => value === "blocked" ? "on" : value);
        }).catch(() => {
          // Keep listening if the browser didn't accept this gesture.
        });
      };
      document.addEventListener("click", unlock, true);
      document.addEventListener("keydown", unlock, true);
      return () => {
        document.removeEventListener("click", unlock, true);
        document.removeEventListener("keydown", unlock, true);
      };
    }
    let cancelled = false;
    player.play().catch(() => {
      if (!cancelled) setSound("blocked");
    });
    return () => {
      cancelled = true;
      player.pause();
    };
  }, [paused, sound]);

  return (
    <Music.Provider value={{ syncTrack, sound, setSound, paused, setPaused }}>
      <audio ref={audio} src="/prologue.mp3" loop preload="auto" />
      {children}
    </Music.Provider>
  );
}

export default function MusicPlayer({ text = false }: { text?: boolean }) {
  const { sound, setSound } = useMusic();
  const playing = sound === "on";
  const label = playing ? "Pause music" : "Play music";
  return (
    <button className="music" onClick={() => setSound(playing ? "muted" : "on")}
      aria-label={label} title={label} aria-pressed={playing}>
      <span className="waveform" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      {text && (playing ? "Pause" : "Play")}
    </button>
  );
}
