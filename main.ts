import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for the box of a human being:
// a universal truth everyone recognises in themselves, with a
// punch that lands on first read. "This human" anchors the line
// to the product in the box, so it reads like a printed label.
const label =
  "WARNING: This human says 'I'm five minutes away' for forty-five minutes.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, label, "utf8");
