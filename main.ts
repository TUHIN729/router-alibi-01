// The Router's Alibi — program/v1 entrypoint.
// Writes exactly one comedic line, spoken by a WiFi router explaining
// why it dropped the connection at exactly the wrong moment,
// to /output/entry.txt (UTF-8, single line, max 140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't drop you mid-presentation \u2014 your laptop's been sneaking off to the caf\u00e9 Wi-Fi, so I dropped it first. Jealousy, not a glitch.";

// The grader mounts /output; never remove the directory itself,
// only write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
