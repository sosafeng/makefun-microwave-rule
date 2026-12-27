// One Polite Rule for the Office Microwave — make.fun entry.
// One ultra-polite, sign-ready rule for the shared office microwave.
const LINE =
  "Please cover your food, wipe your splatter, and remember: reheating fish is not a team-building exercise, however generously it includes everyone.";

if (LINE.length < 1 || LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
// Write /output/entry.txt as well as stdout, so either reading works.
try {
  const { mkdirSync, writeFileSync } = await import("node:fs");
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE + "\n", "utf8");
} catch {
  // No writable output dir (local run): stdout below is the entry.
}
console.log(LINE);
