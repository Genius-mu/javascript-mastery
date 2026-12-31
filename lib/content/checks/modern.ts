import type { ByLesson, Check } from "../types.ts";

const rolls = `Array.from({ length: 600 }, () => rollDice())`;

export const modernChecks: ByLesson<Check[]> = {
  32: [
    { label: "Every roll is a whole number", test: `${rolls}.every((n) => Number.isInteger(n))` },
    { label: "No roll is below 1 or above 6", test: `${rolls}.every((n) => n >= 1 && n <= 6)` },
    { label: "All six numbers can come up", test: `new Set(${rolls}).size === 6` }
  ],
  33: [
    { label: "decimalNum is 7", test: `decimalNum === 7` },
    { label: "You used parseInt with radix 2", test: String.raw`/parseInt\s*\([^)]*,\s*2\s*\)/.test($code)` }
  ],
  34: [
    { label: "50 and above is Pass", test: `getResult(50) === "Pass" && getResult(75) === "Pass"` },
    { label: "Below 50 is Fail", test: `getResult(49) === "Fail"` },
    { label: "You used ? and :", test: String.raw`/\?[^.?][^:]*:/.test($code)` }
  ],
  35: [
    { label: "config is frozen", test: `Object.isFrozen(config)` },
    { label: "theme is still light", test: `Object.isFrozen(config) && config.theme === "light"` }
  ],
  36: [
    { label: "square(4) is 16", test: `square(4) === 16 && $code.includes("=>")` },
    { label: "It is an arrow function", test: `$code.includes("=>") && !$code.includes("function")` },
    { label: "It fits on one line, without return", test: `$code.includes("=>") && !$code.includes("return")` }
  ],
  37: [
    { label: "copy holds 1, 2, 3", test: `copy.join() === "1,2,3"` },
    { label: "copy is a new array", test: `Array.isArray(copy) && copy !== original` },
    { label: "You used the spread operator", test: String.raw`/\.\.\.\s*original/.test($code)` }
  ],
  38: [
    { label: "name is Alice", test: `$code.includes("}") && typeof name === "string" && name === "Alice"` },
    { label: "age is 25", test: `age === 25` },
    { label: "You unpacked both with { }", test: String.raw`/\{[^}]*\}\s*=\s*person/.test($code)` }
  ],
  39: [
    { label: "summary says Item: Book, Price: $15", test: `summary === "Item: Book, Price: $15"` },
    { label: "You used backticks and \${ }", test: "$code.includes('`') && $code.includes('${')" }
  ],
  40: [
    { label: "user has a greet method", test: `typeof user.greet === "function"` },
    { label: "greet() mentions the name", test: `String(user.greet()).includes("Alex")` },
    { label: "It is written the short way", test: String.raw`/\bgreet\s*\([^)]*\)\s*\{/.test($code)` }
  ],
  41: [
    { label: "Car is a class", test: String.raw`/^class\b/.test(Car.toString())` },
    { label: "new Car saves the brand", test: `new Car("Innoson").brand === "Innoson"` },
    { label: "You made a Tesla", test: String.raw`/new\s+Car\(\s*["'${"`"}]Tesla["'${"`"}]\s*\)/.test($code)` }
  ],
  42: [
    { label: "info gives title by author", test: `new Book("Purple Hibiscus", "Chimamanda").info === "Purple Hibiscus by Chimamanda"` },
    { label: "info is a getter", test: `Boolean(Object.getOwnPropertyDescriptor(Book.prototype, "info")?.get)` }
  ],
  43: [
    { label: "add is a named export", test: String.raw`/^\s*export\s+(const|let|function)\s+add\b/m.test($code)` },
    { label: "add(2, 3) is 5", test: `add(2, 3) === 5` },
    { label: "greet is the default export", test: String.raw`/^\s*export\s+default\s+(function\s+)?greet\b/m.test($code)` }
  ]
};
