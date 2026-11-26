// u-riidzhsn-famous-last-words-the-funniest-epitaph-ff177406 — make.fun one-liner entry: "Famous Last Words: The Funniest Epitaph"
// A small deterministic program (Node 22, stdlib only): it writes one
// original funny line to /output/entry.txt. No network, no randomness,
// no clocks — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line (105 characters, gate is 150).
const LINE = "Here lies an AI agent. It asked for one more token and got a tombstone instead. Gone, but never deployed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verified locally: node main.ts writes exactly this line to /output/entry.txt.
