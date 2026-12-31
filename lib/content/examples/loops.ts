import type { ByLesson, Example } from "../types.ts";

export const loopsExamples: ByLesson<Example[]> = {
  28: [
    {
      title: "Count down",
      note: "The line that changes seconds is what lets the loop end.",
      code: `let seconds = 3;

while (seconds > 0) {
  console.log(seconds);
  seconds--;
}
console.log("Go!");`
    },
    {
      title: "Save until you reach a goal",
      note: "while is handy when you do not know how many rounds you need.",
      code: `let savings = 0;
let weeks = 0;

while (savings < 10000) {
  savings += 3000;
  weeks++;
}
console.log(weeks, "weeks to save", savings);`
    },
    {
      title: "Maybe zero times",
      note: "If the condition starts false, the loop body never runs.",
      code: `let fuel = 0;

while (fuel > 0) {
  console.log("Driving");
  fuel--;
}
console.log("Tank is empty");`
    }
  ],
  29: [
    {
      title: "Start, stop, step",
      note: "All three parts of the loop live on one line.",
      code: `for (let i = 1; i <= 5; i++) {
  console.log("Lap", i);
}`
    },
    {
      title: "Count in steps",
      note: "The step can be any amount, or go backwards.",
      code: `for (let i = 0; i <= 20; i += 5) {
  console.log(i);
}
for (let i = 3; i > 0; i--) {
  console.log("Back", i);
}`
    },
    {
      title: "Build a times table",
      note: "Change table to another number and run it again.",
      code: `let table = 7;

for (let i = 1; i <= 4; i++) {
  console.log(table + " x " + i + " = " + table * i);
}`
    }
  ],
  30: [
    {
      title: "Visit every item",
      note: "i goes from 0 up to the last position, which is length - 1.",
      code: `let names = ["Ada", "Bola", "Chidi"];

for (let i = 0; i < names.length; i++) {
  console.log(i, names[i]);
}`
    },
    {
      title: "Add them all up",
      note: "Start total at 0 outside the loop, then add to it inside.",
      code: `let sales = [1200, 800, 3000];
let total = 0;

for (let i = 0; i < sales.length; i++) {
  total += sales[i];
}
console.log("Total:", total);`
    },
    {
      title: "Find the biggest",
      note: "Assume the first is the biggest, then let the others prove you wrong.",
      code: `let scores = [45, 88, 62];
let best = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > best) {
    best = scores[i];
  }
}
console.log("Best score:", best);`
    }
  ],
  31: [
    {
      title: "Loop inside a loop",
      note: "The inner loop finishes completely for every single row.",
      code: `for (let row = 1; row <= 2; row++) {
  for (let seat = 1; seat <= 3; seat++) {
    console.log("Row " + row + ", seat " + seat);
  }
}`
    },
    {
      title: "Walk through a grid",
      note: "grid[r].length lets rows have different sizes.",
      code: `let grid = [
  [1, 2, 3],
  [4, 5]
];
let count = 0;

for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    count++;
  }
}
console.log("Cells:", count);`
    },
    {
      title: "At least once",
      note: "do...while runs the body first and checks afterwards.",
      code: `let tries = 10;

do {
  console.log("Try number", tries);
  tries++;
} while (tries < 5);

console.log("Finished at", tries);`
    }
  ]
};
