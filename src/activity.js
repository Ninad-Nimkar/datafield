// A day starts at local midnight. Use noon for calendar arithmetic across DST changes.

function offsetDay(key, offset) {
  const date = new Date(key + "T12:00:00");
  date.setDate(date.getDate() + offset);
  return localDate(date);
}

function formatDate(key, options) {
  return new Date(key + "T12:00:00").toLocaleDateString("en-GB", options);
}

function entriesFor(key) {
  const entries = lessons.flatMap((topic, id) =>
    state.done[id] === key
      ? [
          {
            title: topic.title,
            group: modules[Math.floor(id / moduleSize)],
            action: "go(0," + id + ")",
          },
        ]
      : [],
  );
  for (const problem of exercises) {
    if (state.solved[problem.id] === key)
      entries.push({
        title: problem.title,
        group: "Practice · " + problem.skill,
        action: "openProblem('" + problem.id + "')",
      });
  }
  if (state.projectDate === key)
    entries.push({
      title: "Retail analysis",
      group: "Final project",
      action: "go(2)",
    });
  return entries;
}

function topicRows(key) {
  return entriesFor(key)
    .map(
      (entry) => `
    <button class="topic" onclick="${entry.action}">
      ${icon("check")}<span>${entry.title}<small>${entry.group}</small></span>${icon("arrow-right")}
    </button>`,
    )
    .join("");
}

function showActivity(selected = localDate()) {
  const today = localDate();
  const dates = [
    ...new Set(
      [
        ...Object.values(state.done),
        ...Object.values(state.solved),
        state.projectDate,
      ].filter(Boolean),
    ),
  ]
    .sort()
    .reverse();
  const weeklyCount = Array.from(
    { length: 7 },
    (_, i) => entriesFor(offsetDay(today, -i)).length,
  ).reduce((sum, count) => sum + count, 0);
  const weekStart = offsetDay(
    selected,
    -((new Date(selected + "T12:00:00").getDay() + 6) % 7),
  );
  const days = Array.from({ length: 7 }, (_, i) => offsetDay(weekStart, i));
  const fullDate = (key) =>
    formatDate(key, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const header = (key) => formatDate(key, { month: "short", day: "numeric" });
  $("main").innerHTML = `
    <section class="lab history">
      <h2>Daily progress</h2>
      <p>Lessons, practice problems and the project count on the day you first complete them.</p>
      <div class="totals">
        <div><strong>${entriesFor(today).length}</strong>Today</div>
        <div><strong>${weeklyCount}</strong>Last 7 days</div>
        <div><strong>${dates.length}</strong>Study days</div>
      </div>
      <div class="row between">
        <button class="weekArrow" aria-label="Previous week" onclick="showActivity('${offsetDay(selected, -7)}')">${icon("chevron-left")}</button>
        <b>${header(weekStart)} – ${header(days[6])} ${days[6].slice(0, 4)}</b>
        <button class="weekArrow" aria-label="Next week" ${days[6] >= today ? "disabled" : ""} onclick="showActivity('${days[6] < today ? offsetDay(weekStart, 7) : today}')">${icon("chevron-right")}</button>
      </div>
      <div class="week">${days
        .map(
          (day) => `
        <button aria-pressed="${day === selected}" ${day > today ? "disabled" : ""} onclick="showActivity('${day}')">
          <span>${formatDate(day, { weekday: "short" })}</span>
          <b>${Number(day.slice(-2))}</b>
          <small>${day > today ? "–" : entriesFor(day).length}</small>
        </button>`,
        )
        .join("")}</div>
      <div class="row between"><span class="small">Topics completed per day</span>${button("Today", "showActivity()", "link")}</div>
      <h3>${fullDate(selected)}</h3>
      ${topicRows(selected) || "<p>No topics completed on this day.</p>"}
      ${button("Continue learning " + icon("arrow-right"), "go(0," + nextLesson() + ")", "primary")}
      ${
        dates.length
          ? `<h3>All study days</h3>${dates
              .map(
                (date) => `
        <details><summary>${fullDate(date)} · ${entriesFor(date).length}</summary>${topicRows(date)}</details>`,
              )
              .join("")}`
          : ""
      }
    </section>`;
}

function nextLesson() {
  const next = lessons.findIndex((_, index) => !state.done[index]);
  return next < 0 ? state.idx : next;
}
let lastDay = localDate();

function refreshDay() {
  if (lastDay === localDate()) return;
  lastDay = localDate();
  if (page === 0) sidebar();
  if (page === 3) showActivity();
}
window.addEventListener("focus", refreshDay);
setInterval(refreshDay, 30000);
