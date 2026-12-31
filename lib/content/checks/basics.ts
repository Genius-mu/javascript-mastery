import type { ByLesson, Check } from "../types.ts";

export const basicsChecks: ByLesson<Check[]> = {
  1: [
    { label: "There is a // comment", test: String.raw`/^\s*\/\/\s*\S/m.test($source)` },
    { label: "There is a /* */ comment", test: String.raw`/\/\*[\s\S]*\S[\s\S]*\*\//.test($source)` },
    { label: "The name still prints", test: `$logs.length > 0` }
  ],
  2: [
    { label: "favoriteLanguage is the text JavaScript", test: `favoriteLanguage === "JavaScript"` },
    { label: "years is the number 1", test: `years === 1` }
  ],
  3: [
    { label: "x is 10", test: `x === 10` },
    { label: "y is 10", test: `y === 10` },
    { label: "y gets its value from x", test: String.raw`/\by\s*=\s*x\b/.test($code)` }
  ],
  4: [
    { label: "studlyCapVar exists and is 10", test: `studlyCapVar === 10` },
    { label: "titleCaseOver exists and is 9000", test: `titleCaseOver === 9000` },
    { label: "The old names are gone", test: `!$code.includes("StUDLyCapVaR") && !$code.includes("TitleCaseOver")` }
  ],
  5: [
    { label: "You used ++ twice", test: String.raw`($code.match(/\+\+/g) || []).length === 2` },
    { label: "count ends at 21", test: `count === 21` }
  ],
  6: [
    { label: "You used += and *=", test: `$code.includes("+=") && $code.includes("*=")` },
    { label: "num ends at 30", test: `num === 30` },
    { label: "rem is what is left after dividing by 3", test: `rem === 0 && $code.includes("%")` }
  ],
  7: [
    { label: "greeting says Hello, Developer!", test: `greeting === "Hello, Developer!"` },
    { label: "You joined it with + and the name variable", test: String.raw`/\+\s*name\b/.test($code)` }
  ],
  8: [
    { label: "thirdChar is v", test: `thirdChar === "v"` },
    { label: "lastChar is t", test: `lastChar === "t"` },
    { label: "You used brackets on language", test: String.raw`/language\s*\[/.test($code)` }
  ]
};
