import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 38 — 19 Motor Trading, LC135 V6 unit trade-in let go RM4,500 (siap GIVI box). Voice-over, no face.
 * Hook = "kita dah lego dengan harga RM4,500 sahaja, khas untuk orang yang tengok video".
 * Dropped the fumbled price attempt (5.7–14s) and the first exhaust mention (repeated at 26.7s).
 * Windy recording: cuts at the quietest point, every clip re-transcribed in isolation.
 * MINIMAL STYLE, no subtitles, 19MTR outro. Stress hit: trade-in.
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
    <PricePop dur={d} price="RM4,500" model="Yamaha LC135 V6" left={90} top={TOP} fontSize={150} />
  ) }),

  // trade-in — STRESS
  fixed(gfx(0.1, 5.7, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Unit trade-in!", "Condition terbaik"]} top={TOP - 40} left={90} />)),
  L(26.7, 28.7, ["Exhaust besar sikit"]),
  L(28.72, 30.28, ["Lain semua standard ✅"]),
  L(30.28, 33.22, ["Siap GIVI box 📦"]),
  L(33.4, 36.0, ["Jom tengok keliling 👀"]),
  L(36.04, 40.7, ["Engine standard ✅"]),
  L(40.76, 46.4, ["Cover set cun", "Calar-calar manja je"], 1),
  L(46.4, 51.0, ["Mileage ori"]),
  L(53.1, 57.0, ["Boleh datang tengok & test ✅"]),
  fixed(gfx(57.06, 63.0, 0, (d) => <PricePop dur={d} price="RM4,500" model="Khas untuk viewers" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(0.15, "impact", 0.4), s(59.2, "cash", 0.35)];

export const lcV6: Project = {
  id: "LcV6",
  media: { video: "v38/source.mp4", voice: "v38/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(0.15)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
