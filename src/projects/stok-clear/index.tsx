import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 35 — 19 Motor Trading, stok lepas event, clear sebelum hujung tahun. Voice-over walk, no face.
 * Prices as spoken; matched against the paper tags in frame (Dash, EX5 Kambing read off tags only).
 * Cut: the wrong-price Suzuki tag part ("harga silap") and the unclear LC "2-3 biji" bit.
 * "VCF 6888" is the SM Sport's plate, not a price. MINIMAL STYLE, no subtitles, 19MTR outro.
 * Stress hit: promotion (year-end clearance) on the hook.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));
const P = (from: number, to: number, price: string, model: string) =>
  fixed(gfx(from, to, 0, (d) => <PricePop dur={d} price={price} model={model} left={90} top={TOP} fontSize={150} />));

const GRAPHICS: Gfx[] = [
  // Hook — promotion STRESS
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <StressHit dur={d} kind="promo" lines={["Clear stok", "sebelum hujung tahun!"]} top={TOP - 40} left={90} />
  ) }),

  L(0.3, 9.7, ["Stok lepas event", "Harga spesial 🔥"], 1),
  P(12.5, 18.0, "RM3,500", "Yamaha LC135"),
  P(19.3, 23.55, "RM1,800", "SM Sport"),
  P(34.4, 38.25, "RM4,800", "LC135 5S"),
  P(44.2, 47.35, "RM3,400", "EX5 Kambing"),
  P(48.1, 51.1, "RM4,800", "Vario 150 Repsol"),
  P(53.5, 58.5, "RM3,000++", "Yamaha Lagenda"),
  P(58.56, 61.1, "RM3,500", "Honda Dash"),
  P(61.14, 65.9, "RM7,400", "Yamaha MT-15"),
  P(66.5, 69.9, "RM5,400", "Honda PCX"),
  P(74.5, 78.1, "RM2,999", "Yamaha Ego S"),
  L(78.16, 82.9, ["Honda Beat"]),
  L(82.96, 85.5, ["Honda RS150 V3"]),
  L(85.6, 89.25, ["Stok terhad ⏳"]),
  L(96.6, 101.9, ["Berminat? Terus datang 📍", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [
  { frame: 1, name: "impact", vol: 0.4 },
  ...[12.6, 19.4, 34.5, 44.3, 48.2, 53.6, 61.2, 66.6, 74.6].map((t) => s(t, "cash", 0.3)),
];

export const stokClear: Project = {
  id: "StokClear",
  media: { video: "v35/source.mp4", voice: "v35/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(110.7)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
