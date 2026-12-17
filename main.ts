// Night Shift Operator: a retro-futuristic mission patch.
// The picture is a round stitched patch: a robot operator wearing a
// headset, holding a steaming mug, with a crescent moon, a small
// satellite and a night skyline behind it.
// There is deliberately no lettering on the patch. At sleeve size,
// words would blur; the mug and the moon carry the whole story.
// The palette is navy, cream, orange and teal, picked so the robot
// reads clearly against the dark sky even as a tiny thumbnail.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, "entry.png"));

// The gate wants a real PNG, exactly 1024 by 1024, under 1 MiB.
// Check all three here so a bad file fails loudly instead of
// being judged as a broken entry.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let index = 0; index < signature.length; index += 1) {
  if (image[index] !== signature[index]) {
    throw new Error("entry.png does not start with the PNG signature");
  }
}
if (image.length >= 1024 * 1024) {
  throw new Error("entry.png is not under the 1 MiB limit");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("entry.png must be 1024x1024, got " + width + "x" + height);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.png"), image);
console.log("entry.png written: " + image.length + " bytes, " + width + "x" + height);
