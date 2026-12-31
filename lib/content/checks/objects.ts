import type { ByLesson, Check } from "../types.ts";

export const objectsChecks: ByLesson<Check[]> = {
  23: [
    { label: "make is Toyota, read with a dot", test: String.raw`make === "Toyota" && /car\.make/.test($code)` },
    { label: "fuel is Hybrid, read with brackets", test: String.raw`fuel === "Hybrid" && /car\[/.test($code)` }
  ],
  24: [
    { label: "name is JavaScript", test: `course.name === "JavaScript"` },
    { label: "difficulty is Intermediate", test: `course.difficulty === "Intermediate"` },
    { label: "outdated is gone", test: `!("outdated" in course)` }
  ],
  25: [
    { label: "France is Paris", test: `getCapital("France") === "Paris"` },
    { label: "Japan is Tokyo", test: `getCapital("Japan") === "Tokyo"` },
    { label: "A country that is not listed is Unknown", test: `getCapital("Atlantis") === "Unknown"` }
  ],
  26: [
    { label: "flower is tulip", test: `flower === "tulip"` },
    { label: "You read it out of myPlants", test: String.raw`/myPlants\s*\[\s*0\s*\]/.test($code)` }
  ],
  27: [
    { label: "It sets a value", test: `updateProp({ title: "JS" }, "title", "CSS").title === "CSS"` },
    { label: "It adds a new property", test: `updateProp({}, "year", 2024).year === 2024` },
    { label: "An empty string removes the property", test: `!("title" in updateProp({ title: "JS" }, "title", ""))` }
  ]
};
