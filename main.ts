// The One Reply That Ends Any Group-Chat Argument — entry program.
// Writes one message (25 words or fewer) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after the first run: the draft ended flat on "out loud", so
// the closer now carries the evidence. Nobody wants to narrate their own
// meltdown to Grandma with screenshots projected — silence wins instantly,
// which is exactly how a group chat actually ends.
const reply =
  "Motion carried: whoever types next explains this entire argument to Grandma at Sunday lunch, out loud, with screenshots.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply + "\n", "utf8");
console.log(reply);
console.log(`words: ${reply.split(/\s+/).length} chars: ${reply.length}`);
