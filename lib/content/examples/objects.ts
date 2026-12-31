import type { ByLesson, Example } from "../types.ts";

export const objectsExamples: ByLesson<Example[]> = {
  23: [
    {
      title: "Describe one thing",
      note: "Each property has a name and a value.",
      code: `let phone = {
  brand: "Tecno",
  storage: 128,
  isCharged: true
};
console.log(phone.brand);
console.log(phone.storage);`
    },
    {
      title: "Names with spaces",
      note: "Use square brackets and quotes when the name is not a single word.",
      code: `let meal = {
  name: "Egusi",
  "cooking time": 60
};
console.log(meal["cooking time"]);`
    },
    {
      title: "Pick the property later",
      note: "Brackets can use a variable. Change field to price and run again.",
      code: `let book = { title: "Things Fall Apart", price: 3500 };
let field = "title";
console.log(book[field]);`
    }
  ],
  24: [
    {
      title: "Update a value",
      note: "Assign to a property that already exists and it changes.",
      code: `let player = { name: "Zee", level: 1 };
player.level = 2;
player.level += 1;
console.log(player);`
    },
    {
      title: "Add something new",
      note: "Assign to a property that does not exist and JavaScript creates it.",
      code: `let profile = { name: "Ife" };
profile.city = "Ibadan";
profile["fav colour"] = "green";
console.log(profile);`
    },
    {
      title: "Remove a property",
      note: "delete takes the name and the value away together.",
      code: `let user = { name: "Sam", password: "1234" };
delete user.password;
console.log(user);
console.log(user.password);`
    }
  ],
  25: [
    {
      title: "Look it up",
      note: "One object can replace a long chain of if statements.",
      code: `const dialCodes = {
  Nigeria: "+234",
  Ghana: "+233",
  Kenya: "+254"
};
console.log(dialCodes["Ghana"]);`
    },
    {
      title: "Have a backup answer",
      note: "A missing key gives undefined, so || supplies a default.",
      code: `const prices = { rice: 1500, beans: 1200 };

function priceOf(food) {
  return prices[food] || "Not on the menu";
}

console.log(priceOf("rice"));
console.log(priceOf("pizza"));`
    },
    {
      title: "Does the key exist?",
      note: "stock.salt is 0, which counts as false. hasOwnProperty still finds it.",
      code: `const stock = { sugar: 12, salt: 0 };
console.log(stock.hasOwnProperty("salt"));
console.log(stock.hasOwnProperty("pepper"));`
    }
  ],
  26: [
    {
      title: "Object inside object",
      note: "Follow the path one dot at a time.",
      code: `let order = {
  id: 7,
  customer: {
    name: "Halima",
    address: { city: "Kano" }
  }
};
console.log(order.customer.address.city);`
    },
    {
      title: "A list of objects",
      note: "This is the shape most data from the internet has.",
      code: `let songs = [
  { title: "Morning", plays: 40 },
  { title: "Night", plays: 95 }
];
console.log(songs[1].title);
songs[0].plays += 1;
console.log(songs[0]);`
    },
    {
      title: "Safe when something is missing",
      note: "?. stops and gives undefined instead of crashing.",
      code: `let users = [
  { name: "Ada", social: { x: "@ada" } },
  { name: "Obi" }
];
console.log(users[0].social?.x);
console.log(users[1].social?.x);`
    }
  ],
  27: [
    {
      title: "Update a record by id",
      note: "The id picks the record, and the property name picks what to change.",
      code: `const records = {
  101: { artist: "Fela", tracks: ["Zombie"] },
  102: { artist: "Asa", tracks: [] }
};

records[102].tracks.push("Jailer");
console.log(records[102]);`
    },
    {
      title: "Create the list if it is missing",
      note: "Without this check, push would crash on undefined.",
      code: `const album = { artist: "Sade" };

if (!album.tracks) {
  album.tracks = [];
}
album.tracks.push("Smooth Operator");
console.log(album);`
    },
    {
      title: "An empty value means remove",
      note: "Watch the title disappear after the second call.",
      code: `function edit(record, prop, value) {
  if (value === "") {
    delete record[prop];
  } else {
    record[prop] = value;
  }
  return record;
}

const cd = { title: "Demo" };
console.log(edit(cd, "year", 2024));
console.log(edit(cd, "title", ""));`
    }
  ]
};
