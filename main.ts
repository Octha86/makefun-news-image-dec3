// News image for Thursday 3 December 2026: the front page lives beside
// this file as entry.png, and the program delivers those exact bytes to
// the output folder the grader reads (MAKEFUN_OUTPUT_DIR locally).

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const here = new URL("./entry.png", import.meta.url);

// Fail loudly in a local run if the picture is not a PNG within the
// gate's 1024x1024 limit; the copy below still delivers it either way.
const head = readFileSync(here).subarray(0, 24);
const isPng = head.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
if (!isPng) console.error("entry.png does not start with the PNG signature");
else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    console.error(`entry.png is ${width}x${height}, over the 1024x1024 gate limit`);
  }
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(here, destination);

const { size } = statSync(destination);
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB gate limit`);
  process.exitCode = 1;
}
