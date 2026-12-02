// One pound each, one cake: hand the recipe to the grader verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "ONE-POUND BANANA CAKE",
  "1 lb/454g each flour, butter, sugar, eggs and very ripe bananas; plus 2 tsp/10g baking powder, 1 tsp/6g salt, 2 tsp/10ml vanilla.",
  "Heat oven to 175C/350F. Grease and line a 23cm/9in round pan.",
  "Beat butter and sugar 3 minutes until pale. Beat in eggs one by one, then vanilla. Mash bananas to a glossy puree and fold in. Fold in flour, baking powder and salt just until no streaks remain.",
  "Scrape into the pan, level and bake 55-65 minutes until deep gold, springy, and a skewer comes out with moist crumbs. Rest 15 minutes, turn out and cool.",
  "Expect a tender crumb and warm banana-caramel perfume.",
  "Variations: 1) Brown the butter first and add 1 tsp/3g cinnamon. 2) Fold in 100g toasted walnuts and 50g dark chocolate chunks.",
  "Tips: Moist crumb - black-speckled, soft bananas; their sugars act like syrup. Even rise - room-temperature eggs, fresh baking powder, no peeking before 45 minutes. Banana flavour - mash, never blend, then rest wrapped overnight; flavour deepens.",
].join("\n");

if (recipe.length > 1000) throw new Error(`recipe ${recipe.length} chars, over the 1000 gate`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`entry.txt written (${recipe.length} chars)`);
