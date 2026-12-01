// Release Notes From Real Life — make.fun entry.
// One brutally honest changelog line for an everyday habit:
// rehearsing a lost argument in the shower, 14 times, still lost in 2019.
import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "v2.4.1 — Fixed: shower argument rehearsed 14 times. Known issue: still lost in 2019.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 160;

function main(): void {
  // Gate: 1-160 characters, not only whitespace, exactly as the sealed scorer checks.
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Single line only: the gate reads one text, and a stray newline would
  // change what the judge sees.
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry must be a single line with no newline characters");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  // Clear only the CONTENTS of /output — never remove the directory itself.
  for (const entry of readdirSync(OUT_DIR)) {
    rmSync(`${OUT_DIR}/${entry}`, { recursive: true, force: true });
  }

  // Write the line EXACTLY — no trailing newline.
  writeFileSync(OUT_FILE, LINE, "utf8");

  // Read it back and refuse to finish unless it matches byte for byte.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: /output/entry.txt differs from the entry line");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verification failed: byte length mismatch on /output/entry.txt");
  }
  console.log(
    `wrote ${[...written].length} chars (${Buffer.byteLength(written, "utf8")} bytes) to ${OUT_FILE}`,
  );
}

main();
