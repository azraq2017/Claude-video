import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 30 — 19 Motor Trading, Yamaha LC135 (KDG 455) harga bajet RM3,999, 2018/2019.
 * Voice-over only (no face), outdoors with steady wind/engine noise, so cut points are the
 * quietest 80 ms in each pause and every clip was re-transcribed in isolation (no word clipped).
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
    <PricePop dur={d} price="RM3,999" model="Yamaha LC135 · harga bajet" left={90} top={TOP} fontSize={150} />
  ) }),

  // jackpot price — STRESS
  fixed(gfx(1.1, 5.6, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["LC135 harga bajet", "RM3,999 je!"]} top={TOP - 40} left={90} />)),
  L(5.9, 12.4, ["Tinggal sebiji", "Tahun 2018 / 2019"], 0),
  L(13.6, 17.4, ["Boleh test dulu ✅"]),
  L(17.8, 21.95, ["📍 Wisma Mazra", "Sungai Petani"], 0),
  L(32.3, 34.75, ["Condition tip top ✅"]),
  L(34.8, 37.6, ["Engine tak ada masalah ✅"]),
  L(37.7, 40.3, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(1.15, "impact", 0.4)];

export const lcBajet: Project = {
  id: "LcBajet",
  media: { video: "v30/source.mp4", voice: "v30/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(1.15)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
