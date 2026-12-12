import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 34 — 19 Motor Trading, SM Sport let go RM1,800 (bajet bawah RM2K). Voice-over, no face.
 * "VCF 6888" is the number plate being read out (Whisper wrote "RM6,888") — dropped, not a price.
 * Cuts at the quietest 80 ms of each pause, every clip re-transcribed in isolation.
 * MINIMAL STYLE, no subtitles, 19MTR outro. Stress hit: jackpot price.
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
    <PricePop dur={d} price="RM1,800" model="SM Sport · bajet bawah RM2K" left={90} top={TOP} fontSize={150} />
  ) }),

  // jackpot price — STRESS
  fixed(gfx(0.05, 6.4, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["SM Sport let go!", "RM1,800 je"]} top={TOP - 40} left={90} />)),
  fixed(gfx(7.5, 11.45, 0, (d) => <PricePop dur={d} price="RM1,800" model="SM Sport" left={90} top={TOP} fontSize={150} />)),
  L(14.1, 18.4, ["Jom tengok keliling 👀"]),
  L(21.6, 29.7, ["Bajet bawah RM2K?", "SM Sport ni lah ✅"], 1),
  L(30.05, 33.1, ["Meter berfungsi ✅"]),
  L(33.15, 37.1, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(0.1, "impact", 0.4), s(7.6, "cash", 0.35)];

export const smSport: Project = {
  id: "SmSport",
  media: { video: "v34/source.mp4", voice: "v34/voice.m4a", music: "music/funky_chunk.mp3" },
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
