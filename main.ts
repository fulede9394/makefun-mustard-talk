// Serves the household one-liner to the grader's collection tray.
// The mustard, for the record, has retained counsel.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const household = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 140,
  quip:
    "I asked my assistant what's for dinner; it read my fridge like a breakup text: 'There's mustard, and we need to talk.'",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("quip must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("quip must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`quip exceeds ${cap} characters`);
  return trimmed;
}

async function plateUp(): Promise<void> {
  const text = validate(household.quip, household.cap);
  await mkdir(household.outDir, { recursive: true });
  await writeFile(join(household.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await plateUp();
