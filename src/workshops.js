// Each module shares one assignment across its four lessons.
function workshop(moduleIndex, lastLesson) {
  const assignment = workshops[moduleIndex];
  return `
  <details class="workshop" ${lastLesson ? "open" : ""}>
    <summary>Module assignment · ${assignment.title}</summary>
    <p>${assignment.brief}</p>
    <ol>${assignment.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    <div class="actions">${workshopResources(moduleIndex)}</div>
    <label for="workshopNotes">Your analysis</label>
    <p class="small">Shared across this module. Save your code, checks and recommendation here. Compare your work with the example when you’re ready.</p>
    <textarea id="workshopNotes" rows="5" placeholder="Write your analysis…" oninput="state.workshopNotes[${moduleIndex}]=this.value;save()">${escapeHtml(state.workshopNotes[moduleIndex] || "")}</textarea>
    <div class="actions">
      <button class="outline" id="modelAnswer" onclick="workshopSolution(${moduleIndex})">${icon("eye")}Show example solution</button>
      ${button(icon("download") + "Export workbook", "download(8)")}
    </div>
  </details>`;
}

function workshopResources(index) {
  if (index === 7)
    return button(icon("download") + "tickets.csv", "download(6)");
  if (index === 13)
    return button(icon("download") + "subscriptions.csv", "download(7)");
  if ([2, 8, 9, 15].includes(index))
    return button("Open SQL lab " + icon("arrow-right"), "go(1)");
  if (index === 4) return "";
  if (index === 14)
    return button("Final project " + icon("arrow-right"), "go(2)");
  return files();
}

function workshopSolution(index) {
  const [first, summary] = workshops[index].example.split("\n\n");
  const content = summary
    ? `<pre>${escapeHtml(first)}</pre><p>${escapeHtml(summary)}</p>`
    : `<p>${escapeHtml(first)}</p>`;
  modal("Example solution", content);
}

function workbook() {
  const entries = workshops.map((assignment, index) => {
    return [
      "## " + (index + 1) + ". " + assignment.title,
      assignment.brief,
      assignment.steps.map((step, i) => i + 1 + ". " + step).join("\n"),
      "### My analysis",
      state.workshopNotes[index] || "",
    ].join("\n\n");
  });
  return "# Datafield · Analytics workbook\n\n" + entries.join("\n\n");
}
