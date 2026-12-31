import type { ByLesson, Question } from "../types.ts";

export const modernQuiz: ByLesson<Question[]> = {
  32: [
    {
      prompt: "What can Math.random() give you?",
      options: [
        "A decimal from 0 up to, but not including, 1",
        "A whole number from 0 to 1",
        "A decimal from 0 to 10",
        "A whole number from 1 to 100"
      ],
      why: "It can be 0, but it never reaches 1."
    },
    {
      prompt: "What does this print?",
      code: `console.log(Math.floor(4.9));`,
      options: ["4", "5", "4.9", "0"],
      why: "floor always goes down to the nearest whole number.",
      prints: true
    },
    {
      prompt: "Which one picks a random position in an array called list?",
      options: [
        "Math.floor(Math.random() * list.length)",
        "Math.random() * list.length",
        "Math.floor(Math.random()) * list.length",
        "Math.random(list.length)"
      ],
      why: "Multiply first, then round down, so you get 0 up to length - 1."
    }
  ],
  33: [
    {
      prompt: "What does this print?",
      code: `console.log(parseInt("42 apples", 10));`,
      options: ["42", "NaN", "42 apples", "0"],
      why: "parseInt reads digits until it meets something else.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `console.log(parseInt("11", 2));`,
      options: ["3", "11", "2", "22"],
      why: "In binary, 11 means 2 + 1.",
      prints: true
    },
    {
      prompt: "What does the second value in parseInt(text, 10) mean?",
      options: [
        "Read it as a normal base 10 number",
        "Read only 10 characters",
        "Add 10 to the answer",
        "Round to 10 decimals"
      ],
      why: "It is the radix, the number system the text is written in."
    }
  ],
  34: [
    {
      prompt: "What does this print?",
      code: `let age = 20;
console.log(age >= 18 ? "in" : "out");`,
      options: ["in", "out", "true", "20"],
      why: "The condition is true, so you get the value after the question mark.",
      prints: true
    },
    {
      prompt: "In a ? b : c, when do you get c?",
      options: ["When a is false", "When a is true", "When b is false", "Always"],
      why: "The part after the colon is the otherwise."
    },
    {
      prompt: "When is a normal if better than a ternary?",
      options: [
        "When there are several steps to run",
        "When you choose between two values",
        "When the condition is short",
        "When you use const"
      ],
      why: "A ternary picks a value. For several steps, if is easier to read."
    }
  ],
  35: [
    {
      prompt: "What does this print?",
      code: `const user = { name: "Ola" };
user.name = "Ola B";
console.log(user.name);`,
      options: ["Ola B", "Ola", "undefined", "An error"],
      why: "const stops you replacing user, not changing what is inside.",
      prints: true
    },
    {
      prompt: "Which one stops changes to an object's properties?",
      options: ["Object.freeze(obj)", "const obj", "obj.lock()", "let obj"],
      why: "freeze locks the contents. const only locks the name."
    },
    {
      prompt: "Why do people avoid var today?",
      options: [
        "It ignores blocks such as if and for",
        "It is slower to type",
        "It only holds numbers",
        "Browsers removed it"
      ],
      why: "var leaks out of the braces, which causes confusing bugs."
    }
  ],
  36: [
    {
      prompt: "Which arrow function returns n + 1?",
      options: ["(n) => n + 1", "(n) => { n + 1 }", "n -> n + 1", "=> (n) n + 1"],
      why: "Once you add braces, you must write return yourself."
    },
    {
      prompt: "What does this print?",
      code: `const tip = (bill, rate = 10) => bill * rate / 100;
console.log(tip(2000));`,
      options: ["200", "20", "NaN", "2000"],
      why: "rate was not passed, so the default 10 is used.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `const f = (x) => { x * 2; };
console.log(f(4));`,
      options: ["undefined", "8", "4", "NaN"],
      why: "There are braces but no return.",
      prints: true
    }
  ],
  37: [
    {
      prompt: "What does this print?",
      code: `const a = [1, 2];
const b = [...a, 3];
console.log(b.length);`,
      options: ["3", "2", "1", "4"],
      why: "Spread unpacks 1 and 2, then 3 is added.",
      prints: true
    },
    {
      prompt: "In function list(...items), what is items?",
      options: [
        "An array of every argument",
        "The first argument",
        "The number of arguments",
        "A string"
      ],
      why: "Rest gathers all the arguments into one real array."
    },
    {
      prompt: "What does this print?",
      code: `const first = [1];
const second = first;
second.push(2);
console.log(first.length);`,
      options: ["2", "1", "0", "undefined"],
      why: "Both names point at the same array. [...first] would have made a copy.",
      prints: true
    }
  ],
  38: [
    {
      prompt: "What does this print?",
      code: `const { b } = { a: 1, b: 2 };
console.log(b);`,
      options: ["2", "1", "undefined", "b"],
      why: "Objects are unpacked by name, not by position.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `const [, second] = ["x", "y", "z"];
console.log(second);`,
      options: ["y", "x", "z", "undefined"],
      why: "The empty space before the comma skips the first item.",
      prints: true
    },
    {
      prompt: "How do you pull out name and call it title?",
      options: [
        "const { name: title } = book",
        "const { title: name } = book",
        "const { name = title } = book",
        "const { name, title } = book"
      ],
      why: "Read the colon as: take name, call it title."
    }
  ],
  39: [
    {
      prompt: "Which marks do template literals use?",
      options: ["Backticks ` `", "Double quotes", "Single quotes", "Brackets"],
      why: "Normal quotes print ${name} exactly as it is typed."
    },
    {
      prompt: "What does this print?",
      code: `const n = 4;
console.log(\`\${n} x 2 = \${n * 2}\`);`,
      options: ["4 x 2 = 8", "n x 2 = n * 2", "4 x 2 = n * 2", "8"],
      why: "Each ${ } is worked out and dropped into the text.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `const name = "Eze";
console.log("Hi \${name}");`,
      options: ["Hi ${name}", "Hi Eze", "Hi name", "Hi undefined"],
      why: "Those are double quotes, so nothing is filled in.",
      prints: true
    }
  ],
  40: [
    {
      prompt: "const x = 1. What is { x } short for?",
      options: ["{ x: x }", '{ x: "x" }', "{ 1: x }", "[x]"],
      why: "The variable name becomes the property name."
    },
    {
      prompt: "Which one is a method written the short way?",
      options: [
        "{ run() { } }",
        "{ run: function() { } }",
        "{ function run() { } }",
        "{ run => { } }"
      ],
      why: "Drop the colon and the word function."
    },
    {
      prompt: "What does this print?",
      code: `const cat = {
  name: "Tiger",
  hello() {
    return this.name;
  }
};
console.log(cat.hello());`,
      options: ["Tiger", "undefined", "this.name", "cat"],
      why: "this is the object before the dot: cat.",
      prints: true
    }
  ],
  41: [
    {
      prompt: "When does the constructor run?",
      options: [
        "Every time you use new",
        "Once when the page loads",
        "When you call a method",
        "Only if you call it by name"
      ],
      why: "new makes the object, and the constructor fills it in."
    },
    {
      prompt: "What does this print?",
      code: `class Cup {
  constructor(size) {
    this.size = size;
  }
}
const mine = new Cup("large");
console.log(mine.size);`,
      options: ["large", "size", "undefined", "Cup"],
      why: "The argument was saved on this.size.",
      prints: true
    },
    {
      prompt: "class Taxi extends Car. What does Taxi get?",
      options: [
        "Everything Car can do",
        "Only Car's name",
        "Nothing until you copy it",
        "Only the constructor"
      ],
      why: "extends hands down the methods, and you add more on top."
    }
  ],
  42: [
    {
      prompt: "A class has get total(). How do you read it?",
      options: ["cart.total", "cart.total()", "cart.get.total", "get cart.total"],
      why: "A getter looks like a normal property from the outside."
    },
    {
      prompt: "What does this print?",
      code: `class Box {
  constructor(w) { this.w = w; }
  get double() { return this.w * 2; }
}
const b = new Box(3);
b.w = 5;
console.log(b.double);`,
      options: ["10", "6", "3", "undefined"],
      why: "The getter runs again each time, so it uses the new width.",
      prints: true
    },
    {
      prompt: "What is a setter good for?",
      options: [
        "Checking a value before it is saved",
        "Making code run faster",
        "Deleting a property",
        "Creating a new class"
      ],
      why: "It lets you refuse or tidy up a bad value."
    }
  ],
  43: [
    {
      prompt: "math.js has export const add. How do you bring it in?",
      options: [
        'import { add } from "./math.js"',
        'import add from "./math.js"',
        'include { add } "./math.js"',
        'export { add } from "./math.js"'
      ],
      why: "Named exports need braces when you import them."
    },
    {
      prompt: "How many default exports can one file have?",
      options: ["One", "Two", "As many as you like", "None"],
      why: "Named exports can be many. The default is just one."
    },
    {
      prompt: "Why split code into modules?",
      options: [
        "Small files are easier to find, reuse and test",
        "Browsers cannot read long files",
        "It hides bugs",
        "Functions need their own file"
      ],
      why: "Each file does one job and shares only what others need."
    }
  ]
};
