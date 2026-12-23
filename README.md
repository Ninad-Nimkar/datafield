# Datafield

[Open the course](https://ninad-nimkar.github.io/datafield/) · [Practice a skill](https://ninad-nimkar.github.io/datafield/#practice) · [Try the SQL lab](https://ninad-nimkar.github.io/datafield/#sql)

Datafield is a self-paced analytics course with 64 lessons, 16 module assignments and 72 practice problems. It uses fictional store, support and subscription records. The examples, solutions and datasets are included in this repository.

## How to learn

1. Work through the lessons in order, or use the course outline to revisit a topic. Choose light or dark mode with the sun or moon button.
2. Write your own answer before opening **Show solution**. A solution explains the method. Opening it does not mark the problem as solved.
3. Finish the assignment at the end of each module. Record your method, checks and conclusion. **Export workbook** saves all 16 assignment briefs and your written analysis in Markdown.
4. In **Practice**, choose a skill and filter by Easy, Medium or Hard. Start with an unassisted attempt. Keep your reasoning in the scratchpad.
5. Use **Daily progress** to review what you completed on each date. Reopen any topic from the calendar.

| Modules | Skills | Work to keep |
| --- | --- | --- |
| 1–4 | Metrics, spreadsheets, SQL and pandas | Metric brief, refreshable workbook, regional report and loss review |
| 5–8 | Statistics, dashboards, business analysis and data preparation | Experiment decision, dashboard, revenue analysis and ticket audit |
| 9–12 | Reporting SQL, analytical engineering, Python workflows and forecasting | Recurring report, validation plan, script and forecast comparison |
| 13–16 | BI delivery, customer metrics, portfolio development and interview practice | Release checklist, cohort matrix, project documentation and mock interview |

## Practice and assessment

SQL has 18 problems. Spreadsheets, Python, Statistics, Power BI, Data quality and Business cases each have nine. Every skill has all three difficulties.

- SQL runs in an isolated SQLite worker. Each run uses a fresh database. The checker compares values and row order with a reference result and ignores column names. Use the requested sorting and rounding.
- Other practice problems check the final value or short answer. Use the supplied files in a spreadsheet, Power BI or Jupyter with pandas. The site does not execute your Python or grade your formulas.
- Assignments and written recommendations are self-reviewed. Use the examples to check your work. Solutions are hidden in the interface and available in the source.

## Portfolio projects

- **Support operations** — clean event records, build a ticket snapshot and measure service levels with incomplete data.
- **Subscription retention** — compare paid cohorts at equal ages and distinguish account retention from revenue retention.
- **Retail capstone** — investigate rising sales and falling profit, verify a channel breakdown and export a decision memo with a chart.

Label these projects as simulations. Include reproducible queries or scripts, validation checks, assumptions and a recommendation you can explain in an interview.

## Storage and local use

The website saves preferences, completion dates, drafts and notes in local browser storage. Each lesson, problem and the capstone count once, on their first completion date in the learner’s time zone. Assignments are self-reviewed and do not affect completion counts.

To work offline, download the repository, extract the whole folder and open **index.html** in Chrome or Edge. No build step is required. The online site and local file use separate browser storage. Clearing browser data can remove work. Export your notes, workbook and project before switching devices.

## Development

- `index.html` loads browser scripts in dependency order. `styles.css` contains both themes.
- `data/course.js` and `data/career.js` contain the lessons. Existing array positions identify saved progress. Append new modules in groups of four.
- `data/exercises.js` uses stable IDs for drafts and first completions. `data/workshops.js` contains the assignments.
- `data/practice.js` and `data/cases.js` supply downloadable tables and the notebook.
- `src/` separates navigation, assessment, SQL execution, project exports, display, activity and local state.
- `vendor/` contains Manrope, Lucide icons, sql.js and their licenses.

With Node.js and Chrome installed, run `npm ci` and `npm test`. Tests run in an isolated browser profile and exercise the course, practice answers, solution controls, workbook, theme persistence, mobile layout, local month boundaries, SQL queries, downloads and project checks. GitHub Pages serves the root of the main branch.
