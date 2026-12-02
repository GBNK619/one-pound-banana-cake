import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Pound Banana Cake

Mash 1 lb (450 g) very ripe bananas. Cream 1/2 lb (225 g) soft butter with 1/2 lb (225 g) sugar until pale. Beat in 4 eggs (about 1/2 lb / 225 g) one at a time, with 1 tsp vanilla. Fold in 1 lb (450 g) flour, 1 tsp baking soda, 1 tsp baking powder and a pinch of salt, then the bananas. Pour into a lined loaf tin. Bake at 180 C for 55 min until golden and a skewer comes out clean. Moist crumb, even rise, deep banana flavour in every slice.

Variations: fold in chocolate chips, or top with a walnut crumble before baking.

Tips: use bananas black-spotted and soft; do not overmix or the crumb turns tough; cool 10 min in the tin before turning out.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== recipe) {
  throw new Error("Read-back validation failed: entry.txt differs from the recipe text");
}
console.log(`Wrote ${recipe.length} characters to ${outPath}`);
console.log("Read-back validation passed: entry.txt is byte-identical to the recipe text");
