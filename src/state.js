// Each lesson ID maps to its first completion date in local calendar time.
const storageKey = "datafield-dark-v1";
const state = {
  done: {},
  idx: 0,
  notes: {},
  sql: {},
  project: {},
  solved: {},
  workshopNotes: {},
  drafts: {},
  skill: "SQL",
  level: "all",
  exercise: "sql-1",
  theme: window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light",
};
let lastResults = "";
try {
  Object.assign(state, JSON.parse(localStorage.getItem(storageKey) || "{}"));
} catch {
  storageWarning();
}

function storageWarning() {
  document.querySelector("#status").textContent =
    "Browser storage unavailable. Changes are temporary.";
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageWarning();
  }
}

function localDate(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-");
}

function recordLesson() {
  state.done[state.idx] ??= localDate();
  save();
}

function recordProject() {
  state.finished = true;
  state.projectDate ??= localDate();
  save();
}
