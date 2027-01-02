# Jagal

A free JavaScript course that plays like a game. There are 43 short lessons, each one a key on a keyboard.

Live site: https://mw-js.vercel.app

## How a lesson works

```mermaid
flowchart LR
  A[Read the idea] --> B[Run 3 examples] --> C[Answer 3 questions] --> D[Write the code] --> E[Collect reward]
  C -- missed one --> F[Practice page]
  E --> G[Next key unlocks]
```

## Rewards

| Reward | How to get it |
| --- | --- |
| XP | 20 per lesson, 5 per example run, 5 per right first answer, 10 for a perfect lesson |
| Stars | 3 for no slips, 2 for one or two, otherwise 1. Opening the solution counts as two slips |
| Gems | 10 per lesson, 5 for a perfect one, 15 for the daily goal, 50 for a unit chest |
| Streak | Practise on days in a row. A freeze costs 60 gems and saves one missed day |
| Badges | 12 to collect |

All the numbers are in `lib/game/rules.ts`.

## Run it

```bash
npm install
npm run dev
```

## Host it as a static site

```bash
npm run build:static    # puts the whole site in dist/
```

On Pxxl, pick **Vite (static site)**, set the build command to `npm run build:static` and the output folder to `dist`.

## Check it

```bash
npm run check:lessons   # runs every example, quiz answer and solution
npm test                # streaks, rewards, old progress import and the code runner
npm run lint
npm run typecheck
```

## Where things are

| Folder | What is in it |
| --- | --- |
| `lib/curriculum.ts` | Lesson text and exercises |
| `lib/content` | Examples, quiz questions, challenge checks and keycaps |
| `lib/game` | XP, streaks, gems, badges and saving |
| `lib/runner` | Runs learner code in a Web Worker with a 2 second limit |
| `components/lesson` | The five steps of a lesson |
| `components/path` | The flow chart of lessons |

## Add a question

Open the right file in `lib/content/quiz`. Put the correct option first, because the site shuffles them. If the question asks what some code prints, set `prints: true` and `npm run check:lessons` will run the code to prove the answer.

Progress is saved in the browser. There are no accounts and no database.

## License

MIT
