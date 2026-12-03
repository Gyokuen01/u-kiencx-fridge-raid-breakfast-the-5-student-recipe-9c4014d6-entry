import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const recipe = `The Dorm-Raid Savoury Oat Bowl — 10 minutes, one pan, ~28g protein.

Ingredients (1 serving):
- 40g rolled oats
- 2 eggs
- 100g Greek yogurt
- 1 big handful frozen spinach (about 60g)
- 1 tsp butter or oil
- Salt, black pepper, chilli flakes

Steps:
1. Boil the kettle. Put the oats in a bowl with a pinch of salt, pour over 120ml boiling water, stir, and leave to soak.
2. Melt the butter in a pan over medium heat. Tip in the frozen spinach and cook 2 minutes until wilted and the water has gone.
3. Push the spinach to one side. Crack in both eggs and fry 2-3 minutes until the whites are set and the edges go crispy. Season well.
4. Spoon the oats into a bowl, top with the spinach and eggs, add a big dollop of Greek yogurt and a pinch of chilli flakes.

Protein: ~28g per serving (eggs 12g, yogurt 10g, oats 5g, spinach 1g). One pan, one bowl, no extra washing-up.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`entry gate: recipe must be 1-1000 non-blank characters, got ${recipe.length}`);
}
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
