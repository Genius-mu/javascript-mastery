/**
 * Runs every example, quiz snippet and challenge in the course.
 * Usage: npm run check:lessons
 */
import { LESSONS, UNITS } from "../lib/content/index.ts";
import { UNIT_OUTCOMES } from "../lib/content/outcomes.ts";
import { tokenize } from "../lib/highlight.ts";
import { execute } from "../lib/runner/execute.ts";

const problems: string[] = [];
let examples = 0;
let questions = 0;

for (const lesson of LESSONS) {
  const report = (message: string) => problems.push(`Day ${lesson.id} (${lesson.title}): ${message}`);

  if (!lesson.keycap) report("has no keycap");

  if (lesson.examples?.length !== 3) report("needs exactly 3 examples");
  for (const example of lesson.examples ?? []) {
    examples++;
    const run = execute(example.code);
    if (run.error) report(`example "${example.title}" failed: ${run.error}`);
    if (run.logs.length === 0) report(`example "${example.title}" prints nothing`);
    if (tokenize(example.code).map((t) => t.text).join("") !== example.code) {
      report(`example "${example.title}" is changed by the highlighter`);
    }
  }

  if (lesson.quiz?.length !== 3) report("needs exactly 3 questions");
  for (const question of lesson.quiz ?? []) {
    questions++;
    if (question.options.length !== 4) report(`"${question.prompt}" needs 4 options`);
    if (new Set(question.options).size !== question.options.length) {
      report(`"${question.prompt}" repeats an option`);
    }
    if (question.prints) {
      const run = execute(question.code ?? "");
      const printed = run.logs.map((line) => line.text).join(" ");
      if (run.error) report(`quiz code failed: ${run.error}`);
      if (printed !== question.options[0]) {
        report(`quiz answer says "${question.options[0]}" but the code prints "${printed}"`);
      }
    }
  }

  const tests = (lesson.checks ?? []).map((check) => check.test);
  if (tests.length < 2) report("needs at least 2 checks");
  const solved = execute(lesson.exercise.solutionCode, tests);
  if (solved.error) report(`solution failed: ${solved.error}`);
  solved.results.forEach((passed, index) => {
    if (!passed) report(`solution does not pass "${lesson.checks[index].label}"`);
  });
  const untouched = execute(lesson.exercise.starterCode, tests);
  if (untouched.results.every(Boolean)) report("the starter code already passes every check");
}

for (const unit of UNITS) {
  const outcome = UNIT_OUTCOMES[unit.number];
  const run = execute(outcome?.code ?? "");
  if (run.error || run.logs[0]?.text !== outcome?.prints) {
    problems.push(`Unit ${unit.number}: the sample prints "${run.logs[0]?.text ?? run.error}"`);
  }
}

console.log(`${LESSONS.length} lessons, ${examples} examples, ${questions} questions checked.`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("Everything runs and every answer is right.");
