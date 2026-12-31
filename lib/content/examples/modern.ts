import type { ByLesson, Example } from "../types.ts";

export const modernExamples: ByLesson<Example[]> = {
  32: [
    {
      title: "A random decimal",
      note: "Run it a few times. It is always from 0 up to, but never reaching, 1.",
      code: `console.log(Math.random());
console.log(Math.random());`
    },
    {
      title: "Flip a coin",
      note: "Half of the results land below 0.5.",
      code: `if (Math.random() < 0.5) {
  console.log("Heads");
} else {
  console.log("Tails");
}`
    },
    {
      title: "Between any two numbers",
      note: "The + 1 makes sure the highest number can come up.",
      code: `function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomBetween(1, 100));
console.log(randomBetween(5, 7));`
    }
  ],
  33: [
    {
      title: "Text into a number",
      note: "With text, + joins. After parseInt, + adds.",
      code: `let typed = "25";
console.log(typed + 5);
console.log(parseInt(typed, 10) + 5);`
    },
    {
      title: "It stops at the first letter",
      note: "Useful for sizes like 16px. If there is no number at the start, you get NaN.",
      code: `console.log(parseInt("16px", 10));
console.log(parseInt("3.99", 10));
console.log(parseInt("hello", 10));`
    },
    {
      title: "Other number systems",
      note: "The second value, the radix, says which system the text uses.",
      code: `console.log(parseInt("1010", 2));
console.log(parseInt("ff", 16));
console.log((10).toString(2));`
    }
  ],
  34: [
    {
      title: "if and else on one line",
      note: "Read ? as then, and : as otherwise.",
      code: `let age = 16;
let ticket = age < 18 ? "Child" : "Adult";
console.log(ticket);`
    },
    {
      title: "Fix the plural",
      note: "Change count to 1 and run it again.",
      code: `let count = 3;
console.log(count + (count === 1 ? " message" : " messages"));`
    },
    {
      title: "Chain with care",
      note: "Two levels can still be readable. Beyond that, use if.",
      code: `let score = 72;
let medal = score >= 90 ? "gold" : score >= 70 ? "silver" : "bronze";
console.log(medal);`
    }
  ],
  35: [
    {
      title: "let stays in its block",
      note: "var leaks out of the braces. let does not.",
      code: `if (true) {
  var oldWay = "I leaked out";
  let newWay = "I stayed inside";
}
console.log(oldWay);
console.log(typeof newWay);`
    },
    {
      title: "const still lets contents change",
      note: "const locks the name, not what is inside the object.",
      code: `const cart = { items: 1 };
cart.items = 5;
console.log(cart);`
    },
    {
      title: "Freeze the contents",
      note: "The change is ignored. In strict code it would throw an error instead.",
      code: `const settings = Object.freeze({ theme: "dark" });
settings.theme = "light";
settings.font = "big";
console.log(settings);`
    }
  ],
  36: [
    {
      title: "The short way to write it",
      note: "All three do the same job.",
      code: `const addA = function (a, b) {
  return a + b;
};
const addB = (a, b) => {
  return a + b;
};
const addC = (a, b) => a + b;

console.log(addA(2, 3), addB(2, 3), addC(2, 3));`
    },
    {
      title: "Give a default",
      note: "The default is used only when the argument is missing.",
      code: `const greet = (name = "friend") => "Hi " + name;

console.log(greet("Tolu"));
console.log(greet());`
    },
    {
      title: "Arrows inside array methods",
      note: "This is where you will use them most.",
      code: `const prices = [500, 1200, 300];

console.log(prices.map((p) => p * 2));
console.log(prices.filter((p) => p > 400));`
    }
  ],
  37: [
    {
      title: "Rest collects",
      note: "However many arguments you pass, numbers holds them all.",
      code: `function sum(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}

console.log(sum(1, 2));
console.log(sum(1, 2, 3, 4));`
    },
    {
      title: "Spread unpacks",
      note: "Math.max wants separate numbers, not an array.",
      code: `const scores = [40, 95, 70];
console.log(Math.max(...scores));

const all = ["Ada", ...["Bola", "Chidi"], "Dayo"];
console.log(all);`
    },
    {
      title: "Copy without linking",
      note: "same points at the original. copy is a new array.",
      code: `const original = [1, 2];
const same = original;
const copy = [...original];

original.push(3);
console.log("same:", same);
console.log("copy:", copy);`
    }
  ],
  38: [
    {
      title: "Pull out properties",
      note: "The variable names must match the property names.",
      code: `const phone = { brand: "Infinix", ram: 8 };
const { brand, ram } = phone;
console.log(brand, ram);`
    },
    {
      title: "Rename and set a default",
      note: "name: userName means take name and call it userName.",
      code: `const account = { name: "Seyi" };
const { name: userName, role = "guest" } = account;
console.log(userName, role);`
    },
    {
      title: "Arrays go by position",
      note: "You can even swap two variables without a spare one.",
      code: `const [first, , third] = ["gold", "silver", "bronze"];
console.log(first, third);

let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);`
    }
  ],
  39: [
    {
      title: "Drop values into text",
      note: "Use backticks, and put each value inside \${ }.",
      code: `const name = "Amaka";
const points = 120;
console.log(\`\${name} has \${points} points\`);`
    },
    {
      title: "Do sums inside",
      note: "Anything that gives a value can go in the braces.",
      code: `const price = 1500;
const qty = 3;
console.log(\`Total: \${price * qty}\`);
console.log(\`Paid? \${qty > 0 ? "yes" : "no"}\`);`
    },
    {
      title: "Many lines at once",
      note: "Line breaks are kept exactly as you typed them.",
      code: `const customer = "Uche";
const message = \`Hi \${customer},
Your order is ready.
Come and pick it up.\`;
console.log(message);`
    }
  ],
  40: [
    {
      title: "Skip the repeat",
      note: "When the variable and property share a name, write it once.",
      code: `const name = "Lekki";
const zone = "Island";

const place = { name, zone };
console.log(place);`
    },
    {
      title: "Methods without the word function",
      note: "this means the object the method was called on.",
      code: `const counter = {
  value: 0,
  add() {
    this.value++;
    return this.value;
  }
};
console.log(counter.add());
console.log(counter.add());`
    },
    {
      title: "Return a ready object",
      note: "A function that builds objects reads nicely with both shortcuts.",
      code: `function makePlayer(name, level = 1) {
  return {
    name,
    level,
    describe() {
      return this.name + " is on level " + this.level;
    }
  };
}

const p = makePlayer("Nneka", 4);
console.log(p.describe());`
    }
  ],
  41: [
    {
      title: "A class is a mould",
      note: "Each new Dog gets its own name.",
      code: `class Dog {
  constructor(name) {
    this.name = name;
  }
}

const a = new Dog("Bingo");
const b = new Dog("Rex");
console.log(a.name, b.name);`
    },
    {
      title: "Give it something to do",
      note: "Methods go in the class body, after the constructor.",
      code: `class Wallet {
  constructor(balance) {
    this.balance = balance;
  }
  spend(amount) {
    this.balance -= amount;
    return this.balance;
  }
}

const mine = new Wallet(5000);
console.log(mine.spend(1200));
console.log(mine.spend(800));`
    },
    {
      title: "Build on another class",
      note: "extends copies the parent's abilities. super runs the parent's constructor.",
      code: `class Animal {
  constructor(name) {
    this.name = name;
  }
  eat() {
    return this.name + " is eating";
  }
}
class Bird extends Animal {
  fly() {
    return this.name + " is flying";
  }
}

const parrot = new Bird("Kiki");
console.log(parrot.eat());
console.log(parrot.fly());`
    }
  ],
  42: [
    {
      title: "Read it like a property",
      note: "area is worked out each time, and you call it without ().",
      code: `class Room {
  constructor(width, length) {
    this.width = width;
    this.length = length;
  }
  get area() {
    return this.width * this.length;
  }
}

const room = new Room(4, 5);
console.log(room.area);
room.width = 10;
console.log(room.area);`
    },
    {
      title: "Check before saving",
      note: "The setter turns away bad values.",
      code: `class Person {
  constructor(age) {
    this.age = age;
  }
  get age() {
    return this._age;
  }
  set age(value) {
    if (value < 0) {
      console.log("Age cannot be negative");
      return;
    }
    this._age = value;
  }
}

const p = new Person(20);
p.age = -5;
console.log(p.age);`
    },
    {
      title: "Convert on the way in and out",
      note: "Only Celsius is stored. Fahrenheit is calculated from it.",
      code: `class Weather {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get fahrenheit() {
    return this.celsius * 1.8 + 32;
  }
  set fahrenheit(f) {
    this.celsius = (f - 32) / 1.8;
  }
}

const today = new Weather(30);
console.log(today.fahrenheit);
today.fahrenheit = 50;
console.log(today.celsius);`
    }
  ],
  43: [
    {
      title: "Named exports",
      note: "Put export in front of anything another file may need.",
      code: `// file: money.js
export const currency = "NGN";
export function format(amount) {
  return currency + " " + amount;
}

console.log(format(2500));`
    },
    {
      title: "Import what you need",
      note: "This runner has only one file, so the import line shows how it looks in a real project.",
      code: `// file: app.js
// import { add, subtract } from "./math.js";

// Pretend these came from math.js
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

console.log(add(4, 6));
console.log(subtract(4, 6));`
    },
    {
      title: "One default per file",
      note: "A default export is imported without braces, under any name you like.",
      code: `// file: greet.js
export default function greet(name) {
  return \`Welcome, \${name}\`;
}

// file: app.js
// import sayHello from "./greet.js";
console.log(greet("Mustapha"));`
    }
  ]
};
