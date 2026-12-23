const workshops = [
  {
    title: "Write a metric brief",
    brief:
      "The store manager wants more sales next quarter. Turn this request into a one-page specification a second analyst can reproduce.",
    steps: [
      "Use orders.csv. Define a start date, end date, unit of observation and comparison period. Decide how to handle missing and zero revenue.",
      "Choose a headline number and a guardrail. Write each formula, the intended audience and a condition that calls for action.",
      "Calculate the two numbers for Q1 and Q2, then explain one limitation of the data in plain language.",
    ],
    example:
      "Compare total order revenue in April–June 2025 against January–March. Count one row per order. Flag missing amounts and retain valid zero-dollar transactions. Use total profit as a guardrail. Sales increased from $13,855 to $15,342 while profit fell from $4,176 to $2,814. Ask operations to investigate costs before expanding. The file does not separate refunds or overhead.",
  },
  {
    title: "Build a refreshable workbook",
    brief:
      "Create a workbook for a colleague who receives a replacement orders file every month. Deliver raw, checks and summary sheets.",
    steps: [
      "Import the CSV into a table called Orders. Keep the original fields and add a calculated Profit column. Set numeric and date formats explicitly.",
      "On Checks, count rows, count blank IDs and test whether the calculated profit sum equals sales less cost. Write which columns must be unique.",
      "Build a pivot with channel on rows and product on columns. Use summed revenue. Refresh and compare the row and grand totals to Checks.",
    ],
    example:
      "Use =[@revenue]-[@cost] for Profit in an Excel table. Check =ROWS(Orders[id]), =COUNTBLANK(Orders[id]) and =SUM(Orders[Profit])-SUM(Orders[revenue])+SUM(Orders[cost]). Expect 240, zero and zero. Require unique order IDs. The pivot totals $29,197. Partner, Retail and Web contribute $9,349, $9,342 and $10,506 respectively.",
  },
  {
    title: "Audit sales by region",
    brief:
      "The sales director wants a regional ranking and assurance that the customer join did not change revenue.",
    steps: [
      "Run a baseline query for order count and total revenue. Check customer keys for duplicates and unmatched orders before joining.",
      "Join orders to customers using a left join. Group by region and sort highest revenue first. Include order count and total revenue.",
      "Export the results and reconcile them to your baseline. Explain how a new unmatched order would appear.",
    ],
    example:
      "SELECT c.region, COUNT(*) AS n, SUM(o.revenue) AS sales FROM orders o LEFT JOIN customers c ON o.customer_id=c.id GROUP BY c.region ORDER BY sales DESC\n\nSouth leads with $7,944 from 65 orders. North has $7,450, West $7,089 and East $6,714. Totals are 240 and $29,197. A missing customer creates a NULL region that should be investigated.",
  },
  {
    title: "Find the losses in pandas",
    brief:
      "Use the notebook to create a review queue for the customer operations team. The output should contain one row per loss-making order.",
    steps: [
      "Create a profit column without modifying the imported amounts. Filter negative profit, then sort by profit and ID.",
      "Export the loss rows with date, order ID, channel and profit. Assert that every result is negative.",
      "Write a summary that distinguishes the number of loss-making orders from the net profit of the business.",
    ],
    example:
      'audit = df.assign(profit=df.revenue-df.cost)\nloss = audit.loc[audit.profit.lt(0), ["day","id","channel","profit"]].sort_values(["profit","id"])\nassert len(loss)==6 and loss.profit.lt(0).all()\nloss.to_csv("losses.csv", index=False)\n\nSix orders lost money. Across all orders, profit is still positive at $6,990.',
  },
  {
    title: "Evaluate an experiment",
    brief:
      "A redesign converted 120 of 1,000 accounts. The existing design converted 100 of 1,000. Write the launch decision for a manager who wants at least one percentage point of improvement.",
    steps: [
      "Calculate rates, absolute lift in percentage points and relative lift. Identify the independent unit and exposure period you would verify.",
      "For independent groups, estimate the difference standard error as the square root of the sum of each rate times one minus that rate divided by group size. Use 1.96 standard errors on either side.",
      "Compare the interval with the one-point threshold. State the next decision and a guardrail.",
    ],
    example:
      "The rates are 12% and 10%. Lift is 2 percentage points or 20% relative. SE is approximately 0.014. The 95% interval is roughly −0.74 to 4.74 points. It includes improvements below one point and possible harm. Check randomization and equal follow-up. Avoid a broad rollout on this result alone. Plan a follow-up test with cancellation rate as a guardrail.",
  },
  {
    title: "Build a manager dashboard",
    brief:
      "Prepare a single page for a monthly trading review. A reader should be able to find sales, profit and margin for a selected region in under a minute.",
    steps: [
      "Connect the customer dimension and order fact table. Build three measures using the measure lesson. Create a region slicer.",
      "Add a product bar chart, monthly trend and a table of exact values. Use explicit units and a title describing the selected time range.",
      "Clear filters and record the expected cards. Select North and check revenue independently in the SQL lab. Explain why individual margins should not be summed.",
    ],
    example:
      "All-region cards should show $29,197 sales, $6,990 profit and 23.94% margin. North sales are $7,450. A total margin is a ratio of aggregate amounts. Summing percentages ignores the underlying denominators. A useful layout places the cards above the trend and product comparison with the filter in a consistent location.",
  },
  {
    title: "Decompose a revenue change",
    brief:
      "Explain the quarterly increase to a team that suspects order volume has grown.",
    steps: [
      "Calculate order count and average order value by quarter. Use unrounded values in all intermediate steps.",
      "Compute the volume effect at the old average order value. Compute the value effect at the new order count. Reconcile the two effects to the change in total revenue.",
      "Repeat by channel. Identify the largest positive driver and any offsetting declines. State why the calculation does not establish a cause.",
    ],
    example:
      "Both quarters contain 120 orders. Average value rises from $115.4583 to $127.85, so the volume effect is zero and the value effect is $1,487. Web contributes $1,538 and Retail $457 while Partner loses $508. Counts are 40 per channel each quarter. Averages could move with pricing or product mix.",
  },
  {
    title: "Build a ticket snapshot",
    brief:
      "Create a reproducible support snapshot and an exceptions file from tickets.csv. Work in Power Query or pandas.",
    steps: [
      "Preserve text ticket IDs, trim team labels and lowercase them. Parse the timestamps. Capture row and unique ticket counts before transforming.",
      "Sort within each ticket and keep the latest source event. Resolve ties with the larger event ID. Split open and resolved tickets before checking durations.",
      "Report missing resolved durations separately. Explain whether replacing them with zero changes measured compliance.",
    ],
    example:
      "223 events describe 120 tickets. The latest snapshot has 17 open and 103 resolved tickets. Eight resolved rows lack durations. Among 95 measured tickets, 62 met the goal. Replacing the eight missing values with zero would count them all as successes and raise reported compliance from 65.26% to 67.96%. Keep them in the exceptions file.",
  },
  {
    title: "Publish a repeatable SQL report",
    brief:
      "Deliver one row per month with revenue and the change from the previous month. The first month must have a missing change.",
    steps: [
      "Use the SQL lab. First aggregate orders into calendar months. Inspect the six rows before adding the window calculation.",
      "Apply LAG to the aggregated table. Verify chronological order and explain what happens if a month disappears.",
      "Export the results. Report the biggest monthly increase and explain how a calendar table would change the treatment of gaps.",
    ],
    example:
      "WITH m AS (SELECT substr(day,1,7) AS month, SUM(revenue) AS sales FROM orders GROUP BY month) SELECT month,sales,sales-LAG(sales) OVER (ORDER BY month) AS change FROM m ORDER BY month\n\nApril rises by $580 from March. LAG uses the preceding row. Join to a complete calendar and verify source completeness before treating missing months as zero.",
  },
  {
    title: "Specify a reporting table",
    brief:
      "Design a table that supports a monthly performance email. Your teammate should know how to rebuild it and recognize a broken refresh.",
    steps: [
      "Write down the grain, key, currency, timezone and required columns. Include a refresh rule for corrections to prior months.",
      "Write SQL for a monthly channel summary and define four acceptance tests. Include one uniqueness check and one reconciliation.",
      "Simulate one duplicate ID in a copy of the spreadsheet. Explain which control catches the error even if the report and raw totals agree.",
    ],
    example:
      "Use (month, channel) as the key. Group by substr(day,1,7) and channel. Count rows and sum revenue and cost in USD. Keep source calendar dates and confirm timezone with the owner. Rebuild affected months after corrections. Test unique source IDs, unique summary keys, six months times three channels in this file, and $29,197 total revenue. The source ID check catches duplicates that propagate into both totals.",
  },
  {
    title: "Turn a notebook into a report",
    brief:
      "Produce a small Python report another analyst can rerun without touching any cells except file paths.",
    steps: [
      "Define one function to validate IDs, missing amounts and dates. Make it fail with a clear message on invalid input.",
      "Create a second function that returns revenue, cost, profit and margin grouped by channel. Export to CSV with no index column.",
      "Test valid data, a duplicate order and a zero revenue group. Explain how you represent an undefined margin.",
    ],
    example:
      'def summarize(data):\n    if data.id.isna().any() or not data.id.is_unique:\n        raise ValueError("Check order IDs")\n    if data[["day","revenue","cost"]].isna().any().any():\n        raise ValueError("Missing date or amount")\n    pd.to_datetime(data.day, errors="raise")\n    s = data.groupby("channel")[["revenue","cost"]].sum()\n    s["profit"] = s.revenue - s.cost\n    s["margin"] = s.profit / s.revenue.where(s.revenue.ne(0))\n    return s.reset_index()\n\nsummarize(df).to_csv("channel_report.csv",index=False)\n\nA zero denominator becomes missing. Duplicate IDs raise an exception.',
  },
  {
    title: "Choose a baseline forecast",
    brief:
      "A staffing team needs a one-day-ahead sales forecast. Compare two baselines and write a recommendation with a monitoring plan.",
    steps: [
      "Aggregate complete daily sales in time order. Plot the series and mark the final 28 dates as your evaluation period.",
      "For each day, predict the previous day’s revenue and the revenue seven days earlier. Compute absolute errors for both over exactly the same 28 dates.",
      "Compare MAE in dollars and list two reasons why the ranking might change next month. State when to reevaluate.",
    ],
    example:
      'daily = df.groupby("day").revenue.sum().sort_index()\nfor lag in [1,7]:\n    print((daily-daily.shift(lag)).tail(28).abs().mean())\n\nThe previous day averages $84.71 absolute error, compared with $86.43 for the weekly lag. The difference is small. Promotions and holiday schedules could reverse it. Track weekly error and repeat across earlier windows.',
  },
  {
    title: "Prepare a dashboard release",
    brief:
      "Create a release checklist for the retail report. Include a screen capture, a source description and an owner for failed refreshes.",
    steps: [
      "Document the expected results for no filter, Web, Q2, and both together. Check a slicer reset and test on a small screen.",
      "Have another person locate the sales trend and explain the units without instructions. Capture one issue and revise the report.",
      "Draft a handoff note that describes the refresh schedule, last complete date, permissions and recovery steps.",
    ],
    example:
      "Expected revenue in filter order is $29,197, $10,506, $15,342 and $6,022. The sample ends June 30, 2025. A handoff should name a report owner, state that the training data are static, and describe how to rerun the import, reconcile totals and restore the previous verified version if a refresh fails.",
  },
  {
    title: "Compare subscription cohorts",
    brief:
      "Build a month-one retention report for the product lead. Include both customers and recurring dollars.",
    steps: [
      "Download subscriptions.csv. Use the first observed paid month for each account. Verify that no account and month pair repeats.",
      "Use the cohort lesson to create account and revenue matrices. Calculate month-one ratios and exclude cohorts without complete follow-up.",
      "Explain the gap between count and revenue retention for May. State what data would distinguish expansion from differences in starting plan size.",
    ],
    example:
      "May retains 42 of 45 accounts, or 93.33%, and $1,820 of $1,840, or 98.91%. Match starting and follow-up amounts by account to separate upgrades from losses. Compare the starting prices of retained and lost accounts. Request plan-change logs to confirm why billed amounts changed.",
  },
  {
    title: "Review your portfolio",
    brief:
      "Choose one of the three cases and prepare a five-minute project walkthrough for an analyst interview.",
    steps: [
      "Write a project README with a decision question, dataset grain, processing steps, how to run it and a validation table.",
      "Include one annotated chart. Add alt text spelling out the important comparison and cite the synthetic dataset. Describe one alternative explanation.",
      "Give someone the files without verbal instructions. Ask them to reproduce one headline metric. Record what you had to fix.",
    ],
    example:
      "For the store case, use a paired bar chart of Web profit by quarter. Example alt text — Web profit fell from $1,490 in Q1 to $280 in Q2. Document the order grain and the calculation SUM(revenue-cost). Reconcile channel totals and show product-level changes. Acknowledge that unit cost drivers are missing. Add exact run instructions after the independent check.",
  },
  {
    title: "Run a mock interview",
    brief:
      "Set aside 45 minutes. Spend 20 on SQL, 15 on interpretation and 10 presenting. Work from a blank editor before opening any solution.",
    steps: [
      "List every registered customer with their Q1 order count. Count how many have no Q1 orders and how many placed at least two.",
      "Explain the difference between an inactive customer and a churned customer. Name the missing information needed to determine churn.",
      "Present a proposed activation test in one minute. Include assignment unit, primary outcome, a guardrail and what would change your recommendation.",
    ],
    example:
      "WITH counts AS (SELECT c.id, COUNT(o.id) AS n FROM customers c LEFT JOIN orders o ON c.id=o.customer_id AND o.quarter='Q1' GROUP BY c.id) SELECT SUM(n=0), SUM(n>=2) FROM counts\n\nSix registered customers have no Q1 order. Thirty-three have at least two. No purchase alone cannot establish churn without signup dates and an inactivity definition. Randomize eligible accounts to outreach or holdout. Track 30-day purchase rate and opt-outs. Stop expansion if opt-outs breach the agreed limit.",
  },
];
