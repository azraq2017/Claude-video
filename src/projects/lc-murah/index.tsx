import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 45 — 19 Motor Trading, LC135 2012/2013 RM3,500 (normal RM3,999) with box. Voice-over, no face.
 * Hook = "yang ni kita nak let go harga murah-murah sahaja, RM3,500". Dropped the repeated "RM3,500" and the
 * plate read-out (AJL4787), both in clean pauses. Jackpot stress on "normally RM3,999 ... RM3,500 sahaja".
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
    <PricePop dur={d} price="RM3,500" model="Yamaha LC135 · 2012/2013" left={90} top={TOP} fontSize={150} />
  ) }),

  L(1.7, 6.9, ["Yamaha LC135", "Tahun 2012 / 2013"], 1),
  L(20.34, 22.7, ["Siapa cepat dia dapat 🔥"]),
  fixed(gfx(23.1, 33.6, 0, (d) => <StressHit dur={d} kind="jackpot" lines={["Harga biasa RM3,999", "Khas viewer: RM3,500!"]} top={TOP - 40} left={90} />)),
  L(34.5, 38.84, ["Cover set cantik", "Engine masih elok ✅"], 1),
  L(40.86, 45.16, ["Meter OK · keadaan baik ✅"]),
  L(45.16, 47.3, ["Siap dengan box 📦"]),
  L(47.3, 51.38, ["Minat? DM kami · Link di bio"]),
  fixed(gfx(52.32, 59.4, 0, (d) => <PricePop dur={d} price="RM3,500" model="Sebiji sahaja · cepat!" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(23.15, "impact", 0.4), s(52.4, "cash", 0.35)];

export const lcMurah: Project = {
  id: "LcMurah",
  media: { video: "v45/source.mp4", voice: "v45/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(11.0)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
