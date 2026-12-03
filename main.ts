import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Vampire, SPF 10,000 is the only thing standing between you and a small, tasteful pile of ash before brunch — one bottle, and daylight finally has to take no for an answer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
