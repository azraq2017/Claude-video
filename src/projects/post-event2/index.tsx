import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 27 — 19 Motor Trading post-event #2 (Yamaha Sukan RM2,600 OTR, Spacy, NVX/Vario, LC).
 * USER RULE: never cut mid-sentence / mid-word. EDL built with scripts/sentence_edl.py:
 * cuts only at sentence ends AND inside measured silence (sentences that run straight into
 * the next one are kept together). MINIMAL STYLE, no subtitles (not requested), 19MTR outro.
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
    <PricePop dur={d} price="RM2,600" model="Yamaha Sukan · sekali OTR" left={90} top={under(12.0, 230)} fontSize={150} />
  ) }),

  L(0.6, 3.4, ["Yamaha Sukan", "(Sport CDI)"], 0),
  L(3.56, 5.98, ["2 biji", "Merah & biru"], 1),
  L(6.08, 8.28, ["Dua-dua dah restore ✅"]),
  P(12.42, 14.84, "RM2,600", "Sekali OTR"),
  L(14.9, 17.78, ["Tak payah tambah", "RM250 lagi ✅"], 1),
  // price cut — STRESS
  fixed(gfx(19.66, 22.86, 0, (d) => <StressHit dur={d} kind="promo" lines={["Harga dah dipotong!", "Lock terus"]} top={under(19.66, 280)} left={90} />)),
  L(23.06, 26.46, ["Plat PCY · PBS"]),
  L(27.44, 32.94, ["Engine dalam & luar", "Cover set baru · cat baru"], 0),
  L(35.86, 37.62, ["Bawa pergi masjid", "memang ngam 🕌"], 1),
  P(42.32, 46.94, "RM2,500", "Nouvo LC · Honda Spacy"),
  P(52.0, 54.14, "RM2,500", "Skuter bajet"),
  L(58.62, 63.84, ["Nak besar sikit?", "NVX · Vario"], 1),
  L(66.72, 69.06, ["Boleh tukar nama ✅"]),
  L(69.42, 71.1, ["LC tinggal sikit je"], 0),
  // trade-in — STRESS
  fixed(gfx(77.94, 84.66, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Motor rosak / lama?", "Bawa je, boleh tolak"]} top={under(77.94, 280)} left={90} />)),
  L(89.6, 96.24, ["📍 Wisma Mazra", "Sungai Petani", "Cuti hari Rabu sahaja"], 1),
  L(96.34, 101.28, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [s(19.7, "cash", 0.45), s(78.0, "impact", 0.4)];

export const postEvent2: Project = {
  id: "PostEvent2",
  media: { video: "v27/source.mp4", voice: "v27/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(19.7), F(78.0)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
