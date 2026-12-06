import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 32 — 19 Motor Trading, Suzuki VS125 (KBB 9366), classic scooter, voice-over, price RM2,700 (given by the user).
 * Outdoors with steady background noise: cuts at the quietest 80 ms of each pause, every clip
 * re-transcribed in isolation (no word clipped). MINIMAL STYLE, no subtitles, 19MTR outro.
 * No stress hits (no trade-in / jackpot price / promotion in this video).
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { gfx, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));

const GRAPHICS: Gfx[] = [
  // Hook: model up front
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price="RM2,700" model="Suzuki VS125 · lama tapi cun" left={90} top={TOP} fontSize={150} />
  ) }),

  fixed(gfx(0.1, 3.6, 0, (d) => <PricePop dur={d} price="RM2,700" model="Suzuki VS125" left={90} top={TOP} fontSize={150} />)),
  L(3.7, 11.35, ["Second hand", "Body semua cun ✅"], 1),
  L(12.4, 16.5, ["Engine OK ✅", "Starter berfungsi ✅"]),
  L(17.3, 19.8, ["Motor comel 🥰"], 0),
  L(33.3, 36.6, ["Cover set pun cun ✅"]),
  L(39.2, 44.5, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

export const suzukiVs125: Project = {
  id: "SuzukiVs125",
  media: { video: "v32/source.mp4", voice: "v32/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: [],
  flashCuts: [],
  captionMode: "none",
  plain: true,
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
