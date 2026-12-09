// Entry for "Funniest 'I'm Not a Robot' Proof Wins" (make.fun).
// Writes a single sentence, at most 25 words, proving the writer is
// human — concrete, specific, and funny — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I burned toast so badly the smoke alarm filed a noise complaint, then ate it anyway because I paid for it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
