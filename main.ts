import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry — I finished the report at 11pm, then my cat walked across the keyboard, emailed it to the wrong client, and I spent all morning apologizing instead of sending it to you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
