const navigation = ["Course", "SQL lab", "Final project", "Daily progress"];
let page = 0;
let opened, choice, job;
const moduleSize = 4;

function go(destination, lessonIndex = state.idx) {
  page = destination;
  state.idx = lessonIndex;
  opened = Math.floor(lessonIndex / moduleSize);
  choice = undefined;
  save();
  document.title =
    (page === 0 ? lessons[lessonIndex].title : navigation[page]) +
    " · Datafield";
  $("#notes").innerHTML = icon("notebook-pen") + "My notes";
  $("#tabs").innerHTML = navigation
    .map((label, index) =>
      button(label, "go(" + index + ")", index === page ? "active" : ""),
    )
    .join("");
  const main = $("main");
  if (page === 0) {
    main.innerHTML = `
      <button id="outline" onclick="toggleOutline()" aria-expanded="false"></button>
      <div class="layout">
        <aside class="side"></aside>
        <article class="lesson"></article>
      </div>`;
    sidebar();
    lesson();
  }
  if (page === 1) main.innerHTML = lab();
  if (page === 2) {
    main.innerHTML = project();
    chart();
  }
  if (page === 3) showActivity();
  window.scrollTo(0, 0);
}

function toggleOutline() {
  const expanded = $(".side").classList.toggle("show");
  $("#outline").setAttribute("aria-expanded", expanded);
}

function toggleModule(index) {
  opened = opened === index ? -1 : index;
  sidebar();
  document.querySelectorAll(".mod")[index].focus({ preventScroll: true });
}

function moduleSection(name, index) {
  const expanded = opened === index;
  const start = index * moduleSize;
  const children = lessons.slice(start, start + moduleSize);
  const complete = children.every((_, offset) => state.done[start + offset]);
  return `
    <section>
      <button class="mod" aria-expanded="${expanded}" onclick="toggleModule(${index})">
        <span class="number">${complete ? icon("check") : String(index + 1).padStart(2, "0")}</span>
        <span>${name}</span>
        ${icon(expanded ? "chevron-up" : "chevron-down")}
      </button>
      ${
        expanded
          ? children
              .map((topic, offset) => {
                const id = start + offset;
                return /* HTML */ `<button
                  class="item"
                  onclick="go(0,${id})"
                  aria-current="${id === state.idx ? "step" : "false"}"
                >
                  ${state.done[id] ? icon("check") : '<span class="dot"></span>'}
                  <span>${topic.title}</span>
                </button>`;
              })
              .join("")
          : ""
      }
    </section>`;
}

function sidebar() {
  const count = Object.keys(state.done).length;
  const percent = Math.round((count / lessons.length) * 100);
  const today = entriesFor(localDate()).length;
  $("#outline").innerHTML =
    icon("menu") + " Course outline · " + count + "/" + lessons.length;
  $(".side").innerHTML = `
    <h1>Data analytics</h1>
    <div class="row between small"><span>${count} of ${lessons.length} lessons</span><span>${percent}%</span></div>
    <div class="track"><div style="width:${percent}%"></div></div>
    <button class="today" onclick="go(3)">${icon("calendar-days")}Today · ${today} ${today === 1 ? "topic" : "topics"} ${icon("chevron-right")}</button>
    ${modules.map(moduleSection).join("")}
    <button class="mod" onclick="go(2)"><span class="number">${icon(state.finished ? "check" : "trophy")}</span>Final project</button>`;
}
go(0);
