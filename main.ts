import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [name] = readdirSync("/input");
const lines = readFileSync("/input/" + name, "utf8").split("\n");
if (!lines.at(-1)) lines.pop();

const answer = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");

writeFileSync("/output/" + name.slice(0, -3) + ".out", answer);
