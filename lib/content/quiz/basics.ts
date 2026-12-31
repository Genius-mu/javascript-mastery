import type { ByLesson, Question } from "../types.ts";

export const basicsQuiz: ByLesson<Question[]> = {
  1: [
    {
      prompt: "What does this print?",
      code: `// console.log("one");
console.log("two");`,
      options: ["two", "one", "one two", "Nothing"],
      why: "The first line starts with //, so JavaScript skips it.",
      prints: true
    },
    {
      prompt: "You want a note that covers four lines. Which one fits best?",
      options: ["/* ... */", "// ...", "# ...", "<!-- ... -->"],
      why: "/* opens the comment and */ closes it, however many lines are between."
    },
    {
      prompt: "What do comments do to the speed of your program?",
      options: [
        "Nothing, they are ignored when the code runs",
        "They slow it down a little",
        "They make it faster",
        "They stop it from running"
      ],
      why: "Comments are for people. JavaScript throws them away before running."
    }
  ],
  2: [
    {
      prompt: "Which keyword makes a variable you cannot reassign?",
      options: ["const", "let", "var", "fixed"],
      why: "Assigning to a const a second time throws an error."
    },
    {
      prompt: "What does this print?",
      code: `let phone;
console.log(phone);`,
      options: ["undefined", "null", "0", "phone"],
      why: "A variable that was declared but never given a value is undefined.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `console.log(typeof "42");`,
      options: ["string", "number", "text", "42"],
      why: "The quotes make it text, even though it looks like a number.",
      prints: true
    }
  ],
  3: [
    {
      prompt: "What does this print?",
      code: `let a = 5;
let b = a;
a = 9;
console.log(b);`,
      options: ["5", "9", "a", "undefined"],
      why: "b copied the value 5. Changing a later does not reach b.",
      prints: true
    },
    {
      prompt: "In let total = 4 + 6, what happens first?",
      options: [
        "4 + 6 is worked out",
        "total becomes 4",
        "total is compared with 10",
        "6 is stored in 4"
      ],
      why: "The right side is always finished before the value is stored on the left."
    },
    {
      prompt: "What does a single = mean?",
      options: ["Store this value", "Is it equal?", "Is it the same type?", "Add these"],
      why: "One equals sign stores. To compare, you use ===."
    }
  ],
  4: [
    {
      prompt: "What does this print?",
      code: `let count;
console.log(count + 1);`,
      options: ["NaN", "1", "undefined", "0"],
      why: "count is undefined, and undefined + 1 is not a number.",
      prints: true
    },
    {
      prompt: "Which name is in camelCase?",
      options: ["totalPrice", "TotalPrice", "total_price", "total-price"],
      why: "First word small, every new word starts with a capital."
    },
    {
      prompt: "You wrote let myScore = 3 and then console.log(myscore). What happens?",
      options: [
        "An error, because myscore was never declared",
        "It prints 3",
        "It prints undefined",
        "It prints NaN"
      ],
      why: "Capital letters count, so myscore is a different name that does not exist."
    }
  ],
  5: [
    {
      prompt: "What does this print?",
      code: `console.log(2 + 3 * 2);`,
      options: ["8", "10", "7", "12"],
      why: "Multiplication goes first: 3 * 2 is 6, then 2 + 6 is 8.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let lives = 3;
lives--;
lives--;
console.log(lives);`,
      options: ["1", "3", "2", "-2"],
      why: "Each -- takes away one, so 3 becomes 2 and then 1.",
      prints: true
    },
    {
      prompt: "Which line adds exactly 1 to score?",
      options: ["score++", "score+", "score + 1", "+1 score"],
      why: "score + 1 works out a value but never stores it. score++ stores it."
    }
  ],
  6: [
    {
      prompt: "What does this print?",
      code: `console.log(14 % 4);`,
      options: ["2", "3.5", "3", "0"],
      why: "4 goes into 14 three times, which is 12, and 2 is left over.",
      prints: true
    },
    {
      prompt: "Which test tells you n is even?",
      options: ["n % 2 === 0", "n / 2 === 0", "n % 2 === 1", "n * 2 === 0"],
      why: "An even number leaves nothing behind when divided by 2."
    },
    {
      prompt: "What does this print?",
      code: `let coins = 10;
coins += 5;
coins *= 2;
console.log(coins);`,
      options: ["30", "20", "25", "17"],
      why: "10 + 5 is 15, then 15 * 2 is 30.",
      prints: true
    }
  ],
  7: [
    {
      prompt: "What does this print?",
      code: `console.log("Good" + "Morning");`,
      options: ["GoodMorning", "Good Morning", "Good+Morning", "NaN"],
      why: "+ joins the text exactly as it is, with no space added.",
      prints: true
    },
    {
      prompt: "What does \\n do inside a string?",
      options: ["Starts a new line", "Prints the letter n", "Adds a space", "Ends the string"],
      why: "The backslash gives the n a special meaning: new line."
    },
    {
      prompt: "What does this print?",
      code: `console.log("5" + 3);`,
      options: ["53", "8", "5 3", "NaN"],
      why: "When one side is text, + joins. The 3 becomes text too.",
      prints: true
    }
  ],
  8: [
    {
      prompt: "What does this print?",
      code: `let word = "phone";
console.log(word[1]);`,
      options: ["h", "p", "o", "e"],
      why: "Counting starts at 0, so [1] is the second letter.",
      prints: true
    },
    {
      prompt: "How do you get the last letter of any word?",
      options: ["word[word.length - 1]", "word[word.length]", "word[-1]", "word[last]"],
      why: "The last position is always one less than the length."
    },
    {
      prompt: "What does this print?",
      code: `let word = "bag";
word[0] = "r";
console.log(word);`,
      options: ["bag", "rag", "r", "undefined"],
      why: "A string cannot be edited letter by letter, so nothing changes.",
      prints: true
    }
  ]
};
