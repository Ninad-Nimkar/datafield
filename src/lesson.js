function lesson() {
  const i = state.idx;
  const { title: name, intro, example, question, answer } = lessons[i];
  const [title, body] = example.split("~");
  const sql = answer === "SQL";
  const multipleChoice = answer.includes(";");
  const level = i < 8 ? "Beginner" : i < 20 ? "Intermediate" : "Advanced";
  const exampleContent =
    sql || body.includes("\n")
      ? `<pre>${escapeHtml(body)}</pre>`
      : `<p>${escapeHtml(body)}</p>`;

  $(".lesson").innerHTML = /* HTML */ `<div class="row between">
      <span class="tag"
        >Module ${String(Math.floor(i / moduleSize) + 1).padStart(2, "0")}
        &nbsp; / &nbsp; Lesson ${(i % moduleSize) + 1} of 4</span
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
      ${lessonResources(i)}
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
      }${sql ? "" : '<div class="actions">' + button("Check answer " + icon("arrow-right"), "grade()", "primary") + button(icon("eye") + "Show solution", "solution()") + "</div>"}
      <div id="feedback" role="status"></div>
    </section>
    <div class="row between" style="margin-top:25px">
      ${i ? button(icon("arrow-left") + "Previous", "go(0," + (i - 1) + ")") : ""}
      <div id="next"></div>
    </div>
    ${button(icon("pencil-line") + "Practice " + moduleSkills[Math.floor(i / moduleSize)] + icon("arrow-right"), "practiceSkill(moduleSkills[Math.floor(state.idx/moduleSize)])", "link related")}
    ${workshop(Math.floor(i / moduleSize), i % moduleSize === moduleSize - 1)}`;
  if (state.done[i]) showCompletion();
}

function choose(n) {
  choice = n;
  document
    .querySelectorAll(".answer")
    .forEach((el, j) => el.setAttribute("aria-pressed", String(j === n)));
  $("#feedback").innerHTML = "";
}

function grade() {
  let { answer, hint } = lessons[state.idx],
    multipleChoice = answer.includes(";"),
    val = multipleChoice ? choice : $("input").value;
  if (val === undefined || val === "")
    return feedback(false, "Enter or select an answer first.");
  let correct = multipleChoice
    ? val === +hint
    : Math.abs(+val - Number(answer)) < 0.00001;
  feedback(
    correct,
    correct
      ? ""
      : multipleChoice
        ? "Try again. Review the example or open the worked solution."
        : hint,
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
    showCompletion();
    const scroll = $(".moduleList").scrollTop;
    sidebar();
    $(".moduleList").scrollTop = scroll;
  }
}

function showCompletion() {
  $(".badge").textContent = "Completed";
  $("#feedback").innerHTML =
    '<div class="feedback ok"><b>Completed.</b> Saved to daily progress.</div>';
  $("#next").innerHTML = button(
    (state.idx < lessons.length - 1 ? "Next lesson" : "Final project") +
      icon("arrow-right"),
    state.idx < lessons.length - 1 ? "go(0," + (state.idx + 1) + ")" : "go(2)",
    "primary",
  );
}
