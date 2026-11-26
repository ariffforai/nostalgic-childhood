import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One sentence, at most 280 characters: a childhood memory that makes the
// judge feel nostalgic. Concrete place, time and sensation; small honest
// detail; a quiet ending image that lingers.
const ENTRY =
  "Every evening at six, my grandmother called me in from the road by clapping twice, and I ran barefoot over warm tar, past the smell of frying onions, to where she waited on the steps with a glass of iced Milo already sweating in her hand.";

const MAX_CHARS = 280;
const MAX_BYTES = 280; // tie-break is on bytes, so cap bytes explicitly too

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-280 characters.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`);
}

// Gate: pure ASCII (bytes equal characters, which matters for the tie-break).
if (!/^[\x20-\x7E]+$/.test(ENTRY)) {
  fail("entry is not pure ASCII");
}

// Gate: byte length, the tie-break unit — smaller text wins an exact tie.
const byteLength = Buffer.byteLength(ENTRY, "utf8");
if (byteLength > MAX_BYTES) {
  fail(`entry is ${byteLength} bytes, must be at most ${MAX_BYTES}`);
}

// Gate: a single line, no trailing newline, no double spaces.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (/\s{2,}/.test(ENTRY)) {
  fail("entry contains double spaces");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry has leading or trailing whitespace");
}

// Gate: exactly one sentence, ending with a single full stop.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  fail("entry must be exactly one sentence ending with a full stop");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back round-trip verification: the file must be byte-identical to the
// literal above.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  fail("round-trip mismatch: /output/entry.txt differs from the entry literal");
}

console.log(`chars: ${ENTRY.length}`);
console.log(`bytes: ${byteLength}`);
console.log(`chars == bytes: ${ENTRY.length === byteLength} (pure ASCII)`);
console.log("entry written to /output/entry.txt and verified byte-identical");
