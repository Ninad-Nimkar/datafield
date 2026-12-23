const $ = (selector) => document.querySelector(selector);
const icon = (name) => '<svg aria-hidden="true" ' + icons[name];
const money = (amount) => "$" + amount.toLocaleString("en-US");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function button(label, action, className = "outline") {
  return `<button class="${className}" onclick="${action}">${label}</button>`;
}

function table(columns, rows) {
  const headings = columns
    .map((label) => `<th>${escapeHtml(label)}</th>`)
    .join("");
  const body = rows
    .map((row) => {
      const cells = row
        .map((value) => `<td>${escapeHtml(value ?? "NULL")}</td>`)
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");
  return `<div class="scroll"><table><thead><tr>${headings}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function modal(title, html) {
  let d = $("dialog");
  d.innerHTML =
    '<div class="row between"><h3>' +
    title +
    "</h3>" +
    button(icon("x") + "Close", "document.querySelector('dialog').close()") +
    "</div>" +
    html;
  d.showModal();
}

function notes() {
  modal(
    "My notes",
    "<p>" +
      lessons[state.idx].title +
      '</p><textarea aria-label="Lesson notes" rows=8 placeholder="Write a takeaway or question…" oninput="state.notes[state.idx]=this.value;save()">' +
      escapeHtml(state.notes[state.idx] || "") +
      "</textarea>" +
      button("Export all notes", "download(3)"),
  );
}

function download(i) {
  let a = document.createElement("a");
  a.download = [
    "orders.csv",
    "customers.csv",
    "practice.ipynb",
    "notes.txt",
    "project.md",
    "results.csv",
    "tickets.csv",
    "subscriptions.csv",
    "workbook.md",
  ][i];
  a.href = URL.createObjectURL(
    new Blob(
      [
        [
          orders,
          customers,
          JSON.stringify(notebook),
          Object.entries(state.notes)
            .map(([k, v]) => lessons[k].title + "\n" + v)
            .join("\n\n"),
          report(),
          lastResults,
          tickets,
          subscriptions,
          workbook(),
        ][i],
      ],
      { type: "application/octet-stream" },
    ),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

function files() {
  return (
    "<div class=actions>" +
    ["orders.csv", "customers.csv", "Python notebook"]
      .map((s, i) => button(icon("download") + s, "download(" + i + ")"))
      .join("") +
    "</div>"
  );
}
