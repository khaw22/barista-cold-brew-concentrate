// The 3-Minute Barista Cold Brew Concentrate Formula — a make.fun program/v1 entry.
//
// The whole program is a line writer: it writes one home cold brew
// concentrate recipe to /output/entry.txt, exactly as the harness
// contract requires (UTF-8 text, 1-180 characters, no trailing newline
// so the byte count stays tight for the tie-break).
//
// The recipe, written for a specialty roaster judge who thinks in grams,
// ratios and steep hours: a 1:6 concentrate (100g coffee to 600g water),
// a coarse grind cued against raw sugar so a beginner can match it by
// eye, an 18-hour fridge steep, and a 1:1 dilution to serve. The pro
// secret is two small moves with one job — stir in 1g of salt, which
// suppresses bitterness, and never squeeze the grounds when straining,
// which keeps bitter fines out of the cup. Every number is exact, the
// steps run in brew order, and nothing is left to feel.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

const LINE =
  "100g coffee, coarse like raw sugar, +600g cold water (1:6). Stir 10 seconds, steep 18h in fridge, strain, never squeeze. Stir in 1g salt: no bitterness. Dilute 1:1 to serve.";

// Second-pass hardening: validate the line against the harness gate
// (UTF-8 text, 1-180 characters, not only white space) and against the
// brief's five required parts — exact grams of coffee and water, a grind
// cue, a steep time, a dilution ratio, and the bitterness secret — so a
// future edit to LINE fails loudly here instead of at grading. The line
// itself is unchanged; the output stays byte-identical.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry line must be 1-180 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not carry leading or trailing white space");
  }
  const required: Array<[RegExp, string]> = [
    [/\d+g coffee/, "exact grams of coffee"],
    [/\d+g cold water/, "exact grams of water"],
    [/coarse/, "grind cue"],
    [/steep \d+h/, "steep time"],
    [/Dilute \d+:\d+/, "dilution ratio"],
    [/\d+g salt/, "bitterness secret (salt)"],
    [/never squeeze/, "bitterness secret (never squeeze)"],
  ];
  for (const [pattern, part] of required) {
    if (!pattern.test(line)) {
      throw new Error(`entry line is missing the ${part}`);
    }
  }
}

assertGate(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
