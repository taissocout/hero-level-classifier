// ============================================================
// Hero Level Classifier
// DIO Challenge - Logic Fundamentals
// Author: taissocout | github.com/taissocout
// ============================================================

// --- Hero data ---
const heroName = "Artemis";
const heroXP = 7500;

// --- Level classification ---
function classifyHero(name, xp) {
  let level;

  if (xp < 1000) {
    level = "Iron";
  } else if (xp <= 2000) {
    level = "Bronze";
  } else if (xp <= 5000) {
    level = "Silver";
  } else if (xp <= 7000) {
    level = "Gold";
  } else if (xp <= 8000) {
    level = "Platinum";
  } else if (xp <= 9000) {
    level = "Ascendant";
  } else if (xp <= 10000) {
    level = "Immortal";
  } else {
    level = "Radiant";
  }

  return `The hero named ${name} is at the ${level} level`;
}

// --- Output ---
console.log(classifyHero(heroName, heroXP));

// --- Demo: all levels ---
console.log("\n--- All Levels Demo ---");
const heroes = [
  { name: "Rex",     xp: 500   },
  { name: "Lyra",   xp: 1500  },
  { name: "Dusk",   xp: 3500  },
  { name: "Orion",  xp: 6000  },
  { name: "Nova",   xp: 7500  },
  { name: "Blaze",  xp: 8500  },
  { name: "Kira",   xp: 9500  },
  { name: "Zeus",   xp: 12000 },
];

for (const hero of heroes) {
  console.log(classifyHero(hero.name, hero.xp));
}
