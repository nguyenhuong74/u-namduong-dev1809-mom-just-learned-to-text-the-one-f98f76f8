// Mom Just Learned to Text: The One-Liner
// Node 22, standard library only.
//
// Five original candidates drafted for this entry:
//   1. "HELLO CON, MOM IS TEXTING NOW. WHY ARE YOU NOT ANSWERING? I SENT THIS YESTERDAY."
//   2. "Hi sweetie, I learned to text! Please call me so I can tell you I texted you."
//   3. "The phone changed your name to 'duck' but Mom still loves you, please call home."
//   4. "I AM NOT YELLING, THE LETTERS ARE JUST BIGGER SO YOUR FATHER CAN READ MY LOVE."
//   5. "Wrong group? Sorry church ladies, that recipe was for my son, he is still single btw."
//
// Self-review:
//   1. All-caps is instantly "new texter", but the yesterday twist needs
//      a beat to land and the line spends characters on setup.
//   2. Warmest and most universal: the joke is that texting immediately
//      becomes a reason to demand a phone call. Very mom.
//   3. Autocorrect gag is cute, but "duck" is a well-worn autocorrect
//      punchline and risks feeling borrowed.
//   4. Big-letters logic is funny and specific, though it is more about
//      dad's eyesight than about mom learning to text.
//   5. Wrong-group-chat plus matchmaking is a strong family-dinner laugh,
//      but it needs the reader to picture two audiences at once.
//
// Winner (draft): candidate 2, dressed in mom's natural all-caps, with a
// signature she does not need and an emoji she almost certainly did not
// mean to send:
//   "HI SWEETIE, THIS IS MOM. I LEARNED TO TEXT! PLEASE CALL ME SO I CAN
//    TELL YOU I TEXTED YOU. LOVE, MOM 🥦"

// Revision after the first test run (102 characters, valid but baggy):
// "PLEASE CALL ME SO I CAN TELL YOU I TEXTED YOU" explains the joke
// instead of letting it snap. Tightened to "CALL ME TO CONFIRM YOU GOT
// THIS" — mom treats her first text like registered mail that needs a
// signed receipt, which is both shorter and funnier. The redundant
// "THIS IS MOM" and "LOVE, MOM" sign-off stay: she is not taking any
// chances that her own child might not know who "MOM" is. So does the
// stray broccoli, the universal symbol of a thumb that wandered.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "HI SWEETIE, THIS IS MOM. I LEARNED TO TEXT! CALL ME TO CONFIRM YOU GOT THIS. LOVE, MOM 🥦";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
const length = [...line].length;
if (length < 1 || length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`Wrote ${length} characters to ${outputPath}:`);
console.log(line);
