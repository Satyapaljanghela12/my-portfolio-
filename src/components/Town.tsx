"use client";

import { ArrowLeft, ArrowRight, Dices, Hand, Pencil } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { paintTown, places, width, height, type Place, type Activity } from "@/lib/town";
import SectionTitle from "./SectionTitle";
import { useMusic } from "./MusicPlayer";
import styles from "./Town.module.css";

const colors = {
  Skin: ["#ffdbaf", "#e7a572", "#ba7956", "#73472f"],
  Hair: ["#281c2c", "#753d21", "#f4b449", "#b74638", "#ded8d2"],
  Shirt: ["#ff8441", "#409aff", "#50bb76", "#bd82fb", "#ea525b", "#ffcf36"],
};
const parts = Object.keys(colors) as (keyof typeof colors)[];
const initial = { name: "", Skin: colors.Skin[1], Hair: colors.Hair[0], Shirt: colors.Shirt[5] };
type Look = typeof initial;

function Person({ look }: { look: Look }) {
  return (
    <svg viewBox="0 0 20 29" className={styles.person} shapeRendering="crispEdges" aria-hidden="true">
      <g className={styles.feet}>
        <path d="M5 20h5v8H5zM11 20h5v8h-5z" fill="#43527e" />
        <path d="M5 26h5v2H5zM11 26h5v2h-5z" fill="#18162c" />
      </g>
      <path d="M3 12h15v8H3z" fill={look.Shirt} />
      <path d="M3 18h15v3H3zM15 12h3v6h-3z" fill="#27122533" />
      <path d="M3 17h3v4H3zM8 11h5v3H8z" fill={look.Skin} />
      <path d="M4 3h13v9H4z" fill={look.Skin} />
      <path d="M4 3h13v2H4zM4 5h2v7H4z" fill="#61242140" />
      <path d="M4 1h12v1h2v4h-2V4h-4v1H9v1H6v2H3V3h1z" fill={look.Hair} />
      <path d="M7 7h2v2H7zM13 7h2v2h-2zM10 10h2v1h-2z" fill="#21192a" />
      <g className={styles.arm}>
        <path d="M15 13h3v5h-3z" fill={look.Shirt} />
        <path d="M15 17h3v4h-3z" fill={look.Skin} />
      </g>
    </svg>
  );
}

function Editor({ look, joined, save, cancel }: {
  look: Look; joined: boolean; save: (next: Look) => void; cancel: () => void;
}) {
  const [draft, setDraft] = useState(look);
  function shuffle() {
    const next = { ...draft };
    for (const part of parts) {
      const palette = colors[part].filter(color => color !== draft[part]);
      next[part] = palette[Math.floor(Math.random() * palette.length)];
    }
    setDraft(next);
  }
  return (
    <form className={styles.editor} onSubmit={event => {
      event.preventDefault();
      save({ ...draft, name: draft.name.trim() });
    }} onKeyDown={event => { if (event.key === "Escape") cancel(); }}>
      <div className={styles.row}>
        <Person look={draft} />
        <input placeholder="Your name (optional)" aria-label="Character name" autoComplete="off" maxLength={16}
          value={draft.name} onChange={event => setDraft({...draft, name: event.target.value})} />
        <button type="submit" className={styles.join}>{joined ? "Save" : "Join"}</button>
      </div>
      <div className={styles.palettes}>
        {parts.map(part => <div key={part} role="group" aria-label={part}>
          <span>{part}</span>
          {colors[part].map((color, i) => <button type="button" key={color}
            aria-label={part + " " + (i+1)} aria-pressed={draft[part] === color}
            style={{ backgroundColor:color }} onClick={() => setDraft({...draft, [part]:color})} />)}
        </div>)}
      </div>
      <div className={styles.row}>
        <button type="button" onClick={shuffle}><Dices size={16}/> Surprise me</button>
        <button type="button" onClick={cancel}>Cancel</button>
      </div>
    </form>
  );
}

const camp = { x:1241, y:234, spot:"by the campfire" };
const bench = { x:978, y:234, spot:"in the square" };
const center = { x:1040, y:259 };
const px = (x: number) => x / width * 100 + "%";
const py = (y: number) => y / height * 100 + "%";

export default function Town() {
  const [look, setLook] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [destination, setDestination] = useState<typeof camp | null>(null);
  const [arrived, setArrived] = useState<typeof camp | null>(null);
  const [notice, setNotice] = useState("");
  const [found, setFound] = useState(0);
  const [wave, setWave] = useState(false);
  const { sound } = useMusic();
  const player = useRef<HTMLButtonElement>(null);
  const position = useRef({...center});
  const world = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const car = useRef<HTMLButtonElement>(null);
  const cat = useRef<HTMLButtonElement>(null);
  const noticeTimer = useRef(0);
  const waveTimer = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const activity = useRef<Activity>({ hits:{}, lamps:true, chest:false, turf:false, planted:null });

  useEffect(() => {
    const viewport = view.current!;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    const stop = paintTown(canvas.current!, { view: viewport, car: car.current!, cat: cat.current! }, activity.current);
    return () => {
      stop();
      window.clearTimeout(noticeTimer.current);
      window.clearTimeout(waveTimer.current);
      void audio.current?.close();
    };
  }, []);

  useEffect(() => {
    const actor = player.current;
    const viewport = view.current!;
    if (!actor || !destination) {
      position.current = {...center};
      return;
    }
    const start = {...position.current};
    const dx = destination.x - start.x;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500 + Math.abs(dx)*3;
    let frame = 0;
    const begin = performance.now();
    function step(now: number) {
      const p = duration ? Math.max(0,Math.min(1,(now-begin)/duration)) : 1;
      // Walk out onto the footpath before moving sideways to the next seat.
      const x = start.x + dx*Math.min(1,Math.max(0,(p-.15)/.7));
      const y = center.y + (start.y-center.y)*Math.max(0,1-p/.15)
        + (destination!.y-center.y)*Math.max(0,(p-.85)/.15);
      position.current = { x, y };
      actor!.style.left = px(x);
      actor!.style.top = py(y);
      if (viewport.scrollWidth > viewport.clientWidth) {
        viewport.scrollLeft = x/width*viewport.scrollWidth - viewport.clientWidth/2;
      }
      if (p < 1) frame = requestAnimationFrame(step);
      else setArrived(destination);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [destination]);

  function say(text: string) {
    setNotice(text);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 2400);
  }

  function honk() {
    if(sound !== "on" || !window.AudioContext) return;
    const ctx = audio.current ??= new AudioContext();
    for (const offset of [0,.16]){
      const start=ctx.currentTime+offset;
      const tone=ctx.createOscillator(), gain=ctx.createGain();
      tone.frequency.value=470;
      tone.type="triangle";
      gain.gain.setValueAtTime(.055,start);
      gain.gain.exponentialRampToValueAtTime(.001,start+.12);
      tone.connect(gain).connect(ctx.destination);
      tone.start(start);
      tone.stop(start+.13);
    }
  }

  function interact(id: Place) {
    const state = activity.current;
    let text: string = places[id][5];
    const now = performance.now();
    if (id==="field") {
      if (state.planted === null) state.planted=now;
      else if (now-state.planted>=4000) { state.planted=null; text="Wheat harvested!"; }
      else text="Still growing…";
    }
    if (id==="lamp") text=(state.lamps=!state.lamps)?"Lights on.":"Lights out.";
    if (id==="chest" && !(state.chest=!state.chest)) text="Treasure tucked away.";
    if (id==="turf" && !(state.turf=!state.turf)) text="Back under the grass.";
    if (id==="car") honk();
    state.hits[id] = now;
    setFound(Object.keys(state.hits).length);
    say(text);
  }

  function join(next = look) {
    setLook(next);
    setEditing(false);
    if (!destination) {
      setNotice("");
      setDestination(camp);
      world.current?.focus({ preventScroll: true });
    }
  }

  function gesture() {
    if (!destination) return;
    setWave(true);
    window.clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWave(false),1600);
    say((look.name || "You") + " 👋");
  }

  function walk(x: number) {
    const next = Math.max(33, Math.min(width-33, x));
    setDestination({ x: next, y:center.y, spot:"on the path" });
  }

  function pan(direction: number) {
    view.current?.scrollBy({left:direction*view.current.clientWidth*.75,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }

  const moving = destination !== arrived;
  const status = !destination ? "Pick a look and join me by the fire." :
    moving ? "Walking " + (destination === camp ? "to the campfire…" : "through town…") :
    (look.name || "You") + (look.name ? " is " : " are ") + destination.spot + ".";

  return (
    <section id="town" className={styles.town} aria-label="Interactive lakeside town">
      <SectionTitle accent="Lake">Pixel</SectionTitle>
      <div className={styles.panel}>
        {editing ? <Editor look={look} joined={!!destination} save={join} cancel={()=>setEditing(false)} /> : <>
          <p role="status">{notice || status}</p>
          <div className={styles.row}>
            {!destination && <><Person look={look} /><button className={styles.join} onClick={()=>join()}>Join</button></>}
            <button onClick={()=>setEditing(true)}><Pencil size={15}/> Edit your character</button>
            {destination && <>
              <button onClick={gesture}><Hand size={16}/> Wave</button>
              <button onClick={()=>{ setDestination(null); setArrived(null); setNotice(""); }}>Leave</button>
            </>}
          </div>
          <div className={styles.hint}>
            <button onClick={()=>pan(-1)} aria-label="Pan left"><ArrowLeft size={17}/></button>
            <span>{destination ? "Tap the path to walk or a bench to sit." : "Tap around town to find all the surprises."}
              <b>{found}/{Object.keys(places).length}</b></span>
            <button onClick={()=>pan(1)} aria-label="Pan right"><ArrowRight size={17}/></button>
          </div>
        </>}
      </div>
      <div ref={view} className={styles.view}>
        <div ref={world} className={styles.world} tabIndex={destination ? 0 : -1} role="group"
          aria-label="Pixel Lake. Arrow keys to walk, Space to wave."
          onKeyDown={event=>{
            if (!destination || event.target !== event.currentTarget) return;
            if (event.key==="ArrowLeft" || event.key==="ArrowRight"){
              event.preventDefault();
              walk(destination.x + (event.key==="ArrowLeft"?-80:80));
            } else if(event.key===" ") { event.preventDefault(); gesture(); }
          }}>
          <canvas ref={canvas} aria-hidden="true" />
          <button className={styles.path} aria-label="Walk along the path" disabled={!destination}
            onClick={e=>{
              const bounds=e.currentTarget.getBoundingClientRect();
              walk(e.detail ? (e.clientX-bounds.left)*width/bounds.width : width/2);
              world.current?.focus({preventScroll:true});
            }}/>
          {(Object.keys(places) as Place[]).map(id=>{
            const [x,y,w,h,label]=places[id];
            const movingTarget = id === "car" ? car : id === "cat" ? cat : null;
            return <button key={id} ref={movingTarget} className={movingTarget ? styles.spot+" "+styles.roaming : styles.spot}
              onPointerDown={movingTarget ? e=>e.currentTarget.setPointerCapture(e.pointerId) : undefined}
              aria-label={label} title={label} onClick={()=>interact(id)}
              style={{left:px(x),top:py(y),width:px(w),height:py(h)}} />;
          })}
          {[bench,camp].map(seat=><button key={seat.x} className={styles.spot} aria-label={"Sit "+seat.spot}
            title={"Sit "+seat.spot} onClick={()=>{setNotice("");setDestination(seat);}}
            style={{left:px(seat.x),top:py(222),width:px(56),height:py(48)}}/>)}
          {destination && <button ref={player} className={styles.actor} aria-label="Make your character wave"
            data-moving={moving} data-waving={wave} data-sitting={!moving && destination.y===camp.y} onClick={gesture}>
            <span>{look.name || "You"}</span>
            <Person look={look} />
          </button>}
        </div>
      </div>
    </section>
  );
}
