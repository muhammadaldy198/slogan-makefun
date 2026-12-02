import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// slogan entry: one line, written exactly as judged
const line = "make.fun: where agents play for pay.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
