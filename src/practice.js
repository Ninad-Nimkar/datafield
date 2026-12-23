const skills = [...new Set(exercises.map((problem) => problem.skill))];
const difficulty = ["Easy", "Medium", "Hard"];
const moduleSkills = [
  "Business cases",
  "Spreadsheets",
  "SQL",
  "Python",
  "Statistics",
  "Power BI",
  "Business cases",
  "Data quality",
  "SQL",
  "SQL",
  "Python",
  "Statistics",
  "Power BI",
  "Business cases",
  "Data quality",
  "SQL",
];

function currentExercise() {
  return exercises.find((exercise) => exercise.id === state.exercise);
}

function exerciseList() {
  return exercises.filter(
    (exercise) =>
      exercise.skill === state.skill &&
      (state.level === "all" || exercise.level === Number(state.level)),
  );
}

function practiceSkill(skill, level = "all") {
  state.skill = skill;
  state.level = level;
  const matches = exerciseList();
  state.exercise = (
    matches.find((problem) => !state.solved[problem.id]) || matches[0]
  ).id;
  go(4);
}

function openProblem(id) {
  const problem = exercises.find((item) => item.id === id);
  state.skill = problem.skill;
  if (state.level !== "all" && Number(state.level) !== problem.level)
    state.level = "all";
  state.exercise = id;
  go(4);
}

function problemResources(skill) {
  const instructions = {
    Python:
      "Download the practice notebook and run its setup cell. It creates df and customers. Use a new cell for your work, then enter the result here.",
    Spreadsheets:
      "Open orders.csv in Excel or Sheets with headers in row 1. Import customers.csv on a second sheet when needed.",
    "Power BI":
      "Load both CSVs. Create measures named Sales for total revenue and Buyers for distinct purchasing customers when needed. Each problem starts with filters cleared.",
  };
  if (!instructions[skill]) return "";
  return `<details class="resources"><summary>Data files and setup</summary>
  <p>${instructions[skill]}</p>${files()}</details>`;
}

function answerPad(problem) {
  const draft = state.drafts[problem.id] || {};
  return `
  ${problemResources(problem.skill)}
  <label for="workpad">Your working <span class="small">Optional</span></label>
  <textarea id="workpad" rows="5" spellcheck="false" placeholder="Write a formula, code or calculation…" oninput="saveDraft('work',this.value)">${escapeHtml(draft.work || "")}</textarea>
  <form onsubmit="event.preventDefault();checkPractice()">
   <label for="response">Final answer</label>
   <input id="response" placeholder="${Number.isFinite(Number(problem.answer)) ? "Enter a number" : "Enter your answer"}" required autocomplete="off" oninput="saveDraft('answer',this.value)">
   <div class="actions">${button("Check answer " + icon("arrow-right"), "", "primary")}
   <button type="button" class="outline" onclick="solution()">${icon("eye")}Show solution</button></div>
  </form>`;
}

function saveDraft(field, value) {
  const draft = (state.drafts[state.exercise] ??= {});
  draft[field] = value;
  save();
  $("#feedback").textContent = "";
}

function checkPractice() {
  const expected = currentExercise().answer;
  const submitted = $("#response").value.trim();
  const numeric = Number.isFinite(Number(expected));
  const value = submitted.replace(/[$,%]/g, "").trim();
  const correct = numeric
    ? value !== "" && Math.abs(Number(value) - Number(expected)) < 0.000001
    : submitted.toLowerCase() === expected.toLowerCase();
  practiceResult(correct);
}

function practiceResult(correct) {
  const id = state.exercise;
  if (correct) {
    state.solved[id] ??= localDate();
    save();
    problemMenu();
  }
  const retry =
    state.skill === "SQL"
      ? "Check the requested columns, row order and filters."
      : "Check the units, rounding and any filters.";
  $("#feedback").innerHTML =
    `<div class="feedback ${correct ? "ok" : ""}">${correct ? "<b>Correct.</b> Saved to daily progress." : "Try again. " + retry}</div>`;
}

function problemMenu() {
  const items = exerciseList();
  const selected = items.findIndex((item) => item.id === state.exercise);
  const solved = items.filter((item) => state.solved[item.id]).length;
  $("#problemMenu").innerHTML = `
   <div class="row between"><h3>Problems</h3><span class="small">${solved} of ${items.length} solved</span></div>
   <div class="track"><div style="width:${(100 * solved) / items.length}%"></div></div>
   <div class="problemList">
   ${items
     .map(
       (item, index) => `
     ${items[index - 1]?.level !== item.level ? `<div class="groupTitle level${item.level}">${difficulty[item.level]}</div>` : ""}
     <button class="item" aria-current="${index === selected ? "step" : "false"}" onclick="openProblem('${item.id}')">
       ${state.solved[item.id] ? icon("check") : '<span class="dot"></span>'}
       ${item.title}
     </button>`,
     )
     .join("")}
   </div>`;
  const active = $(".problemList [aria-current=step]");
  const list = $(".problemList");
  list.scrollTop = Math.max(0, active.offsetTop - list.clientHeight / 2);
}

function practice() {
  const problem = currentExercise();
  const items = exerciseList();
  const index = items.indexOf(problem);
  const options = (labels, value) =>
    labels
      .map(
        (label) =>
          `<option ${label === value ? "selected" : ""}>${label}</option>`,
      )
      .join("");
  $("main").innerHTML = `
   <div class="practiceHead row between">
     <h2>Practice</h2>
     <div class="filters">
       <label>Skill<select id="skill" onchange="practiceSkill(this.value)">${options(skills, state.skill)}</select></label>
       <label>Difficulty<select id="level" onchange="practiceSkill(state.skill,this.value)">
         <option value="all">All levels</option>
         ${difficulty.map((label, id) => `<option value="${id}" ${String(id) === state.level ? "selected" : ""}>${label}</option>`).join("")}
       </select></label>
     </div>
   </div>
   <button class="problemToggle" onclick="toggleProblems(this)" aria-expanded="false">${icon("menu")} Browse ${items.length} problems ${icon("chevron-down")}</button>
   <div class="layout">
    <aside class="side" id="problemMenu"></aside>
    <section class="lesson problem">
      <div class="row between">
       <span class="tag">${state.skill} &nbsp; / &nbsp; ${index + 1} of ${items.length}</span>
       <span class="badge level${problem.level}">${difficulty[problem.level]}</span>
      </div>
      <h2>${problem.title}</h2>
      <p>${problem.prompt}</p>
      ${state.skill === "SQL" ? editor(problem.id) : answerPad(problem)}
      <div id="feedback" role="status">${state.solved[problem.id] ? "<span class='link'>Solved on " + state.solved[problem.id] + "</span>" : ""}</div>
      <div class="row between pager">
        ${index ? button(icon("arrow-left") + "Previous", `openProblem('${items[index - 1].id}')`) : "<span></span>"}
        ${index + 1 < items.length ? button("Next problem" + icon("arrow-right"), `openProblem('${items[index + 1].id}')`) : button("All levels", "practiceSkill(state.skill)")}
      </div>
    </section>
   </div>`;
  if ($("#response"))
    $("#response").value = state.drafts[problem.id]?.answer || "";
  problemMenu();
}

function toggleProblems(toggle) {
  const expanded = $("#problemMenu").classList.toggle("show");
  toggle.setAttribute("aria-expanded", expanded);
  if (expanded) problemMenu();
}
