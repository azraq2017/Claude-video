import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 41 — 19 Motor Trading, Honda Wave 125 Ultimo RM2,999. Voice-over, no face.
 * The opening line is the hook (model + price). Dropped the plate read-out "KCK 5158" (Whisper wrote "RM51,58" —
 * not a price) and the filler "ni Wave… Wave 125". "RM125" in the opening = Wave 125, not a price.
 * MINIMAL STYLE, no subtitles, 19MTR outro. No stress hit (no trade-in / jackpot / promo).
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
    <PricePop dur={d} price="RM2,999" model="Honda Wave 125 Ultimo" left={90} top={TOP} fontSize={150} />
  ) }),

  L(14.8, 18.9, ["Jom tengok keliling 👀"]),
  L(19.2, 26.6, ["Meter baru ✅", "Mileage baru 3km"], 1),
  L(30.5, 35.55, ["Cari Wave 125 Ultimo?"]),
  L(35.6, 38.6, ["DM kami · link di bio"]),
  L(38.7, 46.1, ["📍 Wisma Mazra, Sungai Petani", "Boleh walk-in"], 1),
  L(46.2, 52.5, ["Dekat Super Ceramic & Petron", "Taman Keladi"]),
  fixed(gfx(52.6, 57.35, 0, (d) => <PricePop dur={d} price="RM2,999" model="Honda Wave 125 Ultimo" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(52.7, "cash", 0.35)];

export const waveUltimo: Project = {
  id: "WaveUltimo",
  media: { video: "v41/source.mp4", voice: "v41/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(5.9)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
