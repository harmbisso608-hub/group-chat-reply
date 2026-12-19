// One reply that ends any group-chat argument.
// Single line to /output/entry.txt; the gate allows 1 to 280 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Nobody wins, so nobody has to lose face either. Declaring everyone
// right and nobody fun deflates the fight, and swapping the topic to
// lunch gives the chat somewhere better to go. The fake courtroom
// framing makes it feel final without anyone pulling rank for real.
// Revised: "from the couch" kept, it undercuts the fake authority.
const line =
  "Ruling from the couch: everyone is right, nobody is fun, and lunch is now the agenda. Meeting adjourned.";

const limit = 280;
if (line.length < 1 || line.length > limit) {
  throw new Error(`group-chat reply is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the reply must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the reply we sent");
}
console.log(`group-chat reply verified: ${line.length}/${limit} chars`);
