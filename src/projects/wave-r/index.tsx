import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 39 — 19 Motor Trading, Honda Wave R RM2,700 (harga normal RM3,050, khas untuk follower). Voice-over, no face.
 * The opening line is already the hook (model + special price). Dropped the repeated "RM2,700 sahaja" (12.5–15.2s)
 * and long pauses. The plate "KCW 219" is kept — the speaker sells it as a nice plate, it is not a price.
 * MINIMAL STYLE, no subtitles, 19MTR outro. Stress hit: jackpot price (normal RM3,050 → RM2,700).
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
    <PricePop dur={d} price="RM2,700" model="Honda Wave R · khas viewers" left={90} top={TOP} fontSize={150} />
  ) }),

  L(15.3, 18.35, ["Keadaan baik ✅"]),
  L(18.44, 21.7, ["Plate cantik ✨", "KCW 219"], 1),
  L(22.0, 25.3, ["Cover set cun"]),
  L(26.54, 29.7, ["Meter terbaik ✅"]),
  L(31.8, 36.2, ["Harga normal RM3,050"]),
  // jackpot price — STRESS
  fixed(gfx(36.25, 44.6, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["Khas follower", "RM2,700 je!"]} top={TOP - 40} left={90} />)),
  fixed(gfx(45.1, 46.4, 0, (d) => <PricePop dur={d} price="RM2,700" model="Honda Wave R" left={90} top={TOP} fontSize={150} />)),
  L(46.45, 52.35, ["Nak? DM kami", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(36.3, "impact", 0.4), s(45.2, "cash", 0.35)];

export const waveR: Project = {
  id: "WaveR",
  media: { video: "v39/source.mp4", voice: "v39/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(36.3)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
