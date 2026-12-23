// Append lessons to preserve the original completion IDs.
modules.push(
  ...[
    "Reliable data preparation",
    "SQL for reporting",
    "Analytical engineering",
    "Python workflows",
    "Experiments and forecasting",
    "Dashboard delivery",
    "Product and customer metrics",
    "Portfolio case studies",
    "Interview and job preparation",
  ],
);
lessons.push(
  ...[
    {
      title: "Read a messy export",
      intro:
        "Before fixing a file, define its grain and preserve a copy. The support queue case contains one event per ticket update. Several updates can belong to a single ticket. A manager wants one current row per ticket and a reliable time to resolution.",
      example:
        "Profile the support file~Download tickets.csv below. Import ticket_id as text to preserve leading zeros. Count rows and distinct IDs separately. List the unique team labels before trimming spaces. Compare the number of missing resolution times against the number of tickets still open. Save these checks as a small audit table.",
      question:
        "If five tickets appear once and three tickets appear twice, how many distinct tickets are there?",
      answer: "8",
      hint: "Count each underlying ticket once.",
      explanation:
        "Five plus three is eight. There are eleven update rows. Deduplicating without defining grain could erase genuine events.",
    },
    {
      title: "Choose the latest record",
      intro:
        "A duplicated ID can mean an accidental retry or a legitimate update. A snapshot should use the latest accepted update as of its reporting cutoff. For equal timestamps, use a stable sequence key agreed with the source owner.",
      example:
        "Build a repeatable rule~Sort by ticket_id ascending, updated_at descending and event_id descending. Give each ticket a row number starting at one. Keep its first row for the snapshot and keep the original history separately. Verify a second run produces the same event IDs.",
      question:
        "An open event arrived at 10:00 and a resolved event at 10:10. A retry of the first arrived at 10:20 with its original event timestamp. Which field defines business order?",
      answer:
        "Arrival time alone;The source update timestamp, then event ID;The status in alphabetical order",
      hint: "1",
      explanation:
        "A late retry must not reopen a closed ticket. Business time and ingestion time describe different events.",
    },
    {
      title: "Build a Power Query pipeline",
      intro:
        "Import the support CSV using Get Data and choose Transform Data. Set IDs to text, timestamps to date/time and resolution_minutes to a whole number. Inspect type errors before replacing values. Keep a raw query so each transformation can be traced.",
      example:
        "Normalize and refresh~Reference the raw query. Apply Trim and Lowercase to team. Group by ticket_id, keeping All Rows, and select the latest row within each nested table using updated_at and event_id. Expand status and duration. Load the result and compare its row count to the distinct ticket count. Refresh once to check repeatability.",
      question:
        "A refresh adds a new team spelling. Which process makes it visible next time?",
      answer:
        "Patch the output manually;Delete the unexpected rows;Join to a mapping table and report unmatched labels",
      hint: "2",
      explanation:
        "Keep the mapping as a maintained input. An unmatched report lets someone decide whether the new label is valid.",
    },
    {
      title: "Define service levels",
      intro:
        "The support manager promises that resolved tickets take at most 120 minutes. Report compliance among resolved tickets with valid durations, along with unresolved volume and missing measurements. Ignoring a growing backlog can make a team look faster than it is.",
      example:
        "Prepare the support brief~Use the latest snapshot. Flag negative or missing resolved durations, then count eligible tickets, compliant tickets and open tickets by team. Calculate the pooled rate from counts. Write a one-paragraph recommendation and state how incomplete tickets might change the ranking.",
      question:
        "There are 16 compliant resolutions, 4 late ones and 5 open tickets. Under this definition what percentage complied?",
      answer: "80",
      hint: "Only resolved, measured tickets enter the denominator.",
      explanation:
        "16 of 20 eligible resolutions meet the target. Report the five open tickets separately.",
    },
    {
      title: "NULL and conditional logic",
      intro:
        "SQL comparisons with missing data can evaluate to unknown. WHERE keeps true conditions only. A comparison such as cost = NULL never identifies a missing cost. Test IS NULL before comparing values in a CASE expression.",
      example:
        "Classify orders in the lab~SELECT\n  id,\n  CASE\n    WHEN cost IS NULL THEN 'unmeasured'\n    WHEN revenue < cost THEN 'loss'\n    WHEN revenue = cost THEN 'break-even'\n    ELSE 'profit'\n  END AS status\nFROM\n  orders\nORDER BY\n  id\nLIMIT\n  12",
      question:
        "Return id and a label of loss for revenue below cost, otherwise other. Use the first 8 orders in id order.",
      answer: "SQL",
      hint: "SELECT\n  id,\n  CASE\n    WHEN revenue < cost THEN 'loss'\n    ELSE 'other'\n  END\nFROM\n  orders\nORDER BY\n  id\nLIMIT\n  8",
      explanation:
        "CASE stops at its first true branch. If the source later permits missing costs, add an explicit branch for those records.",
    },
    {
      title: "Semi-joins and exclusions",
      intro:
        "Use EXISTS when you only need to know whether a match occurs. An inner join repeats a customer for every matching purchase. NOT EXISTS is a reliable way to find people with no matching event, even when the order key can be NULL.",
      example:
        "Find anyone who bought a Desk~SELECT\n  c.id\nFROM\n  customers c\nWHERE\n  EXISTS (\n    SELECT\n      1\n    FROM\n      orders o\n    WHERE\n      o.customer_id = c.id\n      AND o.product = 'Desk'\n  )\nORDER BY\n  c.id",
      question:
        "Return all registered customer IDs that never bought a Desk, including nonbuyers. Sort ascending.",
      answer: "SQL",
      hint: "SELECT\n  c.id\nFROM\n  customers c\nWHERE\n  NOT EXISTS (\n    SELECT\n      1\n    FROM\n      orders o\n    WHERE\n      o.customer_id = c.id\n      AND o.product = 'Desk'\n  )\nORDER BY\n  c.id",
      explanation:
        "The outer query preserves one row per customer. The product filter belongs inside the correlated subquery.",
    },
    {
      title: "Report on calendar time",
      intro:
        "Create one time key at the grain required by the decision. The store records dates in ISO format. In production, convert timestamps to the business time zone before grouping and document whether the end date is inclusive.",
      example:
        "Inspect your reporting range~SELECT\n  MIN(day),\n  MAX(day),\n  COUNT(DISTINCT day)\nFROM\n  orders",
      question:
        "Return month as YYYY-MM and average order revenue rounded to two decimals for Q1. Sort by month.",
      answer: "SQL",
      hint: "SELECT\n  substr(day, 1, 7) AS month,\n  ROUND(AVG(revenue), 2)\nFROM\n  orders\nWHERE\n  quarter = 'Q1'\nGROUP BY\n  month\nORDER BY\n  month",
      explanation:
        "Average order value weights each order equally. To average daily sales, sum per day first and include days with no transactions.",
    },
    {
      title: "Rank within groups",
      intro:
        "ROW_NUMBER assigns one position to each row. RANK shares positions and skips subsequent places after ties. DENSE_RANK shares positions without skipping. Use a deterministic tie-breaker when a report must return exactly one result.",
      example:
        "Rank sales in each channel~SELECT\n  channel,\n  id,\n  revenue,\n  ROW_NUMBER() OVER (\n    PARTITION BY\n      channel\n    ORDER BY\n      revenue DESC,\n      id\n  ) AS position\nFROM\n  orders\nORDER BY\n  channel,\n  position\nLIMIT\n  8",
      question:
        "Return product and id for the single largest revenue order per product. Break ties by smaller id. Sort by product.",
      answer: "SQL",
      hint: "WITH\n  ranked AS (\n    SELECT\n      product,\n      id,\n      ROW_NUMBER() OVER (\n        PARTITION BY\n          product\n        ORDER BY\n          revenue DESC,\n          id\n      ) AS pos\n    FROM\n      orders\n  )\nSELECT\n  product,\n  id\nFROM\n  ranked\nWHERE\n  pos = 1\nORDER BY\n  product",
      explanation:
        "The outer WHERE can filter a window result computed inside the CTE. Filtering globally with LIMIT 1 would drop the other products.",
    },
    {
      title: "Choose the table grain",
      intro:
        "A report needs both orders and monthly targets. An order is an event. A target belongs to a channel and month. Joining a monthly target directly to every order duplicates it. Sketch the keys of each table before writing the join.",
      example:
        "Make the keys compatible~Aggregate orders by month and channel first. Confirm the targets table has at most one row per month and channel. Join on both keys, list unmatched records and confirm that total orders and target values survive the merge.",
      question:
        "A $900 target joins to 12 orders. What wrong total appears if the target is summed after joining?",
      answer: "10800",
      hint: "Each order repeats the target.",
      explanation:
        "12 × 900 is 10,800. Aggregating both tables at the reporting grain prevents duplication.",
    },
    {
      title: "Reusable transformation layers",
      intro:
        "Separate ingestion, cleanup and business definitions. A raw table preserves the source. A staging query normalizes names and types. A reporting table defines measures at a stable grain. This makes a metric change easier to review.",
      example:
        "Build a small model~WITH\n  staged AS (\n    SELECT\n      id,\n      lower(trim(channel)) AS channel,\n      revenue - cost AS profit\n    FROM\n      orders\n  ),\n  report AS (\n    SELECT\n      channel,\n      SUM(profit) AS profit\n    FROM\n      staged\n    GROUP BY\n      channel\n  )\nSELECT\n  *\nFROM\n  report\nORDER BY\n  channel",
      question:
        "Return normalized lowercase channel, number of orders, and total profit. Sort by normalized channel.",
      answer: "SQL",
      hint: "WITH\n  cleaned AS (\n    SELECT\n      lower(trim(channel)) AS source,\n      revenue - cost AS profit\n    FROM\n      orders\n  )\nSELECT\n  source,\n  COUNT(*),\n  SUM(profit)\nFROM\n  cleaned\nGROUP BY\n  source\nORDER BY\n  source",
      explanation:
        "One layer defines normalization and profit. The next groups records. A named transformation makes downstream definitions easier to inspect.",
    },
    {
      title: "Test a data pipeline",
      intro:
        "Write tests as queries that return violating rows. Check required keys for NULL, unique keys for duplicates, foreign keys for missing matches and refreshes for unexpected drops in volume. Save expected ranges alongside business owners.",
      example:
        "Try a failing test~SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*)>1",
      question:
        "Repeated customer IDs appear in orders. Which rule should replace this invalid uniqueness test?",
      answer:
        "Require unique order IDs and valid customer references;Keep one purchase per customer;Require every customer to make an order",
      hint: "0",
      explanation:
        "The expected relationship is many orders per customer. Uniqueness belongs on the order ID and the customer dimension key.",
    },
    {
      title: "Read query plans and control cost",
      intro:
        "On large tables, read the query plan before changing code. A scan visits many records. An index can narrow a selective lookup, though scans may be cheaper for small tables. A broad join or unnecessary sort may dominate the runtime.",
      example:
        "Measure before optimizing~Compare a predicate on substr(day,1,7) with a direct date range on the raw day column. A range can use an ordinary index on day in an indexed database. In the course lab, compare returned totals. In a database that supports plan inspection, compare rows scanned and elapsed time under similar conditions.",
      question:
        "Which filter includes all of February 2025 using a direct half-open range?",
      answer:
        "day > '2025-02-01' AND day < '2025-02-28';day >= '2025-02-01' AND day < '2025-03-01';day < '2025-03-01'",
      hint: "1",
      explanation:
        "Use the first instant of the next period as the exclusive boundary. Verify identical results before comparing performance.",
    },
    {
      title: "Write reusable functions",
      intro:
        "A function gives a calculation a name, accepts inputs and returns a result. Decide how it should handle zero denominators and invalid values before using it in a report. Keep formatting separate so later calculations still receive numbers.",
      example:
        "Try this in the notebook~def margin(sales, cost):\n    if sales == 0:\n        return None\n    return (sales - cost) / sales\n\nassert margin(0, 5) is None\nassert margin(80, 60) == 0.25",
      question: "What percentage does margin(120, 150) represent?",
      answer: "-25",
      hint: "Subtract cost first, then divide by sales.",
      explanation:
        "A loss is a valid negative margin. Zero revenue has no defined margin under this rule.",
    },
    {
      title: "Parse dates and currency",
      intro:
        "Read a messy column as text first. Normalize known symbols, convert to the intended type, and count values lost to parsing. An unexplained coercion to missing data can bias an average or silently remove a row from a group.",
      example:
        'Keep an exception report~s = pd.Series(["$18", "$24", "pending", None])\namount = pd.to_numeric(s.str.replace("$", "", regex=False), errors="coerce")\nprint(s[s.notna() & amount.isna()])\ndf["day"] = pd.to_datetime(df["day"], format="%Y-%m-%d")',
      question:
        "How many nonmissing original values failed numeric conversion?",
      answer: "1",
      hint: "Look for a string still present after removing dollar signs.",
      explanation:
        "Only pending is a newly introduced missing value. None was already missing. Save both counts for the audit.",
    },
    {
      title: "Reshape a report",
      intro:
        "A long table stores one observation per row. A wide table displays measures across columns. Use pivot_table with an explicit aggregation for repeated keys. Use melt to turn display columns back into observations.",
      example:
        'Compare products across quarters~wide = df.pivot_table(index="product", columns="quarter", values="revenue", aggfunc="sum")\nprint(wide.assign(change=wide.Q2-wide.Q1))\nlong = wide.reset_index().melt(id_vars="product", value_name="sales")',
      question:
        "Three products appear in both quarters. How many rows should long contain?",
      answer: "6",
      hint: "Each product and quarter pair is one observation.",
      explanation:
        "Three times two gives six. Check that long.sales.sum() equals the original revenue sum.",
    },
    {
      title: "Automate a monthly report",
      intro:
        "A hand-edited workbook can drift from the query that produced it. Write one function to validate input, aggregate data, and return a table. Test it with a tiny known example and then run it for all months.",
      example:
        'Build a repeatable summary~def monthly(data):\n    assert data.id.is_unique and data.id.notna().all()\n    assert data[["day","revenue"]].notna().all().all()\n    month = pd.to_datetime(data.day).dt.to_period("M")\n    result = data.groupby(month).revenue.sum()\n    assert result.sum() == data.revenue.sum()\n    return result\nprint(monthly(df))',
      question:
        "If January is accidentally loaded twice with identical order IDs, which check stops the run first?",
      answer:
        "The month conversion;The final sum comparison;The unique ID assertion",
      hint: "2",
      explanation:
        "An internal total can reconcile even after a duplicate import. Checking keys catches the duplication earlier.",
    },
    {
      title: "Design a credible experiment",
      intro:
        "A signup redesign might increase registrations while attracting people who never return. Choose one primary metric and a guardrail. Define the unit of randomization, exposure date, observation window and exclusion rules before looking at results.",
      example:
        "Draft a test brief~Assign each eligible account to a stable variant. Track seven-day activation per assigned account. Monitor cancellations as a guardrail. Decide the smallest worthwhile change, baseline rate, false positive rate and desired power before setting sample size. Let every included account finish its seven-day window.",
      question:
        "An account visits five times. What preserves a user-level test?",
      answer:
        "Reassign at each visit;Assign once and keep the variant stable;Keep only visits that converted",
      hint: "1",
      explanation:
        "Repeated exposure to both experiences can contaminate the comparison. Include all eligible assigned accounts under the planned definition.",
    },
    {
      title: "Audit sample allocation",
      intro:
        "Before reading outcomes, verify that treatment assignment and event logging behaved as intended. A strong imbalance against a planned allocation may reflect a tracking bug. A quick diagnostic is the sum of squared differences from expected counts divided by expected counts.",
      example:
        "Investigate a split~A 50/50 test has 1,000 observations. You see 550 in A and 450 in B. Expected counts are 500 each. Compute (550−500)²/500 + (450−500)²/500. Check device and date segments before concluding the experiment worked.",
      question: "What is the value of the diagnostic?",
      answer: "10",
      hint: "Each group contributes 2,500 divided by 500.",
      explanation:
        "The two contributions each equal 5. Investigate assignment logs, duplicate IDs and missing events before making a launch decision.",
    },
    {
      title: "Practical significance",
      intro:
        "A precise estimate can be too small to justify a rollout. Translate absolute lift into a decision using eligible volume, contribution per outcome and cost. Keep the uncertainty range beside the point estimate.",
      example:
        "Turn lift into a decision~A checkout change adds an estimated 0.4 percentage points across 50,000 visitors a month. Each extra purchase contributes $12 and maintenance costs $1,500. A plausible lower endpoint of 0.1 points would yield only 50 purchases, so downside matters.",
      question:
        "At the point estimate, what is monthly incremental contribution after maintenance in dollars?",
      answer: "900",
      hint: "Multiply 50,000 by 0.004 and by $12, then deduct the monthly cost.",
      explanation:
        "200 purchases add $2,400 before maintenance. At the lower endpoint the net result would be −$900. Propose a staged rollout with a review threshold.",
    },
    {
      title: "Backtest a time series",
      intro:
        "A rolling forecast uses only information available at each historical decision time. The horizon matters. A one-day model can use yesterday’s actual sales. A seven-day plan made today cannot use actual sales from next week.",
      example:
        'Test two simple baselines~daily = df.groupby("day").revenue.sum().sort_index()\nnaive = daily.shift(1)\nweekly = daily.shift(7)\nerrors = pd.DataFrame({"prior":daily-naive, "seasonal":daily-weekly}).dropna()\nprint(errors.tail(28).abs().mean())',
      question:
        "You plan the next seven days all at once. Which feature is known for every forecast date at cutoff?",
      answer:
        "Sales one day before each target;Actual sales during the target week;Sales seven days before each target",
      hint: "2",
      explanation:
        "For the last target, its seven-day lag is today. A one-day lag for that target would require a future observation.",
    },
    {
      title: "Translate a stakeholder request",
      intro:
        "A manager asks for “a dashboard of everything.” Find the meeting where the report will be used, the decision it should inform and the action threshold. Write a short definition for every measure and get agreement before designing charts.",
      example:
        "Draft a one-page brief~For the support queue, decide who should receive staffing help next week. Show measured compliance, open backlog, eligible volume and missing duration count by team. Define a minimum volume before comparing teams. Record the timezone and latest included update.",
      question: "Which detail is essential before comparing service levels?",
      answer:
        "The dashboard logo;A shared eligibility rule and time threshold;The report file size",
      hint: "1",
      explanation:
        "Changing who qualifies changes the rate. A small denominator makes rankings unstable, so show counts beside rates.",
    },
    {
      title: "Time intelligence in Power BI",
      intro:
        "Build a calendar with one row for every date in the analysis period. Set the date type, mark the date table and connect Date to orders[day]. Use the calendar fields for date slicers and sort month labels using a numeric key.",
      example:
        "Compare to the prior month~Calendar = CALENDAR(DATE(2025,1,1), DATE(2025,12,31))\nPrior Sales = CALCULATE([Sales], DATEADD('Calendar'[Date], -1, MONTH))\nGrowth = DIVIDE([Sales] - [Prior Sales], [Prior Sales])",
      question:
        "For March sales of $5,000 and February sales of $4,000, what growth percentage should display?",
      answer: "25",
      hint: "Divide the change by February sales.",
      explanation:
        "The increase is 1,000 on a base of 4,000. Create Calendar as a table first and add the two measures separately. Leave growth blank when the prior period is missing.",
    },
    {
      title: "Audit visual interactions",
      intro:
        "Each slicer, drill-through page and cross-filter changes what a number means. Plan test cases for default state, one selection, conflicting filters and clearing selections. Reconcile figures with an independent query.",
      example:
        "Build a test matrix~Record expected and observed revenue for all sales, Web only, Q2 only, and Web in Q2. Use the SQL lab as the independent calculation. Then check a zero-row filter and make the empty state explicit. Repeat for keyboard navigation and narrow screens.",
      question:
        "An overall total is supposed to remain fixed when a channel is selected. Which check detects a configuration bug?",
      answer:
        "Compare its value before and after the slicer change;Change the font size;Hide the slicer",
      hint: "0",
      explanation:
        "A grand total may need its filter interaction disabled or a measure that removes only the channel filter. Confirm the date filter still applies.",
    },
    {
      title: "Publish a dashboard handoff",
      intro:
        "A useful handoff includes a data dictionary, source owner, refresh schedule and known limits. Make sensitive fields inaccessible to unauthorized audiences. Hiding a visual alone does not restrict access to the underlying data.",
      example:
        "Rehearse the delivery~Prepare a screenshot with a clear title, date range and units. Write instructions for resetting filters. Create a validation checklist covering access roles, refresh errors and stale data. Give a colleague a question to answer without coaching and record where they hesitate.",
      question: "What should a reader see if yesterday’s refresh failed?",
      answer:
        "A zero for yesterday;No indication;The last successful refresh and a visible warning",
      hint: "2",
      explanation:
        "Missing data can be mistaken for lost sales. State what period is complete, who is investigating and when the next update is expected.",
    },
    {
      title: "Recurring revenue movement",
      intro:
        "Separate acquisition from changes within the existing customer base. Start with monthly recurring revenue, add new subscriptions, expansion and reactivation, then subtract contraction and churn. A closing balance should reconcile to the next month’s opening balance.",
      example:
        "Build a revenue bridge~A subscription business starts at $20,000, adds $3,000 from new customers and $900 from upgrades, loses $400 from downgrades and $1,200 from cancellations. Draw a waterfall and reconcile each category to customer-level movements.",
      question: "What is closing recurring revenue in dollars?",
      answer: "22300",
      hint: "Add positive changes and subtract the reductions.",
      explanation:
        "20,000 + 3,000 + 900 − 400 − 1,200 = 22,300. A closing balance alone can hide worsening retention.",
    },
    {
      title: "Net revenue retention",
      intro:
        "Net revenue retention tracks the same starting customers. Include their expansions, downgrades and churn. Exclude sales to new customers. Gross retention also excludes expansion. Define how reactivation is treated before comparing periods.",
      example:
        "Follow the original base~Start at $20,000, with $900 expansion, $400 contraction and $1,200 churn from that base. Gross retention is (20,000 − 400 − 1,200) ÷ 20,000. Calculate net retention using the same base plus expansion.",
      question: "What is net revenue retention as a percentage?",
      answer: "96.5",
      hint: "The numerator is starting revenue plus expansion minus losses.",
      explanation:
        "19,300 ÷ 20,000 = 96.5%. Gross retention is 92%. New sales may grow the business even as existing customer revenue shrinks.",
    },
    {
      title: "Cohort analysis in practice",
      intro:
        "Download subscriptions.csv. Each row is one active account in a paid month. The first observed month is the cohort. Customers can leave and return. Count each ID once per month, then compare cohorts at equal ages.",
      example:
        'Build a retention matrix~import pandas as pd\ns = pd.read_csv("subscriptions.csv")\ns["period"] = pd.PeriodIndex(s.month, freq="M")\ns["cohort"] = s.groupby("account").period.transform("min")\ns["age"] = s.period.astype(\'int64\') - s.cohort.astype(\'int64\')\nn = s.groupby(["cohort","age"]).account.nunique().unstack()\nprint(n.div(n[0], axis=0))',
      question:
        "Data ends in June. A customer first joins in May. Which retention age is still unobservable?",
      answer: "Month zero;Month one;Month two",
      hint: "2",
      explanation:
        "Month two occurs in July. Keep future months blank. Fill a missing past cell with zero only after checking that reporting for that month is complete.",
    },
    {
      title: "Contribution and payback",
      intro:
        "A channel can generate high sales yet take too long to recover acquisition spending. Estimate monthly contribution per active customer as recurring revenue less variable service costs. Compare cumulative contribution to acquisition cost for a real cohort.",
      example:
        "Assess a subscription offer~A new customer costs $120 to acquire and produces $30 monthly revenue with $10 monthly service cost. Under an assumption of no churn or discounting, divide acquisition cost by monthly contribution. Stress-test what happens if only half of the starting cohort remains by month four.",
      question:
        "How many full months are needed to recover $120 under the simple no-churn assumption?",
      answer: "6",
      hint: "Each month contributes $20.",
      explanation:
        "Six months at $20 covers acquisition. In a cohort analysis, divide total cumulative contribution by the original number acquired, including people who later cancel.",
    },
    {
      title: "Case one · Support operations",
      intro:
        "Create an independent portfolio artifact with tickets.csv. Your audience is a support lead who can move one person between teams. Investigate whether apparent service problems reflect capacity, missing timestamps or a backlog.",
      example:
        "Deliver a service review~Submit a raw-to-snapshot transformation, an exception table and a chart showing measured compliance beside open counts. Include the latest event cutoff. Compare teams with and without tickets of unknown duration treated as late. State which conclusion changes under that assumption.",
      question: "Which date should govern the snapshot cutoff?",
      answer:
        "The date someone opens the file;The source update timestamp;The export filename",
      hint: "1",
      explanation:
        "A reproducible snapshot uses a fixed source cutoff. A decision brief should show how much of the team comparison depends on unmeasured outcomes.",
    },
    {
      title: "Case two · Subscription retention",
      intro:
        "A product lead wants to know if newer customers retain better. Use subscriptions.csv to compare first observed cohorts in the first six months of 2025. Separate customer count retention from revenue retention. Changes in plan mix can move them in different directions.",
      example:
        "Deliver a cohort memo~Create a triangular matrix of paid account retention with cohort sizes. Compare month-one retention for cohorts that have reached that age. Calculate recurring revenue from the same accounts at month one divided by starting revenue. Identify a follow-up test and a limitation of the six-month observation window.",
      question:
        "Which cohort should be excluded from a month-one ranking through June?",
      answer: "January;April;June",
      hint: "2",
      explanation:
        "June entrants have no follow-up month. Do not rank a missing future result as zero. Account counts and monthly revenue need separate denominators.",
    },
    {
      title: "Case three · Channel profitability",
      intro:
        "Use the store data for the final project. A manager sees rising sales and falling profit. Separate changes in revenue and cost, then test whether a shift in order mix explains the result. Preserve the distinction between an observed pattern and a proven cause.",
      example:
        "Build the evidence pack~Write a SQL summary grouped by channel and quarter. Add product and check if the direction holds within each product. Reconcile totals with an independent spreadsheet or pandas analysis. Export the result and annotate the main cost change. Finish the memo on the Final project page.",
      question:
        "Which check is strongest before presenting your channel breakdown?",
      answer:
        "The chart has three colors;Channel totals tie to source totals in both quarters;The first channel has the largest labels",
      hint: "1",
      explanation:
        "Check revenue and cost independently. Offsetting errors can leave aggregate profit looking correct.",
    },
    {
      title: "Document a reproducible project",
      intro:
        "A hiring reviewer should be able to find the decision, inspect your reasoning and reproduce the main result. Include only data you have permission to share. Identify the course files as fictional and distinguish them from workplace experience.",
      example:
        "Structure a project repository~Start a README with one decision and the main result. List data sources, grain, assumptions and exclusions. Put SQL and notebook files in run order. Include a dependency list, a chart with units and a reconciliation test. Try a fresh run from an empty output directory and compare totals.",
      question: "Which evidence makes a result easiest to verify?",
      answer:
        "A saved transformation, source description and expected control totals;A cropped dashboard image alone;A list of tools",
      hint: "0",
      explanation:
        "A reviewer can rerun the transformation and check its output. Include a screenshot as a quick preview and keep private data out of public examples.",
    },
    {
      title: "Build a skills checklist",
      intro:
        "Pick a target role such as reporting analyst, product analyst or operations analyst. Collect several job descriptions and mark repeated tasks. Match each task to evidence from a project, a query or a presentation. Identify requirements without supporting work.",
      example:
        "Audit your portfolio~Make a table with columns for skill, artifact, what you can explain and next practice task. For reporting roles, demonstrate SQL joins, spreadsheet reconciliation and dashboard filters. For product roles, include a cohort comparison and an experiment critique. Remove claims you cannot demonstrate.",
      question:
        "Which bullet communicates verifiable evidence from a practice case?",
      answer:
        "Expert in all analytics platforms;In a simulated retail case, reconciled 240 orders across SQL and pandas and explained quarterly profit movement;Improved actual company profits by 40%",
      hint: "1",
      explanation:
        "Name the setting, analysis and evidence. Avoid presenting simulated business outcomes as achievements at an employer.",
    },
    {
      title: "Live SQL interview",
      intro:
        "Start by restating the requested output grain and clarifying the time range, treatment of missing data and tie rule. Work on a small example before writing the query. Explain how you know the join preserves the intended population.",
      example:
        "Rehearse for ten minutes~A recruiter asks which registered customers bought twice or more in Q1. Sketch the join, filter dates, count orders per customer and inspect one ID manually. Explain why customers with no orders do not qualify. Then answer the variation below.",
      question:
        "Return every registered customer id and its Q1 order count, including zero. Sort by customer id.",
      answer: "SQL",
      hint: "SELECT\n  c.id,\n  COUNT(o.id) AS n\nFROM\n  customers c\n  LEFT JOIN orders o ON c.id = o.customer_id\n  AND o.quarter = 'Q1'\nGROUP BY\n  c.id\nORDER BY\n  c.id",
      explanation:
        "Keep the quarter condition in ON. COUNT(o.id) ignores NULL from an unmatched row. COUNT(*) would yield a misleading one.",
    },
    {
      title: "Present a take-home analysis",
      intro:
        "Time-box a mock assignment. Spend 10 minutes clarifying scope, 20 checking quality, 35 analyzing, 15 writing and 10 reviewing. Deliver a concise recommendation with one chart and a technical appendix. Note any questions you could not resolve.",
      example:
        "Rehearse the handoff~Give a two-minute briefing on the support case. State your decision, quantify the evidence and acknowledge the largest uncertainty. Ask a peer to challenge an assumption. Show how the recommendation changes if unresolved tickets are counted as late.",
      question:
        "A stakeholder questions your conclusion. What is the most useful response?",
      answer:
        "Repeat the headline;Show the assumption and rerun a plausible alternative;Delete the surprising observations",
      hint: "1",
      explanation:
        "Sensitivity analysis shows which assumptions matter. State what additional data could resolve the disagreement and who would collect it.",
    },
    {
      title: "Run a readiness review",
      intro:
        "Use a timed dry run before applying. Solve a join, a window function and a data quality check without revealing answers. Explain a confidence interval in plain language. Walk through a dashboard and defend one metric choice. Repeat any task that still needs a reference.",
      example:
        "Set a concrete exit test~Ask a reviewer to run one portfolio project from your README. Give yourself one point each for correct grain, reproducibility, validation, a clear visual, quantified findings, uncertainty, a feasible action and concise delivery. Revise missing items, then finish the retail capstone and export your memo.",
      question: "Which result gives the best evidence of independent practice?",
      answer:
        "Completing every page as quickly as possible;Copying a worked query into the lab;Solving an unseen variation and explaining the checks",
      hint: "2",
      explanation:
        "Use practice results to target gaps. Readiness depends on the role and the quality of your independent work. Keep the original solution, your revision and a note explaining the improvement.",
    },
  ],
);
