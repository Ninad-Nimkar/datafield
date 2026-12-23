const memo = state.project;
const channels = ["Web", "Partner", "Retail"];
const orderRows = orders
  .split("\n")
  .slice(1)
  .map((line) => line.split(","));
const stats = channels.map((channel) =>
  ["Q1", "Q2"].map((quarter) => summarize(channel, quarter)),
);

function summarize(channel, quarter) {
  const totals = { Revenue: 0, Cost: 0, Profit: 0 };
  for (const [, , period, source, , revenue, cost] of orderRows) {
    if (source !== channel || period !== quarter) continue;
    totals.Revenue += Number(revenue);
    totals.Cost += Number(cost);
  }
  totals.Profit = totals.Revenue - totals.Cost;
  return totals;
}

const prompts = [
  "Which channel lost the most profit?",
  "How many dollars of profit did that channel lose? Enter a positive amount.",
  "How did total revenue and profit change? Cite both quarters.",
  "What drove the decline? Cite the channel’s revenue and costs.",
  "What would you recommend? Include a limitation and a metric to monitor.",
  "Record your query, formulas or analysis steps so someone can reproduce the results.",
];

function project() {
  return /* HTML */ `<section class="lab">
    <div class="tag">Capstone · Retail analytics</div>
    <h2>Why did profit fall as sales grew?</h2>
    <p>
      A store manager needs to choose one channel for a cost review. Compare Q1
      and Q2 of 2025. Deliver a chart and a short decision memo. All amounts are
      in US dollars.
    </p>
    <h3>1. Audit the data</h3>
    <p>
      Use the SQL lab, a spreadsheet or Python. Check that all 240 order IDs are
      unique, review missing costs and confirm every customer key matches. Save
      your steps below.
    </p>
    ${files()}${button("Open SQL lab " + icon("arrow-right"), "go(1)")}
    <h3>2. Compare the quarters</h3>
    <p>
      Group orders by quarter and channel. Sum revenue and cost, then subtract
      cost from revenue. Check your results against the chart. Choose the
      measure to include in your report.
    </p>
    <select
      aria-label="Chart measure"
      onchange="memo.metric=this.value;save();chart()"
    >
      ${["Profit", "Revenue", "Cost"].map((m) => "<option " + (memo.metric === m ? "selected" : "") + ">" + m + "</option>").join("")}
    </select>
    <div id="chart"></div>
    <h3>3. Write your recommendation</h3>
    ${prompts.map((p, i) => "<label>" + p + (i < 2 ? '<input value="' + escapeHtml(memo[i] || "").replaceAll('"', "&quot;") + '"' : "<textarea rows=3") + ' oninput="memo[' + i + "]=this.value;state.finished=false;save();document.querySelector('#review').innerHTML=''\">" + (i < 2 ? "" : escapeHtml(memo[i] || "") + "</textarea>") + "</label>").join("")}
    <details>
      <summary>Self-review rubric · 10 points</summary>
      Give yourself 2 points each for a documented audit, accurate quarterly
      totals, a chart that supports your conclusion, a quantified explanation
      and a feasible action with a limitation. Award 1 for partial evidence and
      0 for missing work.
    </details>
    <div class="actions">
      ${button("Check project", "review()", "primary")}${button(icon("download") + "Export report", "download(4)")}
    </div>
    ${button(icon("eye") + "Show solution", "caseSolution('retail')", "link")}
    <div id="review">
      ${state.finished ? "Project submitted locally. Review your memo with the rubric above." : ""}
    </div>
  </section>`;
}

function chart() {
  let m = memo.metric || "Profit",
    max = Math.max(...stats.flat().map((a) => a[m]));
  $("#chart").innerHTML =
    "<b>" +
    m +
    " by channel · USD</b>" +
    stats
      .map(
        (pair, i) =>
          "<div class=bars><b>" +
          channels[i] +
          "</b><article>" +
          pair
            .map(
              (a, j) =>
                "<section>Q" +
                (j + 1) +
                '<div style="background:' +
                (j ? "var(--sage)" : "var(--sun)") +
                ";width:calc((100% - 100px) * " +
                a[m] / max +
                ')"></div>' +
                money(a[m]) +
                "</section>",
            )
            .join("") +
          "</article></div>",
      )
      .join("");
}

function review() {
  let loss = stats.map(([a, b]) => a.Profit - b.Profit),
    max = Math.max(...loss),
    msg = "";
  if (
    memo[0]?.trim().toLowerCase() !== channels[loss.indexOf(max)].toLowerCase()
  )
    msg = "Compare Q1 profit minus Q2 profit for each channel.";
  else if (Number(memo[1]?.replace(/[$, ]/g, "")) !== max)
    msg = "The channel is right. Subtract its Q2 profit from Q1 profit.";
  else if (prompts.some((_, i) => !memo[i]?.trim()))
    msg = "The numbers are right. Complete your memo and methods.";
  else {
    recordProject();
    msg =
      "Correct channel and decline. Your memo is saved. Use the rubric to assess the writing yourself. " +
      (Object.keys(state.done).length === lessons.length
        ? "All " + lessons.length + " lessons and the project are complete!"
        : "");
  }
  $("#review").innerHTML =
    '<div class="feedback ' +
    (state.finished ? "ok" : "") +
    '">' +
    msg +
    "</div>";
}

function report() {
  let m = memo.metric || "Profit";
  return (
    "# Store performance | H1 2025\n\n" +
    prompts.map((q, i) => "## " + q + "\n\n" + (memo[i] || "")).join("\n\n") +
    "\n\n## " +
    m +
    " by channel (USD)\n\n\u0060\u0060\u0060\n" +
    stats
      .map(
        (pair, i) =>
          channels[i] +
          "\n" +
          pair
            .map(
              (a, j) =>
                "Q" +
                (j + 1) +
                " " +
                "█".repeat(
                  Math.round(
                    (32 * a[m]) / Math.max(...stats.flat().map((b) => b[m])),
                  ),
                ) +
                " " +
                money(a[m]),
            )
            .join("\n"),
      )
      .join("\n") +
    "\n\u0060\u0060\u0060\n\nSource: Datafield fictional orders.csv"
  );
}
