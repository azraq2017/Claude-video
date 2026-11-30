import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 26 — 19 Motor Trading: post-event recap (event clearance 4 hari dah tamat).
 * MINIMAL STYLE (house default), no subtitles (not requested), 19MTR outro.
 * Hook: "nak dekat 100 biji kita jual dalam masa event". Stress hits only on the
 * promo (harga event + postage for people far away) and the trade-in line.
 * Labels are placed under the speaker's face (face track) inside the safe zone.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl, face } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;

/** Top (px) just under the face around source time t, inside the safe zone. */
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

const GRAPHICS: Gfx[] = [
  // Hook
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <PricePop dur={d} price={"±100 BIJI"} model="Terjual masa event 4 hari" left={90} top={under(135.6, 230)} fontSize={150} />
  ) }),

  L(2.12, 9.3, ["Event clearance", "stock 4 hari", "Dah tamat ✅"], 2),
  L(9.82, 15.56, ["4 khemah →", "tinggal 1 khemah lebih"], 1),
  L(16.2, 19.2, ["Sambutan", "sangat hangat 🔥"], 1),
  L(30.12, 35.85, ["Semua ni", "dah ada orang booking"], 1),
  L(38.24, 40.25, ["LC pun dah booking"]),
  L(45.94, 49.5, ["EX5 · Lagenda", "dah booking"]),
  L(68.58, 73.6, ["Yang tinggal:", "motor kat sini je"], 1),
  L(75.3, 77.65, ["Harga dah", "kembali normal"]),
  L(88.36, 95.4, ["Maaf tak sempat", "reply WhatsApp 🙏"], 1),
  // promo for people far away — STRESS
  fixed(gfx(100.28, 105.9, 0, (d) => <StressHit dur={d} kind="promo" lines={["Orang jauh?", "Harga event + postage"]} top={under(100.28, 280)} left={90} />)),
  L(128.0, 130.95, ["Sekali OTR", "Insurans + roadtax"], 0),
  L(150.7, 158.35, ["Datang lepas event?", "Harga boleh kautim"], 1),
  // trade-in — STRESS
  fixed(gfx(159.6, 164.6, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Motor rosak?", "Boleh trade-in"]} top={under(159.6, 280)} left={90} />)),
  L(173.42, 178.1, ["Lokasi & no. phone", "di bio", "Cuti hari Rabu sahaja"], 2),
  L(178.76, 183.95, ["📍 Wisma Mazra", "Sungai Petani", "Google: 19 Motor Trading"], 2, false),
];

// Sounds only on the stress hits.
const SFX: Sfx[] = [s(100.32, "cash", 0.45), s(159.65, "impact", 0.4)];

export const postEvent: Project = {
  id: "PostEvent",
  media: { video: "v26/source.mp4", voice: "v26/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [F(100.32), F(159.65)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
