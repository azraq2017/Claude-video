import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 47 — 19 Motor Trading, Honda RS150R V2 Repsol RM2,700, mileage 72,000 km, no kick start (starter OK).
 * Voice-over, no face. Hook = "yang ni kita nak let go harga RM2,700 sahaja". Dropped the plate read-out (VEY4790),
 * a repeated "RM2,700" and the doubled "RSV2". No stress hit (no trade-in / jackpot / promo).
 * MINIMAL STYLE, no subtitles, 19MTR outro.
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
    <PricePop dur={d} price="RM2,700" model="Honda RS150R V2 · Repsol" left={90} top={TOP} fontSize={150} />
  ) }),

  L(0.0, 1.45, ["Honda RS150R V2"]),
  L(17.92, 21.5, ["Keadaan baik ✅"]),
  L(22.96, 29.2, ["Mileage 72,000 km"]),
  L(32.08, 35.5, ["RM2,700 sahaja"]),
  L(35.5, 39.08, ["Sebiji sahaja 🔥"]),
  L(41.72, 44.8, ["Minat? DM kami · Link di bio"]),
  fixed(gfx(44.8, 50.4, 0, (d) => <PricePop dur={d} price="RM2,700" model="Siapa cepat dia dapat" left={90} top={TOP} fontSize={150} />)),
  L(53.1, 63.2, ["Tiada kick start · guna starter", "Starter berfungsi baik ✅"], 1),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(44.85, "cash", 0.35)];

export const rsV2: Project = {
  id: "RsV2",
  media: { video: "v47/source.mp4", voice: "v47/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(6.0)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
