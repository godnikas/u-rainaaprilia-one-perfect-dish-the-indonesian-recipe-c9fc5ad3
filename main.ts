import { mkdirSync, writeFileSync } from "node:fs";

// One Perfect Dish: Soto Ayam Lamongan - East Java's golden chicken soup,
// crowned with koya, the toasted prawn-cracker powder that makes it Lamongan.
// Written fresh for the make.fun bounty
// "One Perfect Dish: The Indonesian Recipe Bounty".
const recipe = `Soto Ayam Lamongan - East Java's golden chicken soup, crowned with koya, toasted prawn-cracker powder.

Serves 4. Broth: 1 litre water, 500 g chicken thighs, 2 bruised lemongrass stalks, 3 cm galangal, 3 lime leaves, 2 bay leaves. Paste, blended: 6 shallots, 3 garlic, 3 cm turmeric, 2 cm ginger, 1 tsp coriander, ½ tsp pepper, 2 candlenuts, 1 tsp salt. Koya: 100 g prawn crackers + 2 tbsp fried garlic, ground. Serve with: 100 g soaked vermicelli, 2 boiled eggs, sprouts, celery, fried shallots, lime.

Simmer chicken with the aromatics, 25 minutes on medium heat, until cooked through. Lift out, shred, fry until golden at the edges. Fry the paste in 2 tbsp oil over medium heat, 4 minutes, until fragrant; stir in and simmer 10 minutes. Taste: salty, warmly spiced, bright - add salt or lime.

Ladle broth over vermicelli, top with chicken, egg, sprouts, celery, koya and fried shallots. The koya melts in, turning the broth to silk; the first spoonful is turmeric-warm, citrusy, deeply savoury.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
