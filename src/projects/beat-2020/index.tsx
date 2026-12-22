import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 42 — 19 Motor Trading, Honda Beat (Street) 2020 RM2,999, baru customer trade-in. Voice-over, no face.
 * The opening line is the hook (model + price); the recording is tight so it runs as shot.
 * Mileage "31" = 31K km on the meter (31,3xx). MINIMAL STYLE, no subtitles, 19MTR outro. Stress hit: trade-in.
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
    <PricePop dur={d} price="RM2,999" model="Honda Beat · 2020" left={90} top={TOP} fontSize={150} />
  ) }),

  L(8.48, 10.85, ["Condition tip-top ✅"]),
  L(12.3, 18.85, ["Belum basuh lagi", "Baru customer trade-in"], 1),
  // trade-in — STRESS
  fixed(gfx(19.82, 25.05, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Nak trade-in motor?", "Boleh! ✅"]} top={TOP - 40} left={90} />)),
  L(25.44, 28.5, ["Mai kedai · DM kami di bio"]),
  L(28.6, 32.1, ["Mileage 31K km"]),
  L(32.16, 36.85, ["Mileage ori ✅", "First owner · owner direct"], 1),
  L(37.76, 49.1, ["📍 Wisma Mazra, Taman Keladi", "Depan Super Ceramic & Petron"]),
  L(50.36, 52.4, ["Depan pusat latihan memandu"]),
  fixed(gfx(52.45, 56.1, 0, (d) => <PricePop dur={d} price="RM2,999" model="Honda Beat · 2020" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(19.9, "impact", 0.4), s(52.55, "cash", 0.35)];

export const beat2020: Project = {
  id: "Beat2020",
  media: { video: "v42/source.mp4", voice: "v42/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(19.9)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
