import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 36 — 19 Motor Trading, LC135 tahun 2014 let go RM3,999. Voice-over, no face.
 * Hook = the price line. Dropped the number-plate read-out ("W837R") and the repeated "tahun 2014".
 * Cuts in measured quiet, every clip re-transcribed in isolation. MINIMAL STYLE, no subtitles, 19MTR outro.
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
    <PricePop dur={d} price="RM3,999" model="Yamaha LC135 · 2014" left={90} top={TOP} fontSize={150} />
  ) }),

  L(0.2, 3.7, ["LC135 tahun 2014"]),
  L(4.5, 7.5, ["Condition terbaik 👍"]),
  L(7.9, 19.75, ["Dah repair balik ✅", "Valve · cam · monoshock baru"], 1),
  L(19.86, 21.45, ["Carburetor pun baru ✅"]),
  L(21.8, 25.1, ["Keadaan memang terbaik"]),
  fixed(gfx(32.6, 37.35, 0, (d) => <PricePop dur={d} price="RM3,999" model="Yamaha LC135" left={90} top={TOP} fontSize={150} />)),
  L(45.0, 50.7, ["Cover set ada pecah sikit", "Sebab tu harga murah"], 1),
  L(50.8, 55.5, ["Mudguard depan cari sendiri"]),
  L(63.1, 68.8, ["Sebiji je — siapa cepat dia dapat 🔥", "DM admin · lokasi di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(34.7, "cash", 0.35)];

export const lc2014: Project = {
  id: "Lc2014",
  media: { video: "v36/source.mp4", voice: "v36/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(0.1)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
