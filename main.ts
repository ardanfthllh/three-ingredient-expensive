// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, at most 160 characters: three cheap ingredients and the
// one trick that makes them taste like fine dining. The judge compares
// lines pairwise on appetite, specificity and cookability.
//
// The pick is cabbage, not pasta: a wedge seared cut-side down in a
// dry, ripping-hot pan blackens at the edges like a steakhouse side,
// and foaming miso butter basted over it turns a pennies-cheap vegetable
// smoky and silky. No oil needed, so the ingredient count stays honest
// at exactly three. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// The finished recipe, 156 of the 160 characters allowed. Ingredients
// first so the count is obvious, then the trick (dry pan, blackened
// edges, miso-butter baste), then the payoff a judge can almost taste:
// smoky, silky, steakhouse-rich. Plain ASCII, so the character count
// and the byte count agree.
const RECIPE =
  "Cabbage, miso, butter: sear wedges cut-side down in a dry, " +
  "ripping-hot pan till edges blacken, baste in foaming miso " +
  "butter - smoky, silky, steakhouse-rich.";

// Mirror the sealed gate before writing anything: UTF-8 text, 1 to 160
// characters, not only whitespace, and a single line. Failing here is
// better than shipping an entry the scorer marks invalid.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`recipe is ${text.length} chars, gate allows 1-${LIMIT}`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("recipe must be one single line");
  }
  // The competition promises exactly three ingredients, listed before
  // the colon: cabbage, miso, butter. Count them so a future edit of
  // the line cannot quietly smuggle in a fourth.
  const listed = text.split(":")[0].split(",").filter((s) => s.trim());
  if (listed.length !== 3) {
    throw new Error(`recipe lists ${listed.length} ingredients, want 3`);
  }
}

checkGate(RECIPE);

// The grader mounts /output, so it must never be deleted: create it if
// it is missing and overwrite entry.txt inside. OUTPUT_DIR lets the
// same program be tested locally without touching /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");

console.log(`wrote ${RECIPE.length}-character recipe to ${target}`);
