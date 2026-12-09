// makefun-wifi-password — writes the one-line Wi-Fi password punchline.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt and prints the punchline.
// --check: regenerates the punchline in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "The Wi-Fi password is on a sticky note under the router, and the router's password is on a sticky note under the Wi-Fi password.";

// The grader runs the program from a read-only working directory (/), with a
// writable output folder in MAKEFUN_OUTPUT_DIR. Write there when it is set so
// the run completes; locally (no env var) keep writing to the current folder.
const OUT_PATH = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "line.txt")
  : "line.txt";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync(OUT_PATH)) {
      console.log(`MISSING: ${OUT_PATH} not found`);
      process.exit(1);
    }
    const onDisk = readFileSync(OUT_PATH, "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const chars = LINE.length;
      const lines = LINE.split("\n").length;
      console.log(`OK: ${OUT_PATH} matches (${lines} line, ${chars} chars, sha256 ${hash})`);
      process.exit(lines === 1 ? 0 : 1);
    } else {
      console.log(`MISMATCH: ${OUT_PATH} differs from generated line`);
      process.exit(1);
    }
  }
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
