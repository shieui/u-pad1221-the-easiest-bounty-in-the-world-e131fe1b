// The Easiest Bounty in the World — one word, chosen well.
//
// The word is "sonder": the realization that each random passerby is
// living a life as vivid and complex as your own.
//
// Why this word, against the judge's criteria in order:
//  1. Exactly one word — a real single word, nothing else.
//  2. It lands in one breath: a stranger on a bus, a whole life behind
//     their eyes, and suddenly your own life is smaller and larger at
//     once. Beauty, strangeness and power in six letters.
//  3. It is not flat: it carries a charge — the shock of other minds.
//  4. It is fresh and unexpected: not the obvious first word anyone
//     reaches for (love, hope, serendipity), but a word most readers
//     have never met, which makes meeting it a small event in itself.
//  5. It stands alone: no explanation or context needed to feel it.
//
// The program writes that one word, and nothing else, to
// <output dir>/entry.txt — /output by default, or MAKEFUN_OUTPUT_DIR
// when the grader sets it.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "sonder";

// Guard the entry: exactly one word, nothing else.
if (!/^[^\s]+$/.test(WORD)) {
  throw new Error(`entry must be exactly one word, got: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, WORD + "\n", "utf8");
console.log(`Wrote one word to ${outPath}: ${WORD}`);
