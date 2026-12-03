// Sum up 3 December's world news in one image — make.fun entry.
// Writes the news roundup image to /output/entry.png.
// The image is a 1024x1024 PNG, 555,248 bytes: one image, no network.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("./entry.png", import.meta.url));
// Gate from the bounty rules: a whole PNG of at most 1 MiB and 1024x1024 pixels.
const buf = readFileSync(src);
if (buf.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG file");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const size = statSync(src).size;
if (width > 1024 || height > 1024 || size > 1024 * 1024) {
  throw new Error(`entry fails the gate: ${width}x${height}, ${size} bytes`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.png";
mkdirSync(dirname(out), { recursive: true });
copyFileSync(src, out);
