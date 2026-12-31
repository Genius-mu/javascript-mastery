import type { ByLesson, Example } from "../types.ts";

export const basicsExamples: ByLesson<Example[]> = {
  1: [
    {
      title: "Explain a line",
      note: "Everything after // is skipped, so only the price prints.",
      code: `// Price of one plate of jollof, in naira
let price = 2500;
console.log(price); // comments can sit after code too`
    },
    {
      title: "Switch code off",
      note: "Putting // in front of a line stops it running without deleting it.",
      code: `console.log("This runs");
// console.log("This does not run");
console.log("This runs too");`
    },
    {
      title: "Describe a whole block",
      note: "/* and */ wrap as many lines as you need.",
      code: `/*
  Delivery fee
  Free for big orders, flat fee for the rest.
*/
let fee = 1500;
console.log("Fee:", fee);`
    }
  ],
  2: [
    {
      title: "Text, number, true or false",
      note: "typeof tells you which type a value has.",
      code: `let city = "Lagos";
let people = 16000000;
let isCoastal = true;
console.log(typeof city);
console.log(typeof people);
console.log(typeof isCoastal);`
    },
    {
      title: "let can change, const cannot",
      note: "Remove the // on the last line and run it again to see the error.",
      code: `let score = 0;
score = 10;
console.log(score);

const birthYear = 2001;
console.log(birthYear);
// birthYear = 2002;`
    },
    {
      title: "Empty on purpose, or not set yet",
      note: "undefined means nobody gave it a value. null means you chose to leave it empty.",
      code: `let nickname;
let middleName = null;
console.log(nickname);
console.log(middleName);`
    }
  ],
  3: [
    {
      title: "Right side goes into left side",
      note: "JavaScript works out 5 + 3 first, then stores the answer in total.",
      code: `let total = 5 + 3;
console.log(total);`
    },
    {
      title: "Copy a value",
      note: "b keeps its own copy, so changing a afterwards does not touch b.",
      code: `let a = 7;
let b = a;
a = 100;
console.log("a is", a);
console.log("b is", b);`
    },
    {
      title: "Swap two values",
      note: "You need a third variable to hold one value while you swap.",
      code: `let left = "tea";
let right = "coffee";

let spare = left;
left = right;
right = spare;

console.log(left, right);`
    }
  ],
  4: [
    {
      title: "Maths with nothing gives NaN",
      note: "NaN means Not a Number. It usually points to a variable you forgot to set.",
      code: `let points;
console.log(points + 5);

points = 0;
console.log(points + 5);`
    },
    {
      title: "Capital letters matter",
      note: "userName and username are two different variables.",
      code: `let userName = "Ada";
let username = "Tunde";
console.log(userName);
console.log(username);`
    },
    {
      title: "Names in camelCase",
      note: "Start small, then capitalise each new word. No spaces, no dashes.",
      code: `let firstName = "Zainab";
let totalOrderPrice = 4200;
let isLoggedIn = false;
console.log(firstName, totalOrderPrice, isLoggedIn);`
    }
  ],
  5: [
    {
      title: "The four basics",
      note: "Use * to multiply and / to divide.",
      code: `console.log(12 + 4);
console.log(12 - 4);
console.log(12 * 4);
console.log(12 / 4);`
    },
    {
      title: "Up by one, down by one",
      note: "++ adds 1 and -- takes away 1.",
      code: `let seats = 14;
seats--;
seats--;
console.log("After two people sit:", seats);
seats++;
console.log("After one gets down:", seats);`
    },
    {
      title: "Brackets go first",
      note: "Multiplication happens before addition unless you add brackets.",
      code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);`
    }
  ],
  6: [
    {
      title: "Is it even?",
      note: "% gives what is left after dividing. An even number leaves 0.",
      code: `console.log(10 % 2);
console.log(7 % 2);
console.log(17 % 5);`
    },
    {
      title: "Shorter updates",
      note: "wallet += 500 is the short way to write wallet = wallet + 500.",
      code: `let wallet = 1000;
wallet += 500;
console.log(wallet);
wallet -= 200;
console.log(wallet);
wallet *= 2;
console.log(wallet);`
    },
    {
      title: "Decimals can surprise you",
      note: "Computers store decimals in binary, so round before you show money.",
      code: `let sum = 0.1 + 0.2;
console.log(sum);
console.log(sum.toFixed(2));`
    }
  ],
  7: [
    {
      title: "Join text with +",
      note: "Add the space yourself. JavaScript will not do it for you.",
      code: `let first = "Mama";
let last = "Put";
console.log(first + last);
console.log(first + " " + last);`
    },
    {
      title: "Quotes inside quotes",
      note: "A backslash says: this quote is part of the text.",
      code: `let line = "She said \\"come and eat\\"";
console.log(line);

let simpler = 'She said "come and eat"';
console.log(simpler);`
    },
    {
      title: "New lines and growing text",
      note: "\\n starts a new line, and += adds to the end.",
      code: `let receipt = "Rice: 1500";
receipt += "\\nChicken: 2000";
receipt += "\\nTotal: 3500";
console.log(receipt);`
    }
  ],
  8: [
    {
      title: "Count the characters",
      note: "Spaces count too.",
      code: `console.log("Lagos".length);
console.log("Port Harcourt".length);`
    },
    {
      title: "Pick one letter",
      note: "Counting starts at 0, so the first letter is [0].",
      code: `let word = "coda";
console.log(word[0]);
console.log(word[2]);
console.log(word[word.length - 1]);`
    },
    {
      title: "You cannot edit one letter",
      note: "Strings never change in place. Build a new one instead.",
      code: `let word = "cat";
word[0] = "b";
console.log(word);

word = "b" + word[1] + word[2];
console.log(word);`
    }
  ]
};
