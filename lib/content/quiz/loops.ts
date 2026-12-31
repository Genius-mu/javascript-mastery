import type { ByLesson, Question } from "../types.ts";

export const loopsQuiz: ByLesson<Question[]> = {
  28: [
    {
      prompt: "What does this print?",
      code: `let n = 1;
while (n < 10) {
  n = n * 3;
}
console.log(n);`,
      options: ["27", "9", "10", "3"],
      why: "1, 3, 9, 27. The loop only stops once n is no longer below 10.",
      prints: true
    },
    {
      prompt: "What makes a while loop run forever?",
      options: [
        "Its condition never becomes false",
        "It has too many lines",
        "It uses let",
        "It prints something"
      ],
      why: "Something inside the loop has to move it towards the end."
    },
    {
      prompt: "The condition is false at the very start. How many times does the body run?",
      options: ["0", "1", "2", "Forever"],
      why: "while checks before the first round."
    }
  ],
  29: [
    {
      prompt: "How many times does this loop run? for (let i = 0; i < 4; i++)",
      options: ["4", "3", "5", "0"],
      why: "i is 0, 1, 2 and 3. That makes four rounds."
    },
    {
      prompt: "What does this print?",
      code: `let sum = 0;
for (let i = 1; i <= 3; i++) {
  sum += i;
}
console.log(sum);`,
      options: ["6", "3", "5", "123"],
      why: "0 + 1 + 2 + 3 is 6.",
      prints: true
    },
    {
      prompt: "In for (A; B; C), which part is checked before every round?",
      options: ["B", "A", "C", "All of them"],
      why: "A runs once at the start. C runs after each round."
    }
  ],
  30: [
    {
      prompt: "Which loop header visits every item in list exactly once?",
      options: [
        "for (let i = 0; i < list.length; i++)",
        "for (let i = 0; i <= list.length; i++)",
        "for (let i = 1; i < list.length; i++)",
        "for (let i = 1; i <= list.length; i++)"
      ],
      why: "Positions run from 0 to length - 1, so use < and not <=."
    },
    {
      prompt: "What does this print?",
      code: `let list = [2, 4, 6];
let out = 0;
for (let i = 0; i < list.length; i++) {
  out += list[i];
}
console.log(out);`,
      options: ["12", "6", "3", "246"],
      why: "It adds each item: 2 + 4 + 6.",
      prints: true
    },
    {
      prompt: "Inside the loop, how do you get the current item?",
      options: ["list[i]", "list.i", "i[list]", "list(i)"],
      why: "i is the position, and brackets read what is there."
    }
  ],
  31: [
    {
      prompt: "What does this print?",
      code: `let count = 0;
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 2; j++) {
    count++;
  }
}
console.log(count);`,
      options: ["6", "5", "3", "2"],
      why: "The inner loop runs twice for each of the three outer rounds.",
      prints: true
    },
    {
      prompt: "What is special about do...while?",
      options: [
        "The body always runs at least once",
        "It never ends",
        "It only works with arrays",
        "It runs backwards"
      ],
      why: "The check comes after the body, not before."
    },
    {
      prompt: "What does this print?",
      code: `let x = 5;
do {
  x++;
} while (x < 3);
console.log(x);`,
      options: ["6", "5", "3", "4"],
      why: "The body ran once, then 6 < 3 was false.",
      prints: true
    }
  ]
};
