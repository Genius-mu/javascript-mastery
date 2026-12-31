import type { ByLesson, Check } from "../types.ts";

export const functionsChecks: ByLesson<Check[]> = {
  17: [
    { label: "sayHello is a function", test: `typeof sayHello === "function"` },
    { label: "Hello World prints exactly twice", test: `$logs.length === 2 && $logs.every((line) => line === "Hello World")` }
  ],
  18: [
    { label: "multiply takes two inputs", test: `multiply.length === 2` },
    { label: "multiply(4, 5) prints 20", test: `(multiply(4, 5), $logs[$logs.length - 1] === "20")` },
    { label: "It works for other numbers", test: `(multiply(7, 3), $logs[$logs.length - 1] === "21")` }
  ],
  19: [
    { label: "getApp() gives Mobile", test: `getApp() === "Mobile"` },
    { label: "The outside app is still Web", test: `(getApp(), app === "Web" && $code.includes("Mobile"))` }
  ],
  20: [
    { label: "cube(3) is 27", test: `cube(3) === 27` },
    { label: "cube(0) is 0 and cube(-2) is -8", test: `cube(0) === 0 && cube(-2) === -8` }
  ],
  21: [
    { label: "It gives back the first item", test: `nextInLine([1, 2, 3], 4) === 1` },
    { label: "The new item joins at the back", test: `((line) => (nextInLine(line, 9), line.join() === "6,9"))([5, 6])` },
    { label: "It works on an empty line", test: `nextInLine([], 7) === 7` }
  ],
  22: [
    { label: "isEqual(5, 5) is true", test: `isEqual(5, 5) === true && !$code.includes("if")` },
    { label: "isEqual(5, 6) is false", test: `isEqual(5, 6) === false && !$code.includes("if")` },
    { label: "There is no if or else left", test: String.raw`!/\b(if|else)\b/.test($code)` }
  ]
};
