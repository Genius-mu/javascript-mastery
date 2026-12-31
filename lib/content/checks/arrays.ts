import type { ByLesson, Check } from "../types.ts";

export const arraysChecks: ByLesson<Check[]> = {
  9: [
    { label: "myList is an array with two items", test: `Array.isArray(myList) && myList.length === 2` },
    { label: "Both items are arrays", test: `myList.length > 0 && myList.every((row) => Array.isArray(row))` },
    {
      label: "Each one holds a string, then a number",
      test: `myList.length > 0 && myList.every((row) => typeof row[0] === "string" && typeof row[1] === "number")`
    }
  ],
  10: [
    { label: "The first score is 95", test: `scores[0] === 95` },
    { label: "The other scores did not change", test: `scores[0] !== 80 && scores[1] === 85 && scores[2] === 90 && scores.length === 3` },
    { label: "You printed the array", test: `$logs.some((line) => line.includes("95"))` }
  ],
  11: [
    { label: "HTML is gone from the front", test: `topics[0] === "CSS"` },
    { label: "JavaScript is at the end", test: `topics[topics.length - 1] === "JavaScript"` },
    { label: "You used shift and push", test: String.raw`/\.shift\s*\(/.test($code) && /\.push\s*\(/.test($code)` }
  ],
  12: [
    { label: "checkWeather(true) gives Take an umbrella", test: `checkWeather(true) === "Take an umbrella"` },
    { label: "checkWeather(false) gives something else", test: `$code.includes("return") && checkWeather(false) !== "Take an umbrella"` }
  ],
  13: [
    { label: "You compared with ==", test: String.raw`/[^=!]==[^=]/.test($code)` },
    { label: "You compared with ===", test: `$code.includes("===")` },
    { label: "true prints first, then false", test: `$logs.join(" ").includes("true false")` }
  ],
  14: [
    { label: "25 is Eligible", test: `checkAge(25) === "Eligible"` },
    { label: "18 and 65 are Eligible too", test: `checkAge(18) === "Eligible" && checkAge(65) === "Eligible"` },
    { label: "17 and 66 are Not Eligible", test: `checkAge(17) === "Not Eligible" && checkAge(66) === "Not Eligible"` }
  ],
  15: [
    { label: "90 and above is A", test: `scoreGrade(90) === "A" && scoreGrade(100) === "A"` },
    { label: "80 to 89 is B", test: `scoreGrade(80) === "B" && scoreGrade(89) === "B"` },
    { label: "70 to 79 is C", test: `scoreGrade(70) === "C" && scoreGrade(79) === "C"` },
    { label: "Below 70 is F", test: `scoreGrade(69) === "F" && scoreGrade(0) === "F"` }
  ],
  16: [
    { label: "apple is Red", test: `fruitColor("apple") === "Red"` },
    { label: "banana is Yellow", test: `fruitColor("banana") === "Yellow"` },
    { label: "Anything else is Unknown", test: `fruitColor("mango") === "Unknown"` },
    { label: "You used switch", test: String.raw`/\bswitch\s*\(/.test($code)` }
  ]
};
