# Datafield

Open **index.html** in Chrome or Edge. Keep the folder together. Lessons, queries, notes, and the capstone work offline with no build step. The downloadable notebook requires Jupyter and pandas.

## Daily progress

A correct answer records the first completion date using the device's local calendar. Passing the final project checks records one more topic. Select a day in Daily progress to see the topics and open them again. The last seven days include today.

Progress, drafts, and notes stay in browser storage. Use the same browser profile and file location. Moving the folder or clearing browser data may make the saved history unavailable. The original standalone course has separate storage and no dated records.

## Project layout

- `index.html` loads plain browser scripts in dependency order.
- `styles.css` defines the palette, typography, layout, and mobile breakpoints.
- `data/course.js` holds seven modules of four lessons each. Array positions identify saved lessons. Keep existing lessons in order to preserve progress.
- `data/practice.js` supplies fictional CSV tables and the Python notebook.
- `src/app.js` handles navigation and the course outline.
- `src/state.js` stores first completions, drafts, and local dates.
- `src/activity.js` renders the calendar, daily totals, and study history.
- `src/lesson.js`, `src/sql.js`, and `src/project.js` handle practice and assessment. SQL uses an isolated worker with a fresh SQLite database for each run.
- `src/ui.js` contains shared controls and downloads.
- `vendor/` contains offline copies of Manrope, Lucide icons, sql.js, and their licenses.

## Browser checks

With Node.js and Chrome installed, run `npm ci` followed by `npm test`. The test uses a temporary browser profile and a simulated local month boundary. It exercises all lessons, daily history, reviews, narrow screens, SQL, the project, and file downloads.
