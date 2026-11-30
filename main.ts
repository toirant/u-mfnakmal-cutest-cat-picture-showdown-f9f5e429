// Cutest Cat Picture Showdown — entry program.
//
// The picture this program writes is an AI-generated image of a tiny
// ginger kitten mid-yawn, wedged into a cardboard box that is slightly
// too small for it, one paw draped over the edge. The image was made
// for this bounty and is shipped in this repository as cat.png; the
// program simply verifies it and copies it, byte for byte, to the
// output path the grader reads. That keeps the run fully deterministic
// and offline: no network, no randomness, no clock reads.
//
// Output: /output/entry.png (or $OUTPUT_DIR/entry.png when set).
// Gate limits the picture must satisfy: a whole PNG or JPEG, at most
// 1 MiB (1,048,576 bytes) and at most 1024 by 1024 pixels.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// The PNG signature every PNG file starts with.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the width and height out of the PNG's IHDR chunk (bytes 16-23).
function pngDimensions(buffer: Buffer): { width: number; height: number } {
  if (buffer.length < 24) fail("cat.png is too short to be a PNG");
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("cat.png does not start with the PNG signature");
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "cat.png");
  const outputDir = resolve(process.env.OUTPUT_DIR ?? "/output");
  const outputPath = join(outputDir, "entry.png");

  const stat = statSync(sourcePath, { throwIfNoEntry: false });
  if (!stat) fail(`missing image asset: ${sourcePath}`);
  if (stat.size > MAX_BYTES) {
    fail(`cat.png is ${stat.size} bytes, over the 1 MiB gate limit`);
  }

  const image = readFileSync(sourcePath);
  const { width, height } = pngDimensions(image);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`cat.png is ${width}x${height}, over the 1024x1024 gate limit`);
  }

  // Create the output directory if it is missing, but never remove it:
  // the grader mounts it and runs as an unprivileged user, so deleting
  // it would fail the run with EBUSY or EACCES.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, outputPath);

  const written = statSync(outputPath);
  if (written.size !== stat.size) {
    fail(`wrote ${written.size} bytes, expected ${stat.size}`);
  }

  // Read the copy back and prove it is byte-for-byte the asset: the
  // grader runs this program twice and compares the two outputs, so
  // the copy must be exact, not merely the same length.
  const digest = (buffer: Buffer): string =>
    createHash("sha256").update(buffer).digest("hex");
  const writtenBytes = readFileSync(outputPath);
  if (digest(writtenBytes) !== digest(image)) {
    fail("written entry.png differs from cat.png");
  }
  console.log(`wrote ${outputPath} (${width}x${height}, ${written.size} bytes)`);
  console.log(`sha256 ${digest(writtenBytes)}`);
}

main();
