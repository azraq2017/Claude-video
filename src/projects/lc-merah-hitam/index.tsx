import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 37 — 19 Motor Trading, LC135 restore (cover set merah hitam) let go RM5,500. Voice-over, no face.
 * Hook = "yang ni kita nak let go, harga RM5,500"; the plate read-out ("PLH 3488") before it is dropped.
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
    <PricePop dur={d} price="RM5,500" model="Yamaha LC135 · restore" left={90} top={TOP} fontSize={150} />
  ) }),

  L(7.4, 11.6, ["Dah restore ✅", "The best condition"], 1),
  L(12.1, 15.6, ["Cover set baru", "Merah hitam 🔴⚫"], 1),
  L(17.3, 23.5, ["Jom tengok keliling 👀"]),
  L(26.4, 34.3, ["📍 Wisma Mazra, Sungai Petani", "Boleh walk-in"], 1),
  L(34.3, 40.9, ["Postage seluruh Malaysia 🚚", "DM kami · link di bio"], 0),
  L(41.5, 46.7, ["Keadaan tip-top", "Boleh test dulu ✅"], 1),
  fixed(gfx(46.8, 51.5, 0, (d) => <PricePop dur={d} price="RM5,500" model="Yamaha LC135" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(49.95, "cash", 0.35)];

export const lcMerahHitam: Project = {
  id: "LcMerahHitam",
  media: { video: "v37/source.mp4", voice: "v37/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(2.7)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
