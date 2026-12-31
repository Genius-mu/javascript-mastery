import type { ByLesson, Example } from "../types.ts";

export const functionsExamples: ByLesson<Example[]> = {
  17: [
    {
      title: "Write once, use many times",
      note: "Nothing prints until you call the function with ().",
      code: `function ringBell() {
  console.log("Ding!");
}

ringBell();
ringBell();
ringBell();`
    },
    {
      title: "Group steps under one name",
      note: "One call runs every line inside.",
      code: `function makeTea() {
  console.log("Boil water");
  console.log("Add tea bag");
  console.log("Add milk");
}

makeTea();`
    },
    {
      title: "Functions can call functions",
      note: "Small pieces make bigger ones easy to read.",
      code: `function wakeUp() {
  console.log("Wake up");
}
function eat() {
  console.log("Eat breakfast");
}
function morning() {
  wakeUp();
  eat();
}

morning();`
    }
  ],
  18: [
    {
      title: "Give it an input",
      note: "name is a parameter. Ada and Musa are the arguments.",
      code: `function greet(name) {
  console.log("Good morning, " + name);
}

greet("Ada");
greet("Musa");`
    },
    {
      title: "Two inputs, in order",
      note: "The first argument goes to the first parameter. Swapping them changes the answer.",
      code: `function subtract(a, b) {
  console.log(a - b);
}

subtract(10, 3);
subtract(3, 10);`
    },
    {
      title: "Leave one out",
      note: "A missing argument becomes undefined.",
      code: `function order(food, drink) {
  console.log(food, "and", drink);
}

order("suya", "zobo");
order("suya");`
    }
  ],
  19: [
    {
      title: "Outside is visible inside",
      note: "Functions can read variables declared outside them.",
      code: `let shopName = "Mama Tee";

function showSign() {
  console.log("Welcome to " + shopName);
}

showSign();`
    },
    {
      title: "Inside stays inside",
      note: "secret only exists while the function runs.",
      code: `function hide() {
  let secret = "under the mat";
  console.log(secret);
}

hide();
console.log(typeof secret);`
    },
    {
      title: "Same name, two boxes",
      note: "The local volume hides the global one and leaves it unchanged.",
      code: `let volume = 3;

function party() {
  let volume = 10;
  console.log("Inside:", volume);
}

party();
console.log("Outside:", volume);`
    }
  ],
  20: [
    {
      title: "Hand back an answer",
      note: "return sends the value to the place that called the function.",
      code: `function double(n) {
  return n * 2;
}

let result = double(21);
console.log(result);`
    },
    {
      title: "Use the answer right away",
      note: "A call can sit anywhere a value can.",
      code: `function addVat(price) {
  return price + price * 0.075;
}

console.log(addVat(1000));
console.log(addVat(1000) + addVat(2000));`
    },
    {
      title: "No return means undefined",
      note: "Printing a value is not the same as returning it.",
      code: `function shout(text) {
  console.log(text + "!");
}

let answer = shout("Goal");
console.log(answer);`
    }
  ],
  21: [
    {
      title: "A bank queue",
      note: "People join at the back with push and leave from the front with shift.",
      code: `let queue = ["Ada", "Bayo"];
queue.push("Chika");
console.log(queue);

let next = queue.shift();
console.log("Now serving", next);
console.log(queue);`
    },
    {
      title: "Put it in a function",
      note: "The array you pass in is the same array, so the change stays.",
      code: `function join(queue, person) {
  queue.push(person);
  return queue.length;
}

let line = ["Ada"];
console.log("Your number is", join(line, "Bayo"));
console.log(line);`
    },
    {
      title: "Serve until it is empty",
      note: "The loop ends when nobody is left in the array.",
      code: `let printJobs = ["CV", "Ticket", "Photo"];

while (printJobs.length > 0) {
  console.log("Printing", printJobs.shift());
}
console.log("Jobs left:", printJobs.length);`
    }
  ],
  22: [
    {
      title: "Return the comparison",
      note: "The comparison is already true or false, so return it directly.",
      code: `function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(20));
console.log(isAdult(12));`
    },
    {
      title: "Leave early",
      note: "return ends the function, so the lines below it never run.",
      code: `function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

console.log(divide(10, 2));
console.log(divide(10, 0));`
    },
    {
      title: "Several guards",
      note: "Deal with the problems first and the main work stays simple.",
      code: `function withdraw(balance, amount) {
  if (amount <= 0) return "Enter a real amount";
  if (amount > balance) return "Not enough money";
  return "New balance: " + (balance - amount);
}

console.log(withdraw(5000, 0));
console.log(withdraw(5000, 9000));
console.log(withdraw(5000, 2000));`
    }
  ]
};
