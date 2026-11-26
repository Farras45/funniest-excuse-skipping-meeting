// Entry for make.fun bounty:
// u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
// "The Funniest Excuse for Skipping a Meeting"
//
// Three beats, per the winner playbook:
//   1. concrete scene — the project died in March
//   2. escalation — the Tuesday invite never died, skipped again today
//   3. punch — the skipper is the only attendee, and also the host
// The line is assembled from its beats, validated against the 200-char
// gate, then written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: string[] = [
  "The project died in March, but the Tuesday invite never did,",
  "so I skipped it again today.",
  "I am the only attendee. I am also the host.",
];

function buildLine(beats: string[]): string {
  if (beats.length === 0) {
    throw new Error("at least one beat is required");
  }
  for (const beat of beats) {
    if (beat.trim().length === 0) {
      throw new Error("each beat must be non-empty");
    }
  }
  return beats.join(" ");
}

function checkLine(line: string): void {
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(outDir: string, line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > 200) {
    throw new Error(`entry must be at most 200 chars, got ${line.length}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const line = buildLine(BEATS);
checkLine(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outDir, line);
