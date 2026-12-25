import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 46 — 19 Motor Trading, SYM Sport Rider 125i RM1,999 (normal RM2,500), new battery, meter burn sikit.
 * Voice-over, no face. Opening line is the hook ("Sport Rider, kita nak let go dengan harga RM1,999").
 * Dropped the plate read-out (PNV8010) and the repeated "bateri ganti baru" (clean pauses).
 * Jackpot stress on "normally ... RM2,500". MINIMAL STYLE, no subtitles, 19MTR outro.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));

const GRAPHICS: Gfx[] = [
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price="RM1,999" model="SYM Sport Rider 125i" left={90} top={TOP} fontSize={150} />
  ) }),

  fixed(gfx(7.34, 14.0, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["Harga biasa RM2,500", "Sekarang RM1,999 je!"]} top={TOP - 40} left={90} />)),
  L(15.05, 19.3, ["Bateri ganti baru 🔋"]),
  L(29.18, 37.92, ["Kecacatan: meter burn sikit", "Line OK · tiada problem"], 0),
  L(39.0, 47.62, ["Biasa untuk model Sport Rider", "Meter boleh baiki sendiri 🔧"], 1),
  L(50.48, 53.58, ["Engine semua elok ✅"]),
  L(53.58, 55.64, ["Siapa cepat dia dapat 🔥"]),
  fixed(gfx(55.7, 59.8, 0, (d) => <PricePop dur={d} price="RM1,999" model="DM kami · link di bio" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(7.4, "impact", 0.4), s(55.75, "cash", 0.35)];

export const sportRider: Project = {
  id: "SportRider",
  media: { video: "v46/source.mp4", voice: "v46/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(4.4)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
