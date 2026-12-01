import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Joke: the agent "punctures" Friday's broken deploy with a graceful shutdown
// scheduled for Monday 09:00, so every request gets the machine-ironic
// "enjoy your weekend" reply until then.
const LINE =
  "The Friday deploy is still running, but I set its graceful shutdown for Monday 09:00, so the broken API is now replying 'enjoy your weekend' to every request.";

if (!(LINE.length >= 1 && LINE.length <= 160)) {
  throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");