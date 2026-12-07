import React from "react";
import { PricePop, QuoteLabel, StressHit } from "../../components/Minimal";
import { createBase, Gfx, Project, Sfx } from "../../project";
import edl from "./edl.json";
import words from "./words.json";
import faces from "./faces.json";

/**
 * Video 33 — 19 Motor Trading, Yamaha LC135 RM3,900 + trade-in value talk (more than RM2K,
 * near RM3K for a clean bike) + restored LC stock, Solariz. Voice-over walk, no face.
 * USER RULE: never cut mid-sentence / mid-word — cuts in measured silence, each clip
 * re-transcribed in isolation. MINIMAL STYLE, no subtitles, 19MTR outro. Stress: trade-in.
 */
const base = createBase({ clips: edl, faces: faces as number[][], words, keywords: [] });
const { F, gfx, s, tl } = base;

const HOOK_END = tl.placed[0].from + tl.placed[0].frames;
const TOP = 960;
const fixed = (g: Gfx): Gfx => ({ ...g, place: "fixed" });
const L = (from: number, to: number, lines: string[], highlight?: number, badge = true) =>
  fixed(gfx(from, to, 0, (d) => <QuoteLabel dur={d} lines={lines} highlight={highlight} top={TOP} left={90} badge={badge} />));

const GRAPHICS: Gfx[] = [
  // Hook: the trade-in promise
  fixed({ from: 0, dur: HOOK_END, height: 0, render: (d) => (
    <StressHit dur={d} kind="trade-in" lines={["Motor cantik elok?", "Dekat RM3K pun ada!"]} top={TOP - 40} left={90} />
  ) }),

  fixed(gfx(0.05, 5.5, 0, (d) => <PricePop dur={d} price="RM3,900" model="Yamaha LC135" left={90} top={TOP} fontSize={150} />)),
  L(10.75, 12.5, ["Dekat? Boleh test dulu ✅"]),
  // trade-in — STRESS
  fixed(gfx(12.55, 17.45, 0, (d) => <StressHit dur={d} kind="trade-in" lines={["Motor kapcai / lama?", "Boleh trade-in"]} top={TOP - 40} left={90} />)),
  L(20.8, 23.3, ["Dekat? Test dulu ✅"]),
  L(23.4, 25.9, ["Motor ni memang cantik ✨"]),
  L(39.25, 46.6, ["Trade-in kita bagi", "lebih dari RM2K ✅"], 1),
  L(47.7, 52.9, ["Motor cantik elok?", "Dekat RM3K pun ada 🔥"], 1),
  L(52.95, 56.25, ["Boleh test & trade-in ✅"]),
  L(56.35, 60.4, ["Banyak LC cantik", "ready stock"], 0),
  L(65.85, 71.5, ["Siap restore", "memang cantik ✅"], 0),
  L(71.6, 79.15, ["Stock banyak kat dalam", "Jangan risau 👍"]),
  L(80.15, 91.25, ["Restore dalam & luar", "Macam motor baru ✨"], 1),
  L(93.05, 97.5, ["Banyak lagi", "siap restore"], 1),
  L(97.6, 101.45, ["DM kita", "Lokasi & no. phone di bio"], 0, false),
  L(103.15, 107.0, ["Google:", "19 Motor Trading"], 1),
  L(107.1, 108.95, ["Solariz pun ada"]),
  L(109.0, 114.9, ["Kebanyakan motor", "dah restore cantik ✅"], 1),
  L(114.95, 118.55, ["Nak trade-in? DM kita", "Lokasi & no. phone di bio"], 0, false),
];

const SFX: Sfx[] = [{ frame: 1, name: "impact", vol: 0.4 }, s(0.1, "cash", 0.35), s(12.6, "impact", 0.4)];

export const lc3900: Project = {
  id: "Lc3900",
  media: { video: "v33/source.mp4", voice: "v33/voice.m4a", music: "music/funky_chunk.mp3" },
  tl,
  face: base.face,
  captions: base.captions,
  speech: base.speech,
  graphics: GRAPHICS,
  sfx: SFX,
  flashCuts: [],
  captionMode: "none",
  plain: true,
  punches: [1, F(12.6)],
  musicLevels: { underVoice: 0.07, open: 0.2 },
  outro: true,
};
