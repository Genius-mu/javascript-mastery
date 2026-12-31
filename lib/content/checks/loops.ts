import type { ByLesson, Check } from "../types.ts";

export const loopsChecks: ByLesson<Check[]> = {
  28: [
    { label: "numbers is 5, 4, 3, 2, 1, 0", test: `numbers.join() === "5,4,3,2,1,0"` },
    { label: "You used while", test: String.raw`/\bwhile\s*\(/.test($code)` }
  ],
  29: [
    { label: "evens is 2, 4, 6, 8, 10", test: `evens.join() === "2,4,6,8,10"` },
    { label: "You used for", test: String.raw`/\bfor\s*\(/.test($code)` }
  ],
  30: [
    { label: "product is 24", test: `product === 24` },
    { label: "You used a for loop", test: String.raw`/\bfor\s*\(/.test($code)` },
    { label: "The array is unchanged", test: `product !== 1 && arr.join() === "2,3,4"` }
  ],
  31: [
    { label: "product is 24", test: `product === 24` },
    { label: "One loop sits inside another", test: String.raw`($code.match(/\bfor\s*\(/g) || []).length >= 2` }
  ]
};
