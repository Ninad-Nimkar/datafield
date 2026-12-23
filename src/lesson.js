function lesson() {
  const i = state.idx;
  const {
    title: name,
    intro,
    example,
    question,
    answer,
    explanation,
  } = lessons[i];
  const [title, body] = example.split("~");
  const sql = answer === "SQL";
  const multipleChoice = answer.includes(";");
  const hasPracticeFiles = [
    4, 5, 6, 7, 12, 13, 14, 15, 16, 19, 21, 22, 23, 24, 26, 27,
  ].includes(i);
  const level = i < 8 ? "Beginner" : i < 20 ? "Intermediate" : "Advanced";
  const exampleContent =
    sql || body.includes("\n")
      ? `<pre>${escapeHtml(body)}</pre>`
      : `<p>${escapeHtml(body)}</p>`;

  $(".lesson").innerHTML = /* HTML */ `<div class="row between">
      <span class="tag"
        >Module 0${Math.floor(i / moduleSize) + 1} &nbsp; / &nbsp; Lesson
        ${(i % moduleSize) + 1} of 4</span
      ><span class="badge">${state.done[i] ? "Completed" : level} </span>
    </div>
    <h2>${name}</h2>
    <p>${intro}</p>
    <div class="example">
      <h3>${title}</h3>
      ${
        !i
          ? table(
              ["Channel", "Visitors", "Orders", "Revenue"],
              [
                ["Search", "1,200", 80, "$4,800"],
                ["Social", "1,500", 70, "$3,500"],
                ["Email", "800", 60, "$4,200"],
              ],
            )
          : ""
      }${exampleContent}
      ${hasPracticeFiles ? files() : ""}
    </div>
    <section class="quiz">
      <div class="tag">${sql ? "SQL challenge" : "Quick check"}</div>
      <h3>${question}</h3>
      ${
        sql
          ? editor(i)
          : multipleChoice
            ? "<div class=choices>" +
              answer
                .split(";")
                .map((s, j) =>
                  button(
                    "<b>" + "ABC"[j] + "</b>" + escapeHtml(s),
                    "choose(" + j + ")",
                    "answer",
                  ),
                )
                .join("") +
              "</div>"
            : '<input aria-label="Numeric answer" type=number step=any placeholder="Enter a number" onkeydown="if(event.key===\'Enter\')grade()">'
      }${sql ? "" : button("Check answer " + icon("arrow-right"), "grade()", "primary")}
      <div id="feedback" role="status"></div>
    </section>
    <div class="row between" style="margin-top:25px">
      ${i ? button(icon("arrow-left") + "Previous", "go(0," + (i - 1) + ")") : ""}
      <div id="next"></div>
    </div>`;
  if (state.done[i]) showCompletion(explanation);
}

function choose(n) {
  choice = n;
  document
    .querySelectorAll(".answer")
    .forEach((el, j) => el.setAttribute("aria-pressed", String(j === n)));
  $("#feedback").innerHTML = "";
}

function grade() {
  let { answer, hint, explanation } = lessons[state.idx],
    multipleChoice = answer.includes(";"),
    val = multipleChoice ? choice : $("input").value;
  if (val === undefined || val === "")
    return feedback(false, "Enter or select an answer first.");
  let correct = multipleChoice
    ? val === +hint
    : Math.abs(+val - Number(answer)) < 0.00001;
  feedback(
    correct,
    correct ? explanation : multipleChoice ? "Try again. " + explanation : hint,
  );
}

function feedback(ok, s) {
  $("#feedback").innerHTML =
    '<div class="feedback ' +
    (ok ? "ok" : "") +
    '">' +
    (ok ? "<b>Correct!</b> " : "") +
    escapeHtml(s) +
    "</div>";
  if (ok) {
    recordLesson();
    showCompletion(s);
    sidebar();
    $("#outline").innerHTML =
      icon("menu") +
      " Course content · " +
      Object.keys(state.done).length +
      "/28";
  }
}

function showCompletion(explanation) {
  $("#feedback").innerHTML =
    '<div class="feedback ok"><b>Completed</b> · ' +
    escapeHtml(explanation) +
    "</div>";
  $("#next").innerHTML = button(
    (state.idx < 27 ? "Next lesson" : "Final project") + icon("arrow-right"),
    state.idx < 27 ? "go(0," + (state.idx + 1) + ")" : "go(2)",
    "primary",
  );
}
