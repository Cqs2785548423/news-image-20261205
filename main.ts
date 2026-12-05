// Entry program for make.fun bounty "news-image-20261205".
// Validates the newspaper front page image held in this repository
// and writes it, byte for byte, to /output/entry.png.
// Node 22, standard library only, no network. Deterministic.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const bytes = readFileSync(src);

const MAX_BYTES = 1024 * 1024; // 1 MiB
const MAX_DIM = 1024;

function fail(msg) {
  console.error("entry validation failed: " + msg);
  process.exit(1);
}

if (bytes.length === 0 || bytes.length > MAX_BYTES) {
  fail("image size out of range: " + bytes.length);
}

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < sig.length; i++) {
  if (bytes[i] !== sig[i]) fail("not a PNG file");
}

// IHDR width/height are big-endian uint32 at offsets 16 and 20.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width === 0 || height === 0 || width > MAX_DIM || height > MAX_DIM) {
  fail("dimensions out of range: " + width + "x" + height);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log("wrote /output/entry.png", width + "x" + height, bytes.length + " bytes");
