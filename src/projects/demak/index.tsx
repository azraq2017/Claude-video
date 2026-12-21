import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 40 — 19 Motor Trading, "LC V1" RM1,500 … "jangan tertipu", it's a Demak that only looks like an LC V1.
 * The opening line + twist is already the hook, so the recording runs as shot (only the tail trimmed).
 * MINIMAL STYLE, no subtitles, 19MTR outro. Stress hit: jackpot price (motor bajet RM1,500).
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));

const GRAPHICS: Gfx[] = [
  // Hook: price up front (the "LC V1" tease)
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price="RM1,500" model="Rupa macam LC V1 👀" left={90} top={TOP} fontSize={150} />
  ) }),

  L(4.84, 6.72, ["Jangan tertipu! 😅"]),
  L(6.78, 13.2, ["Bukan LC V1", "Ni motor Demak"], 1),
  L(13.56, 15.9, ["Keadaan tip-top"]),
  L(16.3, 18.45, ["Enjin senyap ✅"]),
  L(19.46, 22.05, ["Bateri baru ✅"]),
  L(22.24, 25.0, ["Brake depan & belakang baru ✅"]),
  L(25.6, 28.8, ["Keadaan memuaskan 👍"]),
  // jackpot price — STRESS
  fixed(gfx(31.4, 35.38, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["Motor bajet", "RM1,500 je!"]} top={TOP - 40} left={90} />)),
  L(35.4, 44.2, ["📍 Wisma Mazra, Taman Keladi", "Sebelah Super Ceramic & Petron"], 0),
  L(44.25, 48.85, ["DM kami · link di bio", "Siapa cepat dia dapat 🔥"], 1, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(31.45, "impact", 0.4)];

export const demak: Project = {
  id: "Demak",
  media: { video: "v40/source.mp4", voice: "v40/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(6.9)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
