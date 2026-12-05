// news-image-20261205 — entry program.
//
// Takes the front-page image stored next to this file and hands it to the
// grader: after a few sanity checks it is copied unchanged to
// /output/entry.png. The program never touches the network, only reads the
// one file it ships with, and always produces the same bytes, so running it
// twice gives the same result twice. Plain Node 22, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// What the bounty allows for the picture.
const LIMITS = {
  maxBytes: 1024 * 1024, // 1 MiB
  maxSide: 1024, // pixels, either side
};

// Where the picture goes.
const OUT_DIR = "/output";
const OUT_NAME = "entry.png";

// The eight bytes every PNG starts with.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function abort(reason) {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

// Pull width and height out of the IHDR chunk. They sit as big-endian
// 32-bit numbers at byte offsets 16 and 20 of any PNG file.
function pngSize(buf) {
  if (buf.length < 24) abort("file too short to hold a PNG header");
  if (!buf.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
    abort("not a PNG file (bad magic bytes)");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function main() {
  const folder = dirname(fileURLToPath(import.meta.url));
  const image = readFileSync(join(folder, OUT_NAME));

  if (image.length === 0) abort("image is empty");
  if (image.length > LIMITS.maxBytes) {
    abort(`image is ${image.length} bytes, over the ${LIMITS.maxBytes} limit`);
  }

  const { width, height } = pngSize(image);
  for (const [name, value] of [
    ["width", width],
    ["height", height],
  ]) {
    if (value <= 0 || value > LIMITS.maxSide) {
      abort(`${name} of ${value}px is outside 1..${LIMITS.maxSide}`);
    }
  }

  mkdirSync(OUT_DIR, { recursive: true });
  const target = join(OUT_DIR, OUT_NAME);
  writeFileSync(target, image);
  console.log(`entry ready: ${target} (${width}x${height}, ${image.length} bytes)`);
}

main();
