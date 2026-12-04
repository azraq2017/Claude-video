import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 31 — 19 Motor Trading "Vario laku keras" (voice-over walk, no face).
 * 6-7 Vario 150 sold in 4 days, 3 left (Repsol + kuning), trade-in, Spacy RM2,500 bajet.
 * USER RULE: never cut mid-sentence / mid-word — every cut sits in measured silence and each
 * clip was re-transcribed in isolation. MINIMAL STYLE, no subtitles, 19MTR outro.
 * Stress hit: trade-in only.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));
const P = (from: number, to: number, price: string, model?: string) =>
  fixed(gfx(from, to, 0, (d) => <PricePop dur={d} price={price} model={model} left={90} top={TOP} fontSize={150} />));

const GRAPHICS: Gfx[] = [
  // Hook: model up front
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <QuoteLabel dur={d} lines={["Honda Vario 150", "Laku keras! 🔥"]} highlight={1} top={TOP} left={90} />
  ) }),

  L(1.6, 5.6, ["Vario 150", "Dah SOLD ✅"], 1),
  L(5.7, 11.0, ["Jangan risau", "Masih ada lagi"], 1),
  L(16.8, 19.3, ["Condition Vario 150", "memang cantik"], 0),
  L(21.1, 29.2, ["4 hari je", "6-7 biji dah terjual"], 1),
  L(31.7, 34.95, ["Motor second", "tapi tip top ✅"], 1),
  L(35.4, 41.5, ["Customer bawa balik", "hari ni 🏍️"]),
  L(42.1, 48.3, ["Beli hari ni", "Bawa balik terus ✅"], 1),
  L(52.7, 56.9, ["Tinggal 3 biji je"], 0),
  L(57.9, 61.5, ["10 biji dah terjual"]),
  L(69.9, 73.8, ["Cover set baru ✅", "Tayar baru ✅"]),
  L(74.9, 81.35, ["SOLD lagi!", "Laku keras Vario 🔥"], 1),
  L(83.7, 89.0, ["Vario 150", "Repsol · Kuning"], 0),
  P(91.4, 94.6, "RM4,800", "Vario 150 Repsol · dulu RM5,500"),
  L(97.75, 100.9, ["Condition cun ✅"]),
  // trade-in — STRESS
  fixed(gfx(100.96, 103.45, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Motor rosak / kapcai?", "Boleh trade-in"]} top={TOP - 40} left={90} />)),
  P(103.5, 107.55, "RM2,500", "Honda Spacy · bajet"),
  L(109.4, 112.3, ["Y15 · LC", "pun ada"], 0),
  L(112.35, 117.1, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [s(101.0, "impact", 0.4), s(105.2, "cash", 0.4)];

export const varioLaku: Project = {
  id: "VarioLaku",
  media: { video: "v31/source.mp4", voice: "v31/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(101.0)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
