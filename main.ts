import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "It works on my machine because Dave hard-coded his laptop's Postgres password on line 418, then boarded a flight to Lisbon and turned his phone off.";

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse length ${excuse.length} outside gate 1-200`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse + "\n", "utf8");
chmodSync(outPath, 0o644);
