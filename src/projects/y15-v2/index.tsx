import React from "react";
import { PricePop, QuoteLabel } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 44 — 19 Motor Trading, Yamaha Y15ZR V2 2023 RM5,999 (aksesori purple). Voice-over, no face.
 * Hook = "yang ni kita nak let go dengan harga RM5,999 sahaja". Dropped the plate read-out after the model name.
 * No owner details from the registration document are used anywhere.
 * MINIMAL STYLE, no subtitles, 19MTR outro. No stress hit (no trade-in / jackpot / promo).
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
    <PricePop dur={d} price="RM5,999" model="Yamaha Y15ZR V2 · 2023" left={90} top={TOP} fontSize={150} />
  ) }),

  L(0.1, 3.55, ["Barang baik ✅", "Y15ZR V2"], 1),
  L(6.66, 10.9, ["Tahun 2023"]),
  L(11.4, 14.55, ["Sangat-sangat tip-top 👍"]),
  L(22.2, 24.1, ["Siapa cepat dia dapat 🔥"]),
  L(24.12, 30.44, ["Rantai purple 💜", "Engine standard ✅"], 0),
  L(31.76, 36.3, ["Brake purple 💜"]),
  L(36.32, 40.16, ["Cover set cantik"]),
  L(41.24, 46.54, ["Meter dalam keadaan baik ✅"]),
  L(48.78, 52.3, ["First come first serve"]),
  L(53.08, 58.8, ["Tak perlu buat apa-apa", "Terus bawa balik · tukar nama"], 1),
  L(59.9, 70.2, ["📍 Sebelah Super Ceramic & Petron", "Kedai warna hijau · Taman Keladi"]),
  fixed(gfx(70.3, 72.4, 0, (d) => <PricePop dur={d} price="RM5,999" model="DM kami · link di bio" left={90} top={TOP} fontSize={150} />)),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(70.35, "cash", 0.35)];

export const y15V2: Project = {
  id: "Y15V2",
  media: { video: "v44/source.mp4", voice: "v44/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(17.8)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
