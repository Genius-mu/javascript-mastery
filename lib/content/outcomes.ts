export interface Outcome {
  /** Completes "After this unit you can ..." */
  skill: string;
  code: string;
  prints: string;
}

/** What a learner can write by the end of each unit, by unit number. */
export const UNIT_OUTCOMES: Record<number, Outcome> = {
  1: {
    skill: "store values, do sums and join text",
    code: `// Two plates of jollof, plus delivery
let price = 2500;
let total = price * 2 + 800;

console.log("You pay " + total + " naira");`,
    prints: "You pay 5800 naira"
  },
  2: {
    skill: "keep lists and make decisions",
    code: `let cart = ["rice", "eggs"];
cart.push("bread");

if (cart.length >= 3) {
  console.log("Free delivery for " + cart.length + " items");
}`,
    prints: "Free delivery for 3 items"
  },
  3: {
    skill: "write code once and reuse it",
    code: `function withdraw(balance, amount) {
  if (amount > balance) return "Not enough money";
  return "New balance: " + (balance - amount);
}

console.log(withdraw(5000, 2000));`,
    prints: "New balance: 3000"
  },
  4: {
    skill: "describe real things with data",
    code: `const song = {
  title: "Morning",
  artist: { name: "Asa", city: "Lagos" }
};
song.plays = 40;

console.log(song.artist.name + " from " + song.artist.city);`,
    prints: "Asa from Lagos"
  },
  5: {
    skill: "repeat work without repeating yourself",
    code: `const scores = [45, 88, 62];
let best = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > best) {
    best = scores[i];
  }
}

console.log("Best score: " + best);`,
    prints: "Best score: 88"
  },
  6: {
    skill: "write short, modern JavaScript",
    code: `class Wallet {
  constructor(balance) { this.balance = balance; }
  get label() { return \`NGN \${this.balance}\`; }
}

console.log(new Wallet(5000).label);`,
    prints: "NGN 5000"
  }
};
