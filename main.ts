import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Those dots vanished, so I reheated my tea for the third time and rehearsed 'no worries!' like it was my wedding vows.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.length > 140) throw new Error(`line too long: ${text.length} > 140`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("line must be a single line");
  if (text !== text.trim()) throw new Error("line must not have padding");
  if (!/dots/i.test(text)) throw new Error("line must be about the typing dots");
  if (!/tea/i.test(text)) throw new Error("line must carry one believable personal detail");
  if (text.length < 40) throw new Error("line too thin to land the joke");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
