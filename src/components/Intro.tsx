"use client";

import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMusic } from "./MusicPlayer";

function createStars() {
  return Array.from({ length: 1150 }, () => ({
    x: Math.random() - .5,
    y: Math.random() - .5,
    z: Math.random() + .02,
    size: .28 + Math.random() * .68,
  }));
}

// Stars move through a perspective projection. The last second accelerates into the page.
function Starfield({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const positions = useRef<ReturnType<typeof createStars> | null>(null);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx || paused) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    positions.current ??= createStars();
    const stars = positions.current;
    let frame = 0;
    let previous = performance.now();
    const ratio = Math.min(window.devicePixelRatio, 2);
    function resize() {
      if (!surface) return;
      surface.width = Math.floor(surface.clientWidth * ratio);
      surface.height = Math.floor(surface.clientHeight * ratio);
    }
    resize();
    window.addEventListener("resize", resize);
    function draw(now: number) {
      if (!ctx || !surface) return;
      const dt = Math.min(.05, (now - previous) / 1000);
      previous = now;
      const { width, height } = surface;
      const warp = surface.classList.contains("warp") && !reduce;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "#eff5ff";
      for (const star of stars) {
        star.z -= dt * (warp ? 1.3 : .022);
        if (star.z < .02) star.z += 1;
        const x = star.x * width / star.z;
        const y = star.y * height / star.z;
        if (Math.abs(x) > width / 2 || Math.abs(y) > height / 2) continue;
        ctx.globalAlpha = (.28 + .94 * (1 - star.z)) * star.size;
        ctx.lineWidth = Math.max(.7, star.size * 1.85) * ratio;
        ctx.beginPath();
        ctx.moveTo(width/2 + x, height/2 + y);
        ctx.lineTo(width/2 + x * (warp ? .78 : 1) + ratio, height/2 + y * (warp ? .78 : 1));
        ctx.stroke();
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    }
    draw(previous);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [paused]);

  return <canvas ref={canvas} aria-hidden="true" />;
}

export default function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { syncTrack, sound, setSound, paused, setPaused } = useMusic();
  const timer = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const replay = useRef(false);

  useEffect(() => {
    const progress = timer.current?.getAnimations().find(
      (animation) => animation instanceof CSSAnimation && animation.animationName === "duration"
    );
    return syncTrack(visible, progress);
  }, [syncTrack, visible]);

  useEffect(() => {
    const root = document.documentElement;
    const open = () => {
      replay.current = true;
      syncTrack(true, undefined, true);
      setSound((value) => value === "blocked" ? "on" : value);
      dialog.current?.showModal();
      setVisible(true);
    };
    const frame = requestAnimationFrame(() => {
      if (!root.classList.contains("opening")) return;
      dialog.current?.showModal();
      setVisible(true);
      root.classList.remove("opening");
    });
    window.addEventListener("play-intro", open);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("play-intro", open);
    };
  }, [syncTrack, setSound]);

  function finish() {
    dialog.current?.close();
    setVisible(false);
    setPaused(false);
    if (replay.current) window.scrollTo({ top: 0, behavior: "instant" });
    replay.current = false;
  }

  return (
    <dialog ref={dialog} className="prologue" aria-label="Satyapal’s opening credits"
      data-paused={paused} onCancel={(e) => { e.preventDefault(); finish(); }}>
      {visible && (
        <>
          <Starfield paused={paused} />
          <div className="scene">
            <p className="transmission">Bhopal, India.<br />A laptop lights up after midnight<span>_</span></p>
            <div className="credits">
              <strong>SATYAPAL</strong>
              <b>JANGHELA</b>
              <span>Full Stack Developer</span>
            </div>
            <div className="depth">
              <div className="crawl">
                <p>Chapter 01</p>
                <h2>Beyond localhost</h2>
                <p>I wanted to open a browser and find my whole coding setup waiting for me.</p>
                <p>So I built an editor, gave it a terminal, and wired it to a server.</p>
                <p>That became CloudOne.</p>
              </div>
            </div>
          </div>
          <div className="intro-controls">
            <button className="music" aria-pressed={sound === "on"}
              onClick={() => setSound(sound === "on" ? "muted" : "on")}>
              {sound === "on" ? <Volume2 size={17} /> : <VolumeX size={17} />}
              {sound === "on" ? "Mute" : sound === "blocked" ? "Play sound" : "Unmute"}
            </button>
            <button onClick={finish} className="skip-intro">Skip intro <ArrowRight size={16} /></button>
            <button onClick={() => setPaused(!paused)} aria-label={paused ? "Resume intro" : "Pause intro"}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
          <div ref={timer} className="intro-timer" onAnimationEnd={(event) => { if (event.animationName === "duration") finish(); }} onAnimationStart={(event) => {
            if (event.animationName === "jump") dialog.current?.querySelector("canvas")?.classList.add("warp");
          }} />
        </>
      )}
    </dialog>
  );
}

export function Replay() {
  return <button className="replay" onClick={() => window.dispatchEvent(new Event("play-intro"))}>
    <RotateCcw size={15} /> Replay intro
  </button>;
}
