import type { ByLesson, Question } from "../types.ts";

export const objectsQuiz: ByLesson<Question[]> = {
  23: [
    {
      prompt: "What does this print?",
      code: `let car = { make: "Honda", year: 2015 };
console.log(car.year);`,
      options: ["2015", "Honda", "year", "undefined"],
      why: "car.year reads the value stored under year.",
      prints: true
    },
    {
      prompt: 'How do you read the property called "home town"?',
      options: [
        'person["home town"]',
        "person.home town",
        "person.home.town",
        "person[home town]"
      ],
      why: "A name with a space needs brackets and quotes."
    },
    {
      prompt: "What does this print?",
      code: `let pet = { name: "Milo" };
console.log(pet.age);`,
      options: ["undefined", "null", "Milo", "0"],
      why: "Reading a property that does not exist gives undefined, not an error.",
      prints: true
    }
  ],
  24: [
    {
      prompt: "What does this print?",
      code: `let game = { lives: 3 };
game.lives -= 1;
console.log(game.lives);`,
      options: ["2", "3", "1", "undefined"],
      why: "Properties can be updated just like variables.",
      prints: true
    },
    {
      prompt: "How do you add a city to user?",
      options: [
        'user.city = "Jos"',
        'user.add("city", "Jos")',
        'user.push("Jos")',
        'city.user = "Jos"'
      ],
      why: "Assigning to a new name creates the property. push is for arrays."
    },
    {
      prompt: "Which line removes the property completely?",
      options: [
        "delete user.password",
        "user.password = null",
        'user.password = ""',
        "remove user.password"
      ],
      why: "Setting null or empty text keeps the property. delete takes it away."
    }
  ],
  25: [
    {
      prompt: "What does this print?",
      code: `const codes = { a: 1, b: 2 };
console.log(codes["c"] || "none");`,
      options: ["none", "undefined", "2", "c"],
      why: "codes.c is undefined, so || moves on to the backup.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `const stock = { milk: 0 };
console.log(stock.hasOwnProperty("milk"));`,
      options: ["true", "false", "0", "undefined"],
      why: "The key exists, even though its value is 0.",
      prints: true
    },
    {
      prompt: "When is a lookup object a good idea?",
      options: [
        "When each input has one fixed answer",
        "When you need items in order",
        "When you need a random number",
        "When you have only one value"
      ],
      why: "Country to capital, word to meaning, code to name: all are lookups."
    }
  ],
  26: [
    {
      prompt: "What does this print?",
      code: `let shop = { items: ["rice", "beans"] };
console.log(shop.items[1]);`,
      options: ["beans", "rice", "undefined", "items"],
      why: "Go into items, then take position 1.",
      prints: true
    },
    {
      prompt: "What does this print?",
      code: `let users = [{ name: "Ada" }, { name: "Obi" }];
console.log(users[0].name);`,
      options: ["Ada", "Obi", "name", "undefined"],
      why: "Position 0 is the first object, and .name reads from it.",
      prints: true
    },
    {
      prompt: "What does ?. do in user.address?.city?",
      options: [
        "Gives undefined if address is missing",
        "Asks the user a question",
        "Creates an address",
        "Checks whether city is true"
      ],
      why: "Without it, reading city from a missing address would crash."
    }
  ],
  27: [
    {
      prompt: "prop holds the text \"artist\". Which line changes record.artist?",
      options: [
        'record[prop] = "Asa"',
        'record.prop = "Asa"',
        'record["prop"] = "Asa"',
        'prop.record = "Asa"'
      ],
      why: "record.prop looks for a property that is really called prop."
    },
    {
      prompt: "Why check that record.tracks exists before you push?",
      options: [
        "push on undefined crashes",
        "push only works once",
        "To sort the tracks",
        "To make the array longer"
      ],
      why: "If the list is not there yet, create it first with []."
    },
    {
      prompt: "What does this print?",
      code: `const r = { a: 1, b: 2 };
delete r.a;
console.log(Object.keys(r).length);`,
      options: ["1", "2", "0", "undefined"],
      why: "Only b is left, so there is one key.",
      prints: true
    }
  ]
};
