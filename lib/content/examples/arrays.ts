import type { ByLesson, Example } from "../types.ts";

export const arraysExamples: ByLesson<Example[]> = {
  9: [
    {
      title: "One name, many values",
      note: "An array keeps its items in the order you wrote them.",
      code: `let shopping = ["yam", "eggs", "bread"];
console.log(shopping);
console.log(shopping.length);`
    },
    {
      title: "Mix different types",
      note: "Text, numbers and booleans can share one array.",
      code: `let student = ["Kemi", 21, true];
console.log(student);`
    },
    {
      title: "Arrays inside an array",
      note: "Each inner array is one row, like a small table.",
      code: `let prices = [
  ["yam", 3000],
  ["eggs", 2400]
];
console.log(prices.length);
console.log(prices[0]);`
    }
  ],
  10: [
    {
      title: "Read by position",
      note: "Asking for a position that does not exist gives undefined.",
      code: `let stops = ["Yaba", "Ojota", "Berger"];
console.log(stops[0]);
console.log(stops[2]);
console.log(stops[9]);`
    },
    {
      title: "Replace an item",
      note: "Unlike strings, arrays can be edited in place.",
      code: `let team = ["Ada", "Bola", "Chidi"];
team[1] = "Bisi";
console.log(team);`
    },
    {
      title: "Row, then column",
      note: "The first bracket picks the row and the second picks the item in it.",
      code: `let seats = [
  ["A1", "A2"],
  ["B1", "B2"]
];
console.log(seats[1][0]);
seats[0][1] = "taken";
console.log(seats[0]);`
    }
  ],
  11: [
    {
      title: "Work at the end",
      note: "push adds to the end. pop removes the last item and hands it to you.",
      code: `let plates = ["blue", "white"];
plates.push("green");
console.log(plates);

let top = plates.pop();
console.log("Removed:", top);
console.log(plates);`
    },
    {
      title: "Work at the start",
      note: "shift removes the first item. unshift puts one at the front.",
      code: `let line = ["Ngozi", "Femi"];
let served = line.shift();
console.log("Served:", served);

line.unshift("Grandma");
console.log(line);`
    },
    {
      title: "Undo the last step",
      note: "This is how an undo button works: push every action, pop to go back.",
      code: `let actions = [];
actions.push("type hello");
actions.push("make it bold");
actions.push("delete everything");

console.log("Undo:", actions.pop());
console.log(actions);`
    }
  ],
  12: [
    {
      title: "Only if it is true",
      note: "Change hasTicket to false and run it again.",
      code: `let hasTicket = true;

if (hasTicket) {
  console.log("Welcome in");
}
console.log("Next person");`
    },
    {
      title: "Compare to get true or false",
      note: "A comparison is worth true or false, so it can go straight into an if.",
      code: `let balance = 800;
console.log(balance > 1000);

if (balance < 1000) {
  console.log("Low balance");
}`
    },
    {
      title: "Values that act like false",
      note: "0, empty text, null, undefined and NaN all count as false.",
      code: `let username = "";

if (username) {
  console.log("Hello " + username);
}
if (!username) {
  console.log("Please type your name");
}`
    }
  ],
  13: [
    {
      title: "Loose and strict",
      note: "== converts types before comparing. === does not.",
      code: `console.log(5 == "5");
console.log(5 === "5");`
    },
    {
      title: "Why loose is risky",
      note: "All three of these are true, which is rarely what you meant.",
      code: `console.log(0 == "");
console.log(0 == false);
console.log(null == undefined);`
    },
    {
      title: "Not equal",
      note: "Use !== as the partner of ===.",
      code: `let typed = "1234";
let pin = "1234";
console.log(typed === pin);
console.log(typed !== pin);`
    }
  ],
  14: [
    {
      title: "Both must be true",
      note: "&& is true only when both sides are true.",
      code: `let hasData = true;
let hasBattery = false;
console.log(hasData && hasBattery);

if (hasData && !hasBattery) {
  console.log("Plug in your phone");
}`
    },
    {
      title: "One is enough",
      note: "|| is true when at least one side is true.",
      code: `let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
  console.log("No school today");
}`
    },
    {
      title: "Check a range",
      note: "Write both comparisons in full. 6 <= hour < 12 does not do what it looks like.",
      code: `let hour = 9;
let isMorning = hour >= 6 && hour < 12;
console.log(isMorning);`
    }
  ],
  15: [
    {
      title: "This or that",
      note: "else runs when the if did not.",
      code: `let stock = 0;

if (stock > 0) {
  console.log("Add to cart");
} else {
  console.log("Sold out");
}`
    },
    {
      title: "More than two choices",
      note: "JavaScript stops at the first match and skips the rest.",
      code: `let temp = 31;

if (temp > 35) {
  console.log("Very hot");
} else if (temp > 28) {
  console.log("Warm");
} else {
  console.log("Cool");
}`
    },
    {
      title: "Order matters",
      note: "The first test already catches 95, so gold is never reached.",
      code: `let points = 95;

if (points > 50) {
  console.log("bronze");
} else if (points > 90) {
  console.log("gold");
}
// Swap the two tests to fix it.`
    }
  ],
  16: [
    {
      title: "Match one value",
      note: "break stops the switch once a case has run.",
      code: `let light = "green";

switch (light) {
  case "red":
    console.log("Stop");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Look around");
}`
    },
    {
      title: "Forget the break",
      note: "Without break, JavaScript falls into the next case as well.",
      code: `let size = "S";

switch (size) {
  case "S":
    console.log("Small");
  case "M":
    console.log("Medium");
    break;
  case "L":
    console.log("Large");
}`
    },
    {
      title: "Share one answer",
      note: "Stack cases together when they should do the same thing.",
      code: `let day = "Sunday";

switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}`
    }
  ]
};
