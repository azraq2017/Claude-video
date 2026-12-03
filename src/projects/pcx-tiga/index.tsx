import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 29 — 19 Motor Trading, 3× Honda PCX (prices read off the tags: blue RM4,999→RM4,550,
 * red RM5,999→RM5,300, white RM6,999→RM6,500 OTR). Mostly voice-over walk, faces rarely on screen.
 * USER RULE: never cut mid-sentence / mid-word — every cut sits in measured silence, each clip
 * re-transcribed in isolation. MINIMAL STYLE, no subtitles, 19MTR outro.
 * Stress hits: price cut (promo) and trade-in.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl, face } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const under = (t: number, h = 260) => {
  let bottom = 0;
  for (let k = t - 0.5; k <= t + 2.5; k += 0.2) {
    const b = face.faceAt(k);
    bottom = Math.max(bottom, (b.y + b.h + 0.04) * 1920);
  }
  return Math.round(Math.min(1440 - h, Math.max(900, bottom + 30)));
};
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={under(from)} left={90} badge={badge} />));
const P = (from: number, to: number, price: string, model?: string) =>
  fixed(gfx(from, to, 0, (d) => <PricePop dur={d} price={price} model={model} left={90} top={under(from, 230)} fontSize={150} />));

const GRAPHICS: Gfx[] = [
  // Hook: model + price up front
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price="RM4,550" model="Honda PCX · sekali OTR" left={90} top={under(21.0, 230)} fontSize={150} />
  ) }),

  L(0.5, 4.3, ["Honda PCX", "3 biji ada sekarang"], 0),
  L(8.75, 14.4, ["Putih · Merah hati · Biru"]),
  L(14.98, 17.5, ["Condition dah cantik ✅"]),
  L(18.5, 20.6, ["Harga hari ni 👇"]),
  // price cut — STRESS
  fixed(gfx(21.1, 24.0, 0, (d) => <StressHit dur={d} kind="promo" lines={["Harga dah turun!", "Sekali OTR"]} top={under(21.1, 280)} left={90} />)),
  P(24.05, 25.7, "RM4,550", "PCX biru · dulu RM4,999"),
  P(25.8, 29.7, "RM5,300", "PCX merah · RM250 kita belanja"),
  P(29.95, 33.4, "RM6,500", "PCX putih · dulu RM6,999"),
  // trade-in — STRESS
  fixed(gfx(36.9, 40.85, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Motor lama / rosak?", "Kita terima"]} top={under(36.9, 280)} left={90} />)),
  L(42.9, 46.3, ["Yang putih", "paling cantik ✨"], 1),
  L(48.75, 53.1, ["Semua dah restore ✅"]),
  L(55.0, 59.2, ["Tinggal test je", "Siapa cepat dia dapat ⚡"], 1),
  L(62.0, 72.9, ["Ada lagi:", "Vario · Avantiz · NVX · ADV"], 1),
  L(74.1, 82.7, ["📍 19 Motor Trading", "Sebelah traffic light", "Taman Cendana"], 0),
  L(84.4, 89.6, ["Google:", "19 Motor Trading"], 1),
  L(94.7, 99.3, ["Trade-in motor lama / rosak ✅", "Boleh test dulu"]),
  L(99.4, 105.5, ["EX5 · LC · Y15", "Future · Lagenda"], 0),
  L(105.65, 108.8, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "cash", vol: 0.4 }, s(21.15, "cash", 0.45), s(36.95, "impact", 0.4)];

export const pcxTiga: Project = {
  id: "PcxTiga",
  media: { video: "v29/source.mp4", voice: "v29/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(21.15), F(36.95)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
