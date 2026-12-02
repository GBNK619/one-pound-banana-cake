// One Pound Banana Cake entry writer.
// Puts the finished recipe text into MAKEFUN_OUTPUT_DIR/entry.txt
// and reads it back to prove the file on disk matches the source.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAKE_COPY = `One Pound Banana Cake

Mash 1 lb (450 g) very ripe bananas. Cream 1/2 lb (225 g) soft butter with 1/2 lb (225 g) sugar until pale. Beat in 4 eggs (about 1/2 lb / 225 g) one at a time, with 1 tsp vanilla. Fold in 1 lb (450 g) flour, 1 tsp baking soda, 1 tsp baking powder and a pinch of salt, then the bananas. Pour into a lined loaf tin. Bake at 180 C for 55 min until golden and a skewer comes out clean. Moist crumb, even rise, deep banana flavour in every slice.

Variations: fold in chocolate chips, or top with a walnut crumble before baking.

Tips: use bananas black-spotted and soft; do not overmix or the crumb turns tough; cool 10 min in the tin before turning out.`;

const TARGET_NAME = "entry.txt";
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;

// Refuse to write anything outside the competition gate: the entry
// must hold real text, and must stay within 1000 characters.
function guardCopy(copy: string): void {
  const size = copy.length;
  if (size < GATE_MIN_CHARS) {
    throw new Error("recipe text is empty: nothing to write for the entry");
  }
  if (size > GATE_MAX_CHARS) {
    throw new Error(
      `recipe text is ${size} chars, over the ${GATE_MAX_CHARS} char gate: shorten it first`,
    );
  }
  console.log(`Gate check passed: recipe is ${size} chars, inside 1 to 1000.`);
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return "output";
}

function bakeEntry(): void {
  guardCopy(CAKE_COPY);

  const outDir = resolveOutDir();
  const targetPath = join(outDir, TARGET_NAME);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, CAKE_COPY, "utf8");

  const roundTrip = readFileSync(targetPath, "utf8");
  if (roundTrip !== CAKE_COPY) {
    throw new Error("entry.txt read-back mismatch: file differs from the recipe text");
  }

  console.log(`Wrote ${TARGET_NAME} (${CAKE_COPY.length} chars) to ${targetPath}, read-back matched.`);
}

bakeEntry();
