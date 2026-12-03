import React from "react";
import { QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 28 — 19 Motor Trading "motor busuk pun boleh trade-in" (showroom walk, outside stock all sold).
 * USER RULE: never cut mid-sentence / mid-word — every cut sits in measured silence and each clip
 * was re-transcribed in isolation to confirm it starts and ends on a complete sentence.
 * MINIMAL STYLE, no subtitles (not requested), 19MTR outro. Stress hits: trade-in only (the topic).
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
const T = (from: number, to: number, lines: string[]) =>
  fixed(gfx(from, to, 0, (d) => <StressHit dur={d} kind="trade-in" lines={lines} top={under(from, 280)} left={90} />));

const GRAPHICS: Gfx[] = [
  // Hook — the topic up front, as a trade-in stress beat
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <StressHit dur={d} kind="trade-in" lines={["Motor busuk pun", "kita ambil!"]} top={under(60.0, 280)} left={90} />
  ) }),

  L(1.58, 5.9, ["Motor luar ni", "semua dah SOLD ✅"], 1),
  L(8.3, 11.3, ["7 biji · dah sold"]),
  L(14.38, 16.4, ["Tunggu owner ambil je"]),
  L(30.04, 33.8, ["Cari motor", "second hand?"], 1),
  T(33.9, 40.0, ["Motor lama / rosak?", "Tukar dengan yang elok"]),
  L(40.2, 46.6, ["EX5 Dream", "Cantik · elok"], 0),
  L(48.4, 52.3, ["Tak kisah jenama"]),
  L(52.4, 55.4, ["Modenas · SYM · Demak", "Semua kita ambil ✅"], 1),
  L(55.6, 58.8, ["Customer tolak", "motor buruk"], 1),
  L(59.6, 64.2, ["Motor busuk?", "Boleh ambil juga ✅"], 1),
  L(80.6, 85.9, ["Motor hot 🔥", "tapi engine rosak"], 1),
  L(86.4, 90.0, ["Tetap boleh trade-in ✅"]),
  L(99.9, 105.5, ["Motor buruk?", "Kita takkan jual"], 1),
  L(105.9, 109.6, ["Motor kita cantik", "Siap restore ✅"], 1),
  L(110.0, 117.7, ["Condition busuk?", "Boleh trade-in sini ✅"], 1),
  L(136.6, 143.1, ["Malas nak repair?", "Bawa je ke sini"], 1),
  T(145.6, 151.4, ["Tukar ke Vario", "LC · Y15 pun boleh"]),
  L(159.0, 165.8, ["Google:", "19 Motor Trading"], 1),
  L(166.1, 170.4, ["Jauh? Boleh pos", "keluar kawasan 🚚"], 1),
  L(170.5, 173.5, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "impact", vol: 0.4 }, s(34.0, "impact", 0.35), s(145.7, "cash", 0.4)];

export const tradeInBusuk: Project = {
  id: "TradeInBusuk",
  media: { video: "v28/source.mp4", voice: "v28/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [1, F(34.0), F(145.7)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
