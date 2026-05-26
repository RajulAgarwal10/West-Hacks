# MoneyForU

MoneyForU is a browser-based personal finance course. It covers budgeting, saving, credit, debt, investing, and bigger life decisions through short lessons, quizzes, module tests, and practical examples.

## Open The App

Use `OPEN_APP.html` for the simple browser launcher.

The standalone app file is `MoneyForU_open_in_browser.html`.

## Development

```bash
npm install
npm run dev
```

Build a production version:

```bash
npm run build
```

## Main Files

- `src/components/Dashboard.tsx` - home screen and module cards
- `src/components/LessonView.tsx` - lesson reading experience
- `src/components/QuizView.tsx` - lesson quizzes
- `src/components/ModuleTest.tsx` - module tests
- `src/data/curriculum.ts` - lesson, quiz, test, and tip content
