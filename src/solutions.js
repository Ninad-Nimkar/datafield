// Worked answers enter the page only when the learner requests one.
function solution() {
  let answer, reason;
  if (page === 4) {
    const problem = currentExercise();
    answer = problem.solution;
    if (problem.answer !== undefined) answer += "\n\nResult: " + problem.answer;
    reason = problem.reason;
  } else {
    const current = lessons[state.idx];
    answer =
      current.answer === "SQL"
        ? current.hint
        : current.answer.includes(";")
          ? current.answer.split(";")[Number(current.hint)]
          : current.answer;
    reason = current.explanation;
  }
  modal(
    "Worked solution",
    `<pre>${escapeHtml(answer)}</pre><p>${escapeHtml(reason)}</p>`,
  );
}

function caseSolution(which) {
  const cases = {
    support: `<p>Normalize team names, sort by update time and event ID, and keep the final update per ticket. The snapshot has 120 tickets. Of the 103 marked resolved, eight lack durations.</p>
     ${table(
       ["Team", "Open", "Measured", "On time"],
       [
         ["Account", 6, 31, 27],
         ["Billing", 6, 32, 16],
         ["Inbox", 5, 32, 19],
       ],
     )}
     <p>Billing has the lowest observed compliance at 50%. Counting unknown resolved durations as late gives 16 out of 34, still the lowest. Inspect billing workload and missing durations before changing staffing. These data have no handling hours per worker.</p>
     <pre>t = pd.read_csv("tickets.csv", dtype={"ticket_id": str})
t["team"] = t.team.str.strip().str.lower()
latest = (t.sort_values(["updated_at","event_id"])
           .drop_duplicates("ticket_id", keep="last"))
closed = latest[latest.status.eq("resolved")]
print(closed.groupby("team").resolution_minutes.agg(
    measured="count", on_time=lambda v: v.le(120).sum()))</pre>`,
    subscription: `<p>Assign the first paid month to each account, subtract it from the observation month and compare month one to month zero. Exclude June entrants because July is outside this file.</p>
     ${table(
       ["Start", "Accounts retained", "Revenue retained"],
       [
         ["Jan", "21 / 33", "870 / 1,340"],
         ["Feb", "28 / 36", "1,070 / 1,300"],
         ["Mar", "26 / 39", "940 / 1,500"],
         ["Apr", "36 / 42", "1,460 / 1,660"],
         ["May", "42 / 45", "1,820 / 1,840"],
       ],
     )}
     <p>May has the highest observed month-one account retention at 93.3%. Revenue retention is 98.9%. March interrupts a steady upward pattern. Check acquisition mix and longer follow-up before attributing improvements to onboarding.</p>
     <pre># After the cohort transformation in module 14
revenue = s.groupby(["cohort","age"]).mrr.sum().unstack()
print(pd.DataFrame({
    "accounts": n[1] / n[0],
    "revenue": revenue[1] / revenue[0]
}))</pre>`,
    retail: `<p>All 240 order IDs are distinct, all costs are present and all customer keys match. Sales rose from $13,855 to $15,342 while costs jumped from $9,679 to $12,528. Profit fell from $4,176 to $2,814.</p>
     <pre>SELECT channel, quarter,
       SUM(revenue) AS sales, SUM(cost) AS expense,
       SUM(revenue-cost) AS profit
FROM orders
GROUP BY channel, quarter
ORDER BY channel, quarter</pre>
     <p>Web profit fell by $1,210. Sales increased by $1,538, while costs increased by $2,748. Review Web fulfillment charges by product with operations and monitor weekly margin. The data show where the decline happened, but lack a breakdown of cost components.</p>`,
  };
  modal("Example analysis", cases[which]);
}

function lessonResources(index) {
  const support = [28, 29, 30, 31, 56].includes(index);
  const subscription = [54, 57].includes(index);
  if (support || subscription) {
    const csv = support ? "tickets.csv" : "subscriptions.csv";
    const description = support
      ? "One update per row. Times are UTC. Preserve leading zeros in ticket IDs."
      : "One active account per paid month, January–June 2025. MRR is monthly recurring revenue in USD.";
    return `<p class="small">${description}</p><div class="actions">
   ${button(icon("download") + csv, "download(" + (support ? 6 : 7) + ")")}
   ${button(icon("eye") + "Case solution", support ? "caseSolution('support')" : "caseSolution('subscription')")}
   </div>`;
  }
  if (index === 58) return button("Open final project", "go(2)");
  const downloads = [
    4, 5, 6, 7, 12, 13, 14, 15, 16, 19, 21, 22, 23, 24, 26, 27, 36, 37, 38, 39,
    40, 41, 42, 43, 47, 49, 50,
  ];
  return downloads.includes(index) ? files() : "";
}
