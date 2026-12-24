# Working on this project

- The backlog is in `tasks/`, one file per task. Read `tasks/README.md` before you start, change or finish work, and run `node tools/tasks.js` for the board. If you were given a task file, it is your brief: write what failed into it and set `review` in the commit that finishes the work.
- `ARCHITECTURE.md` explains the structure and `PERFORMANCE.md` the measurements and limits.
- Nothing in the picture may claim something about the real Helsinki that is not in the data: no invented shops, signs or names.
- Smoothness comes before detail. Measure before and after a change to rendering.
- `node --test tests/<name>.test.js` runs one test, `npm run test:offline` runs them all with the architecture check.
- Reports and plans are Markdown files in the repository. Do not use Claude artifacts or Claude Docs for this project.
