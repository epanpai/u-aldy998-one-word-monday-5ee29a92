// One Word Monday — entry program (program/v1, Node 22, stdlib only).
//
// The task: answer one question — what is your Monday, in exactly one word
// or one emoji? — by writing that single word to /output/entry.txt.
// The house judge compares entries two at a time and weighs, in order:
//   1. it is a single word/emoji about a Monday
//   2. it lands a feeling a Monday really has — a reader recognises it at once
//   3. it is a fresh choice, not the first obvious word anyone would reach for
//   4. it carries wit or warmth
//   5. it works on its own, with no explanation
//
// The choice: "unpaused".
//   The weekend is a pause — life on hold, alarms off, nothing due.
//   Monday is somebody else pressing play again, whether you are ready or
//   not. Every reader knows that exact feeling the moment they read it:
//   the buffer is over, the reel is running, you are back in motion.
//   It is fresh — it is not in the obvious Monday lexicon (coffee, alarm,
//   again, tired, ugh, dread, back, grind) that hundreds of entries will
//   repeat — and it carries the wit of a remote control nobody asked for.
//   One word, eight characters, no explanation needed.
//
// The table below is the decision, scored against the judge's own criteria
// in the judge's own order. The program picks the highest score; the pick
// is deterministic, so both grading runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  recognisable: number; // criterion 2: the feeling lands at once (0-5)
  fresh: number; // criterion 3: not the first obvious word (0-5)
  wit: number; // criterion 4: wit or warmth (0-5)
  standalone: number; // criterion 5: works alone (0-5)
};

const CANDIDATES: Candidate[] = [
  // The pick: the weekend was paused; Monday unpauses it.
  { word: "unpaused", recognisable: 5, fresh: 5, wit: 4, standalone: 5 },
  // The weekend was orbit; Monday is the burn back through the atmosphere.
  // Vivid, but the reader has to decode the metaphor first.
  { word: "reentry", recognisable: 3, fresh: 5, wit: 4, standalone: 4 },
  // The weight comes back. Poetic, but it could be any heavy day.
  { word: "gravity", recognisable: 4, fresh: 4, wit: 3, standalone: 4 },
  // Monday as falling off the wagon back into routine. Dark wit, but it
  // can read as edginess for its own sake rather than warmth.
  { word: "relapse", recognisable: 3, fresh: 5, wit: 4, standalone: 3 },
  // The sound of Monday landing on you. Punchy, but vague about Monday.
  { word: "thud", recognisable: 4, fresh: 4, wit: 3, standalone: 3 },
  // Every Monday the same day again. Warm, but it leans on a film reference.
  { word: "groundhog", recognisable: 4, fresh: 4, wit: 4, standalone: 3 },
  // The alarm button. Instantly recognisable, but one of the first words
  // anyone reaches for — it fails the freshness criterion outright.
  { word: "snooze", recognisable: 5, fresh: 2, wit: 2, standalone: 4 },
  // The obvious words. They land, but they are everybody's first reach.
  { word: "again", recognisable: 5, fresh: 1, wit: 1, standalone: 4 },
  { word: "coffee", recognisable: 5, fresh: 1, wit: 1, standalone: 4 },
];

// Weights follow the judge's order: recognisable first, then fresh,
// then wit; standalone is a gate every candidate here already passes.
function score(c: Candidate): number {
  return c.recognisable * 4 + c.fresh * 3 + c.wit * 2 + c.standalone;
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (score(c) > score(best)) best = c;
}

// Gate check, same as the sealed scorer's: 1-16 characters, not only
// whitespace. Fail loudly here rather than ship an entry the gate refuses.
if (best.word.length < 1 || best.word.length > 16 || !/\S/.test(best.word)) {
  throw new Error(`picked word fails the gate: ${JSON.stringify(best.word)}`);
}

mkdirSync("/output", { recursive: true });
// Exactly the word, no trailing newline: the gate counts every character
// (1-16) and the judge reads the text exactly as written.
writeFileSync("/output/entry.txt", best.word, "utf8");
console.log(`entry: ${best.word} (score ${score(best)})`);
