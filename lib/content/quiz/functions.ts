import type { ByLesson, Question } from "../types.ts";

export const functionsQuiz: ByLesson<Question[]> = {
  17: [
    {
      prompt: "You wrote function wave() { ... }. How do you run it?",
      options: ["wave()", "wave", "run wave", "function wave"],
      why: "The brackets are what call the function."
    },
    {
      prompt: "What does this print?",
      code: `function hi() {
  console.log("inside");
}
console.log("outside");`,
      options: ["outside", "inside", "inside outside", "Nothing"],
      why: "hi was written but never called, so its body never ran.",
      prints: true
    },
    {
      prompt: "Why put code in a function?",
      options: [
        "To reuse it without writing it again",
        "To hide it from the browser",
        "To make it run by itself",
        "Because every line needs one"
      ],
      why: "Write it once, call it anywhere, and fix it in one place."
    }
  ],
  18: [
    {
      prompt: "What does this print?",
      code: `function minus(a, b) {
  console.log(a - b);
}
minus(2, 9);`,
      options: ["-7", "7", "11", "NaN"],
      why: "a is 2 and b is 9, so it works out 2 - 9.",
      prints: true
    },
    {
      prompt: "In function pay(amount) { }, what is amount?",
      options: ["A parameter", "An argument", "A return value", "A string"],
      why: "The name in the function is the parameter. The value you pass is the argument."
    },
    {
      prompt: "What does this print?",
      code: `function show(x, y) {
  console.log(y);
}
show("only one");`,
      options: ["undefined", "only one", "null", "y"],
      why: "Nothing was passed for y, so it is undefined.",
      prints: true
    }
  ],
  19: [
    {
      prompt: "What does this print?",
      code: `let colour = "red";
function paint() {
  let colour = "blue";
}
paint();
console.log(colour);`,
      options: ["red", "blue", "undefined", "purple"],
      why: "The blue one only lived inside paint. The outside one never changed.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let count = 1;
function add() {
  count = count + 1;
}
add();
console.log(count);`,
      options: ["2", "1", "undefined", "NaN"],
      why: "There is no let inside add, so it changes the outside count.",
      prints: true
    },
    {
      prompt: "Where can you use a variable declared with let inside a function?",
      options: [
        "Only inside that function",
        "Anywhere in the file",
        "Only on the next line",
        "In every function"
      ],
      why: "Local variables disappear when the function finishes."
    }
  ],
  20: [
    {
      prompt: "What does this print?",
      code: `function triple(n) {
  return n * 3;
}
console.log(triple(4));`,
      options: ["12", "4", "7", "undefined"],
      why: "The call is replaced by the value it returns: 12.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `function add(a, b) {
  a + b;
}
console.log(add(2, 2));`,
      options: ["undefined", "4", "22", "NaN"],
      why: "The sum was worked out but never returned.",
      prints: true
    },
    {
      prompt: "What happens to lines after a return that has run?",
      options: [
        "They are skipped",
        "They run as normal",
        "They run twice",
        "They cause an error"
      ],
      why: "return ends the function on the spot."
    }
  ],
  21: [
    {
      prompt: "In a queue, who is served first?",
      options: [
        "The one who came first",
        "The one who came last",
        "Whoever is in the middle",
        "A random one"
      ],
      why: "First in, first out, the same as a fair line at a bank."
    },
    {
      prompt: "Which pair of methods makes an array act like a queue?",
      options: ["push and shift", "push and pop", "unshift and shift", "pop and shift"],
      why: "Join at the back with push, leave from the front with shift."
    },
    {
      prompt: "What does this print?",
      code: `let q = ["A", "B"];
q.push("C");
q.shift();
console.log(q[0]);`,
      options: ["B", "A", "C", "undefined"],
      why: "A left from the front, so B is now first.",
      prints: true
    }
  ],
  22: [
    {
      prompt: "What is the shortest correct body for isTeen(age)?",
      options: [
        "return age > 12 && age < 20;",
        "if (age > 12) return true;",
        "return true;",
        "age > 12 && age < 20;"
      ],
      why: "The comparison is already true or false, so return it."
    },
    {
      prompt: "What does this print?",
      code: `function check(n) {
  if (n < 0) return "bad";
  return "good";
}
console.log(check(-1));`,
      options: ["bad", "good", "bad good", "undefined"],
      why: "-1 is below 0, so the function returns early.",
      prints: true
    },
    {
      prompt: "Why return early?",
      options: [
        "To deal with bad input before the main work",
        "To make the function run again",
        "To print a value",
        "To skip the parameters"
      ],
      why: "Guards at the top keep the rest of the function simple."
    }
  ]
};
