import type { ByLesson, Question } from "../types.ts";

export const arraysQuiz: ByLesson<Question[]> = {
  9: [
    {
      prompt: "Which one is an array?",
      options: ['["a", "b"]', '("a", "b")', '{"a", "b"}', '"a", "b"'],
      why: "Square brackets make an array."
    },
    {
      prompt: "What does this print?",
      code: `let bag = ["book", "pen", "ruler"];
console.log(bag.length);`,
      options: ["3", "2", "4", "ruler"],
      why: "length counts the items, starting from 1 like you would.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let rows = [[1, 2, 3], [4, 5]];
console.log(rows.length);`,
      options: ["2", "5", "3", "6"],
      why: "The outer array holds two items, and each one is an array.",
      prints: true
    }
  ],
  10: [
    {
      prompt: "What does this print?",
      code: `let days = ["Mon", "Tue", "Wed"];
console.log(days[1]);`,
      options: ["Tue", "Mon", "Wed", "undefined"],
      why: "Position 1 is the second item.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let grid = [[1, 2], [3, 4]];
console.log(grid[1][0]);`,
      options: ["3", "2", "1", "4"],
      why: "grid[1] is [3, 4], and [0] of that is 3.",
      prints: true
    },
    {
      prompt: "An array has 3 items. What is list[3]?",
      options: ["undefined", "The last item", "An error", "null"],
      why: "The positions are 0, 1 and 2. There is nothing at 3."
    }
  ],
  11: [
    {
      prompt: "Which method adds an item to the end?",
      options: ["push", "pop", "shift", "unshift"],
      why: "push puts it at the end. unshift puts it at the front."
    },
    {
      prompt: "What does this print?",
      code: `let line = ["a", "b", "c"];
let gone = line.shift();
console.log(gone);`,
      options: ["a", "c", "b", '["b", "c"]'],
      why: "shift removes the first item and gives it back to you.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let n = [1, 2];
n.push(3);
n.pop();
n.pop();
console.log(n.length);`,
      options: ["1", "2", "3", "0"],
      why: "Two items, plus one, minus two, leaves one.",
      prints: true
    }
  ],
  12: [
    {
      prompt: "When does the code inside if (ready) { } run?",
      options: [
        "When ready is true",
        "When ready is false",
        "Always",
        "Only the first time"
      ],
      why: "The block runs only when the condition counts as true."
    },
    {
      prompt: "What does this print?",
      code: `console.log(7 > 10);`,
      options: ["false", "true", "7", "undefined"],
      why: "A comparison always gives true or false.",
      prints: true
    },
    {
      prompt: "Which value counts as false in an if?",
      options: ["0", '"0"', '"false"', "[]"],
      why: "The number 0 is falsy. Text with anything in it, and arrays, count as true."
    }
  ],
  13: [
    {
      prompt: "What does this print?",
      code: `console.log("7" === 7);`,
      options: ["false", "true", "7", "undefined"],
      why: "=== wants the same type as well as the same value.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `console.log("7" == 7);`,
      options: ["true", "false", "77", "NaN"],
      why: '== turns "7" into the number 7 before comparing.',
      prints: true
    },
    {
      prompt: "Which one should be your everyday choice?",
      options: ["===", "==", "=", "=>"],
      why: "=== never converts types behind your back."
    }
  ],
  14: [
    {
      prompt: "What does this print?",
      code: `console.log(true && false);`,
      options: ["false", "true", "undefined", "truefalse"],
      why: "&& needs both sides to be true.",
      prints: true
    },
    {
      prompt: "Which test means a ticket is cheap for children or for people over 60?",
      options: [
        "age < 12 || age > 60",
        "age < 12 && age > 60",
        "age < 12 > 60",
        "age === 12 || 60"
      ],
      why: "Nobody is under 12 and over 60 at once, so you need || here."
    },
    {
      prompt: "What does this print?",
      code: `let age = 15;
console.log(age >= 13 && age <= 19);`,
      options: ["true", "false", "15", "undefined"],
      why: "15 passes both tests, so the whole thing is true.",
      prints: true
    }
  ],
  15: [
    {
      prompt: "What does this print?",
      code: `let n = 8;
if (n > 10) {
  console.log("big");
} else if (n > 5) {
  console.log("medium");
} else {
  console.log("small");
}`,
      options: ["medium", "big", "small", "medium small"],
      why: "8 fails the first test and passes the second, so the rest is skipped.",
      prints: true
    },
    {
      prompt: "How many blocks of an if / else if / else chain can run?",
      options: ["One", "All of them", "Two", "None, ever"],
      why: "JavaScript stops at the first match. With an else at the end, exactly one runs."
    },
    {
      prompt: "You are grading scores. Which test should come first?",
      options: ["score >= 90", "score >= 50", "score >= 70", "The order does not matter"],
      why: "Start with the hardest test, or a lower one will catch the high scores."
    }
  ],
  16: [
    {
      prompt: "What does this print?",
      code: `switch (2) {
  case 1:
    console.log("one");
    break;
  case 2:
    console.log("two");
    break;
  default:
    console.log("other");
}`,
      options: ["two", "one", "other", "two other"],
      why: "Case 2 matches, prints, and break ends the switch.",
      prints: true
    },
    {
      prompt: "What happens if you leave out break?",
      options: [
        "The next case runs too",
        "You get an error",
        "Nothing prints",
        "The switch starts again"
      ],
      why: "This is called fall-through. It carries on until a break or the end."
    },
    {
      prompt: "When does default run?",
      options: [
        "When no case matches",
        "Before every case",
        "After every case",
        "When there is an error"
      ],
      why: "default is the backup answer, like else."
    }
  ]
};
