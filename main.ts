import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "1) 100 g coarse-ground coffee, 600 g cold water. 2) Stir once, steep 14 h in fridge. 3) Filter; never squeeze bag (it turns bitter). 4) Dilute 1:2: 50 g concentrate + 100 g water.";

const OUTPUT_DIR = "/output";
const ENTRY_PATH = `${OUTPUT_DIR}/entry.txt`;

function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, text, "utf8");
}

writeEntry(RECIPE);
