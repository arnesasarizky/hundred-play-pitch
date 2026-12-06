// The Hundred-Play Pitch Jam — entry program.
// Writes a four-line original game pitch to /output/entry.txt:
// Name, Hook (one sentence), Core loop (first 30 seconds), Why replay.
// Gate: 1-800 characters, <= 120 words, exactly 4 non-empty lines.
import { mkdirSync, writeFileSync } from "node:fs";

// Four lines exactly: Name / Hook / Core loop / Why replay. The judge
// reads the lines in order, so the shape of the pitch is part of the entry.
const LINES = [
  "PAPER LANTERN POST",
  "You run the only post office on a flooding river, sorting letters by lantern-light while the water rises one plank an hour.",
  "In the first thirty seconds you grab three letters, match each to a house on the far bank, and launch a lantern before the current drags it under.",
  "Every night re-deals the river — new bends, new current, 3 of 12 storm cards — and every 5 delivered letters unlocks a lantern colour that flies further, so run 100 has a river and a toolkit run 1 never saw.",
];

const text = LINES.join("\n");
const words = text.split(/\s+/).filter(Boolean).length;
if (text.length < 1 || text.length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${text.length}`);
}
if (words > 120) {
  throw new Error(`entry must be <= 120 words, got ${words}`);
}
if (LINES.some((l) => l.trim().length === 0)) {
  throw new Error("each of the four lines must be non-empty");
}
// The hook (line 2) must be exactly one sentence: one period, at the end.
const hookSentences = (LINES[1].match(/\./g) || []).length;
if (hookSentences !== 1 || !LINES[1].trimEnd().endsWith(".")) {
  throw new Error("the hook must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars, ${words} words, 4 lines)`);
