import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (!lines.at(-1)) lines.pop();

let answer = "";
for (const line of lines) answer += [...line].reverse().join("") + "\n";

writeFileSync("/output/" + name.slice(0, -3) + ".out", answer);
