import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 43 — 19 Motor Trading, Honda EX5 Dream hitam, siap restore, RM4,999. Voice-over, no face.
 * The opening line is the hook (model + price); the recording is tight so it runs as shot.
 * The plate "PKA 6056" is said mid-sentence with no pause around it, so it stays (never cut mid-sentence) — not a price.
 * Hook ends at 8.3s so the tail of "…999" is not clipped. MINIMAL STYLE, no subtitles, 19MTR outro. No stress hit.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));

const GRAPHICS: Gfx[] = [
  // Hook: model + price up front
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price="RM4,999" model="EX5 Dream · siap restore" left={90} top={TOP} fontSize={150} />
  ) }),

  L(8.8, 14.0, ["Jom tengok 👀", "EX5 Dream"], 1),
  L(15.64, 19.15, ["Warna hitam", "Cover set cun ✅"], 1),
  L(21.84, 24.35, ["Exhaust berkilat ✨"]),
  L(24.36, 28.64, ["Engine cun · meter terbaik ✅"]),
  L(28.64, 35.26, ["Minat? DM kami", "Link di bio"], 0),
  L(35.26, 45.16, ["📍 Sebelah Super Ceramic & Petron", "Taman Keladi"]),
  fixed(gfx(45.2, 52.2, 0, (d) => <PricePop dur={d} price="RM4,999" model="Siapa cepat dia dapat 🔥" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(47.3, "cash", 0.35)];

export const ex5DreamHitam: Project = {
  id: "Ex5DreamHitam",
  media: { video: "v43/source.mp4", voice: "v43/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(6.2)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
