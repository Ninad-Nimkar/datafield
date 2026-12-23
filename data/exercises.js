// Levels 0, 1 and 2 correspond to Easy, Medium and Hard.
const exercises = [
  {
    id: "sql-1",
    skill: "SQL",
    level: 0,
    title: "First orders",
    prompt:
      "List id, day and product for the first five orders by ascending id.",
    solution:
      "SELECT\n  id,\n  day,\n  product\nFROM\n  orders\nORDER BY\n  id\nLIMIT\n  5",
    reason: "Without an explicit sort, a database may return any five rows.",
  },
  {
    id: "sql-2",
    skill: "SQL",
    level: 0,
    title: "Large purchases",
    prompt:
      "Find Web orders worth at least $160. Return id and revenue, largest amount first, then smallest id.",
    solution:
      "SELECT\n  id,\n  revenue\nFROM\n  orders\nWHERE\n  channel = 'Web'\n  AND revenue >= 160\nORDER BY\n  revenue DESC,\n  id",
    reason:
      "The threshold includes exactly 160. The secondary key makes ties predictable.",
  },
  {
    id: "sql-3",
    skill: "SQL",
    level: 0,
    title: "Monthly extract",
    prompt:
      "Return id and day for Retail orders in February 2025, sorted by id.",
    solution:
      "SELECT\n  id,\n  day\nFROM\n  orders\nWHERE\n  channel = 'Retail'\n  AND day >= '2025-02-01'\n  AND day < '2025-03-01'\nORDER BY\n  id",
    reason:
      "A half-open date range also works if the last date has a time attached.",
  },
  {
    id: "sql-4",
    skill: "SQL",
    level: 0,
    title: "Customer reach",
    prompt: "Return a single count of distinct customers who bought a Lamp.",
    solution:
      "SELECT\n  COUNT(DISTINCT customer_id)\nFROM\n  orders\nWHERE\n  product = 'Lamp'",
    reason: "Filter transactions first. A frequent shopper still counts once.",
  },
  {
    id: "sql-5",
    skill: "SQL",
    level: 0,
    title: "Loss review",
    prompt:
      "Return id and profit for orders sold below cost. Show the most negative profit first and break ties by id.",
    solution:
      "SELECT\n  id,\n  revenue - cost AS profit\nFROM\n  orders\nWHERE\n  revenue < cost\nORDER BY\n  profit,\n  id",
    reason:
      "A negative difference signals a loss. A zero margin sale is excluded.",
  },
  {
    id: "sql-6",
    skill: "SQL",
    level: 0,
    title: "Catalog mix",
    prompt: "List each product and its order count. Sort by product name.",
    solution:
      "SELECT\n  product,\n  COUNT(*) AS volume\nFROM\n  orders\nGROUP BY\n  product\nORDER BY\n  product",
    reason:
      "The table contains one row per order, so a row count gives order volume.",
  },
  {
    id: "sql-7",
    skill: "SQL",
    level: 1,
    title: "Loyal customers",
    prompt:
      "Show customer_id and order count for customers with at least six orders. Sort by count descending and then customer_id ascending.",
    solution:
      "SELECT\n  customer_id,\n  COUNT(*) AS n\nFROM\n  orders\nGROUP BY\n  customer_id\nHAVING\n  COUNT(*) >= 6\nORDER BY\n  n DESC,\n  customer_id",
    reason: "HAVING tests the size of each completed group.",
  },
  {
    id: "sql-8",
    skill: "SQL",
    level: 1,
    title: "Geographic sales",
    prompt:
      "Return region and Q2 revenue for every region that had Q2 sales. Sort by region.",
    solution:
      "SELECT\n  c.region,\n  SUM(o.revenue) AS sales\nFROM\n  customers c\n  JOIN orders o ON c.id = o.customer_id\nWHERE\n  o.quarter = 'Q2'\nGROUP BY\n  c.region\nORDER BY\n  c.region",
    reason:
      "Each order matches one customer. Confirm the sums add to total Q2 sales.",
  },
  {
    id: "sql-9",
    skill: "SQL",
    level: 1,
    title: "Inactive in Q2",
    prompt:
      "List all registered customer IDs with no Q2 purchase, sorted ascending. Include customers with no orders at all.",
    solution:
      "SELECT\n  c.id\nFROM\n  customers c\n  LEFT JOIN orders o ON o.customer_id = c.id\n  AND o.quarter = 'Q2'\nWHERE\n  o.id IS NULL\nORDER BY\n  c.id",
    reason:
      "Put the quarter predicate in the join so unmatched customers remain visible.",
  },
  {
    id: "sql-10",
    skill: "SQL",
    level: 1,
    title: "Channel margin",
    prompt:
      "Show channel and overall profit margin as a percentage rounded to two decimals. Sort by channel.",
    solution:
      "SELECT\n  channel,\n  ROUND(100.0 * SUM(revenue - cost) / NULLIF(SUM(revenue), 0), 2) AS margin\nFROM\n  orders\nGROUP BY\n  channel\nORDER BY\n  channel",
    reason:
      "Using 100.0 avoids integer division. Divide summed profit by summed revenue.",
  },
  {
    id: "sql-11",
    skill: "SQL",
    level: 1,
    title: "Monthly totals",
    prompt:
      "Return calendar month as YYYY-MM, order count and total cost. Sort chronologically.",
    solution:
      "SELECT\n  strftime('%Y-%m', day) AS month,\n  COUNT(*),\n  SUM(cost)\nFROM\n  orders\nGROUP BY\n  month\nORDER BY\n  month",
    reason: "Include the year to keep different years separate.",
  },
  {
    id: "sql-12",
    skill: "SQL",
    level: 1,
    title: "Two quarters side by side",
    prompt:
      "Return product, total Q1 revenue and total Q2 revenue in one row per product. Sort by product.",
    solution:
      "SELECT\n  product,\n  SUM(\n    CASE\n      WHEN quarter = 'Q1' THEN revenue\n      ELSE 0\n    END\n  ) AS q1,\n  SUM(\n    CASE\n      WHEN quarter = 'Q2' THEN revenue\n      ELSE 0\n    END\n  ) AS q2\nFROM\n  orders\nGROUP BY\n  product\nORDER BY\n  product",
    reason: "Conditional aggregation creates two measures at the same grain.",
  },
  {
    id: "sql-13",
    skill: "SQL",
    level: 2,
    title: "Regional champions",
    prompt:
      "Return region, customer_id and lifetime revenue for the top two buying customers per region. Break ties in favor of smaller IDs. Sort by region, then rank.",
    solution:
      "WITH\n  spend AS (\n    SELECT\n      c.region,\n      o.customer_id,\n      SUM(o.revenue) AS total\n    FROM\n      orders o\n      JOIN customers c ON c.id = o.customer_id\n    GROUP BY\n      c.region,\n      o.customer_id\n  ),\n  ranked AS (\n    SELECT\n      *,\n      ROW_NUMBER() OVER (\n        PARTITION BY\n          region\n        ORDER BY\n          total DESC,\n          customer_id\n      ) AS pos\n    FROM\n      spend\n  )\nSELECT\n  region,\n  customer_id,\n  total\nFROM\n  ranked\nWHERE\n  pos <= 2\nORDER BY\n  region,\n  pos",
    reason:
      "Aggregate before ranking, or the window ranks orders instead of people.",
  },
  {
    id: "sql-14",
    skill: "SQL",
    level: 2,
    title: "Month over month",
    prompt:
      "Return YYYY-MM and the change in total revenue from the previous observed month. Use NULL for the first month and sort chronologically.",
    solution:
      "WITH\n  monthly AS (\n    SELECT\n      substr(day, 1, 7) AS month,\n      SUM(revenue) AS sales\n    FROM\n      orders\n    GROUP BY\n      month\n  )\nSELECT\n  month,\n  sales - LAG(sales) OVER (\n    ORDER BY\n      month\n  ) AS change\nFROM\n  monthly\nORDER BY\n  month",
    reason:
      "LAG reads the previous row. If months are missing, join a complete calendar before calculating changes.",
  },
  {
    id: "sql-15",
    skill: "SQL",
    level: 2,
    title: "Time to second purchase",
    prompt:
      "For customers with two or more orders, return customer_id and whole days between their first and second order. Use day then id for sequencing and sort output by customer_id.",
    solution:
      "WITH\n  seq AS (\n    SELECT\n      customer_id,\n      day,\n      ROW_NUMBER() OVER (\n        PARTITION BY\n          customer_id\n        ORDER BY\n          day,\n          id\n      ) AS n,\n      LAG(day) OVER (\n        PARTITION BY\n          customer_id\n        ORDER BY\n          day,\n          id\n      ) AS prior\n    FROM\n      orders\n  )\nSELECT\n  customer_id,\n  CAST(julianday(day) - julianday(prior) AS INT)\nFROM\n  seq\nWHERE\n  n = 2\nORDER BY\n  customer_id",
    reason:
      "Same-day repeat orders produce zero days. Filtering after the window keeps the first purchase available to LAG.",
  },
  {
    id: "sql-16",
    skill: "SQL",
    level: 2,
    title: "Seven-day average",
    prompt:
      "For the first 10 dates, return day and trailing mean daily revenue over up to seven dates including that day. Round to two decimals, earliest first. Every date has sales.",
    solution:
      "WITH\n  daily AS (\n    SELECT\n      day,\n      SUM(revenue) AS sales\n    FROM\n      orders\n    GROUP BY\n      day\n  )\nSELECT\n  day,\n  ROUND(\n    AVG(sales) OVER (\n      ORDER BY\n        day ROWS BETWEEN 6 PRECEDING\n        AND CURRENT ROW\n    ),\n    2\n  )\nFROM\n  daily\nORDER BY\n  day\nLIMIT\n  10",
    reason:
      "Summing first ensures one row per day. The initial windows include fewer than seven rows.",
  },
  {
    id: "sql-17",
    skill: "SQL",
    level: 2,
    title: "Cohort return",
    prompt:
      "Group customers by first observed purchase month. Return YYYY-MM, cohort size and number buying in the next calendar month. Exclude June cohorts and order by cohort.",
    solution:
      "WITH\n  active AS (\n    SELECT DISTINCT\n      customer_id,\n      date(day, 'start of month') AS m\n    FROM\n      orders\n  ),\n  firsts AS (\n    SELECT\n      customer_id,\n      MIN(m) AS first_month\n    FROM\n      active\n    GROUP BY\n      customer_id\n  )\nSELECT\n  substr(f.first_month, 1, 7),\n  COUNT(*),\n  COUNT(a.customer_id)\nFROM\n  firsts f\n  LEFT JOIN active a ON f.customer_id = a.customer_id\n  AND a.m = date(f.first_month, '+1 month')\nWHERE\n  f.first_month < '2025-06-01'\nGROUP BY\n  f.first_month\nORDER BY\n  f.first_month",
    reason:
      "Deduplicate customer months before joining. Use a left join so nonreturners stay in the denominator.",
  },
  {
    id: "sql-18",
    skill: "SQL",
    level: 2,
    title: "Product share",
    prompt:
      "For every channel and product sold there, return channel, product and the product’s percentage of channel revenue rounded to two decimals. Sort by channel then product.",
    solution:
      "WITH\n  totals AS (\n    SELECT\n      channel,\n      product,\n      SUM(revenue) AS sales\n    FROM\n      orders\n    GROUP BY\n      channel,\n      product\n  )\nSELECT\n  channel,\n  product,\n  ROUND(\n    100.0 * sales / NULLIF(\n      SUM(sales) OVER (\n        PARTITION BY\n          channel\n      ),\n      0\n    ),\n    2\n  ) AS share\nFROM\n  totals\nORDER BY\n  channel,\n  product",
    reason:
      "The window divides each product total by a channel-level denominator. Rounding may move the sum slightly away from 100%.",
  },
  {
    id: "spreadsheets-1",
    skill: "Spreadsheets",
    level: 0,
    title: "First margin",
    prompt:
      "In orders.csv, calculate profit on the first data row. Report dollars.",
    answer: "37",
    solution: "=F2-G2",
    reason:
      "Subtract cost of 71 from revenue of 108. Confirm that headers start on row 1.",
  },
  {
    id: "spreadsheets-2",
    skill: "Spreadsheets",
    level: 0,
    title: "Count a product",
    prompt:
      "How many Lamp orders appear in orders.csv? Use a conditional count.",
    answer: "85",
    solution: '=COUNTIF(H2:H241,"Lamp")',
    reason:
      "Every row is one order. Counting unique customers would answer a different question.",
  },
  {
    id: "spreadsheets-3",
    skill: "Spreadsheets",
    level: 0,
    title: "Middle transaction",
    prompt: "Find the median revenue across all orders.",
    answer: "123",
    solution: "=MEDIAN(F2:F241)",
    reason:
      "With 240 records, the middle is the mean of positions 120 and 121 after sorting.",
  },
  {
    id: "spreadsheets-4",
    skill: "Spreadsheets",
    level: 1,
    title: "Two filters",
    prompt: "Find Q2 revenue for Web. Use one formula without a helper column.",
    answer: "6022",
    solution: '=SUMIFS(F2:F241,C2:C241,"Q2",D2:D241,"Web")',
    reason:
      "SUMIFS starts with the amounts and applies both criteria to the same rows.",
  },
  {
    id: "spreadsheets-5",
    skill: "Spreadsheets",
    level: 1,
    title: "Lookup a region",
    prompt:
      "Import customers.csv into a sheet named Customers. Which region is assigned to the customer on the first order? Enter its name.",
    answer: "West",
    solution: '=XLOOKUP(E2,Customers!A2:A61,Customers!B2:B61,"Check ID")',
    reason:
      "Order 1 uses customer ID 25. The customer key belongs in the lookup range. Check for duplicate customer IDs before filling down.",
  },
  {
    id: "spreadsheets-6",
    skill: "Spreadsheets",
    level: 1,
    title: "Count losses",
    prompt:
      "Without sorting the sheet, count the orders where cost exceeds revenue.",
    answer: "6",
    solution: "=SUMPRODUCT(--(G2:G241>F2:F241))",
    reason:
      "The comparison is row-wise. Convert TRUE to 1 and FALSE to 0, then sum the indicators.",
  },
  {
    id: "spreadsheets-7",
    skill: "Spreadsheets",
    level: 2,
    title: "Portfolio margin",
    prompt:
      "Compute overall margin from the raw amounts. Enter a percentage rounded to two decimals.",
    answer: "23.94",
    solution: "=ROUND(100*(SUM(F2:F241)-SUM(G2:G241))/SUM(F2:F241),2)",
    reason:
      "Divide total profit of 6,990 by 29,197. An average of row margins would overweight small orders.",
  },
  {
    id: "spreadsheets-8",
    skill: "Spreadsheets",
    level: 2,
    title: "Distinct Web buyers",
    prompt:
      "In a spreadsheet with dynamic arrays, count distinct customer IDs for Web orders.",
    answer: "49",
    solution: '=ROWS(UNIQUE(FILTER(E2:E241,D2:D241="Web")))',
    reason:
      "Filter before deduplicating. Check that the ID column has no blanks.",
  },
  {
    id: "spreadsheets-9",
    skill: "Spreadsheets",
    level: 2,
    title: "Reconcile a pivot",
    prompt:
      "Create a pivot by product and quarter using sum of revenue. Which product contributes the largest positive Q2 minus Q1 change? Enter the dollar increase.",
    answer: "1510",
    solution:
      '=SUMIFS(F2:F241,H2:H241,"Chair",C2:C241,"Q2")-SUMIFS(F2:F241,H2:H241,"Chair",C2:C241,"Q1")',
    reason:
      "Chair rises from 4,040 to 5,550. Desk falls by 425 and Lamp rises by 402. Together the changes tie to 1,487.",
  },
  {
    id: "python-1",
    skill: "Python",
    level: 0,
    title: "Audit completeness",
    prompt:
      "In the practice notebook use pandas to count missing values across every cell of df. Enter the total.",
    answer: "0",
    solution: "df.isna().sum().sum()",
    reason:
      "The first sum counts missing values per column. The second combines columns. Empty strings may require separate checks.",
  },
  {
    id: "python-2",
    skill: "Python",
    level: 0,
    title: "Maximum sale",
    prompt:
      "Find the largest individual order amount using the revenue Series.",
    answer: "210",
    solution: 'df["revenue"].max()',
    reason:
      "Inspect the order after identifying the maximum. A large order is not automatically a duplicate.",
  },
  {
    id: "python-3",
    skill: "Python",
    level: 0,
    title: "Unique shoppers",
    prompt: "How many distinct customer IDs occur in df?",
    answer: "59",
    solution: "df.customer_id.nunique()",
    reason: "The customer table contains 60 IDs, including one with no order.",
  },
  {
    id: "python-4",
    skill: "Python",
    level: 1,
    title: "Product median",
    prompt: "What is the median revenue for Lamp orders?",
    answer: "108",
    solution: 'df.loc[df["product"].eq("Lamp"),"revenue"].median()',
    reason:
      "Filter the correct product before selecting the column. A mean would give about 117.11.",
  },
  {
    id: "python-5",
    skill: "Python",
    level: 1,
    title: "Regional join",
    prompt:
      "Merge df with customers and find total South revenue. Enter dollars.",
    answer: "7944",
    solution:
      'j = df.merge(customers,left_on="customer_id",right_on="id",validate="many_to_one")\nassert len(j)==len(df)\nj.loc[j.region.eq("South"),"revenue"].sum()',
    reason:
      "Validate the dimension key and check row counts before slicing the result.",
  },
  {
    id: "python-6",
    skill: "Python",
    level: 1,
    title: "Customer leaderboard",
    prompt:
      "Aggregate revenue by customer_id. Enter the ID of the highest spending customer.",
    answer: "19",
    solution: 'df.groupby("customer_id").revenue.sum().idxmax()',
    reason:
      "idxmax returns the group label, while max returns the spending amount of 1,091.",
  },
  {
    id: "python-7",
    skill: "Python",
    level: 2,
    title: "Daily peak",
    prompt:
      "Combine orders on the same date and identify the busiest day by total revenue. Enter YYYY-MM-DD.",
    answer: "2025-05-15",
    solution: 'df.groupby("day").revenue.sum().idxmax()',
    reason:
      "May 15 has 347 in total sales. A single largest order is a different statistic.",
  },
  {
    id: "python-8",
    skill: "Python",
    level: 2,
    title: "Rolling baseline",
    prompt:
      "Compute a trailing seven-day average of daily revenue. What is the first complete seven-day value? Every date has sales.",
    answer: "167",
    solution:
      'daily = df.groupby("day").revenue.sum().sort_index()\ndaily.rolling(7,min_periods=7).mean().iloc[6]',
    reason:
      "Sort the ISO dates and aggregate to daily grain first. The first complete window ends January 7.",
  },
  {
    id: "python-9",
    skill: "Python",
    level: 2,
    title: "Spend concentration",
    prompt:
      "Find the share of revenue from the top three customers combined. Report a percentage rounded to two decimals.",
    answer: "9.98",
    solution:
      'spend = df.groupby("customer_id").revenue.sum()\nround(100*spend.nlargest(3).sum()/spend.sum(),2)',
    reason:
      "The top three contribute 1,091 + 966 + 856. Divide by all customer revenue.",
  },
  {
    id: "statistics-1",
    skill: "Statistics",
    level: 0,
    title: "Skewed delivery times",
    prompt:
      "A courier takes 3, 4, 4, 5 and 29 days. What is the median in days?",
    answer: "4",
    solution: "Sorted values = [3, 4, 4, 5, 29]",
    reason:
      "Position three splits the five observations. The 29-day delay pulls the mean up to 9.",
  },
  {
    id: "statistics-2",
    skill: "Statistics",
    level: 0,
    title: "Simple probability",
    prompt:
      "Of 80 tickets, 18 concern billing and 6 of those are escalated. What percentage of billing tickets are escalated? Round to two decimals.",
    answer: "33.33",
    solution: "100 × 6 / 18",
    reason: "The condition restricts the denominator to billing tickets.",
  },
  {
    id: "statistics-3",
    skill: "Statistics",
    level: 0,
    title: "Pooled conversion",
    prompt:
      "Store A converts 20 of 100 visitors. Store B converts 30 of 900. Find combined conversion as a percentage.",
    answer: "5",
    solution: "100 × (20 + 30) / (100 + 900)",
    reason:
      "Pool successes and opportunities before dividing to account for the different store sizes.",
  },
  {
    id: "statistics-4",
    skill: "Statistics",
    level: 1,
    title: "Mean uncertainty",
    prompt:
      "For an independent random sample of size 144 with sample standard deviation 36, compute the standard error of the sample mean.",
    answer: "3",
    solution: "36 / √144",
    reason:
      "The standard error describes variation in the estimated mean across samples.",
  },
  {
    id: "statistics-5",
    skill: "Statistics",
    level: 1,
    title: "Effect size",
    prompt:
      "A randomized checkout test moves completion from 40% to 46%. Enter relative improvement as a percentage.",
    answer: "15",
    solution: "100 × (0.46 − 0.40) / 0.40",
    reason:
      "The absolute change is six percentage points. Relative lift uses the original rate.",
  },
  {
    id: "statistics-6",
    skill: "Statistics",
    level: 1,
    title: "Outlier fence",
    prompt:
      "With Q1 = 24 and Q3 = 40, compute the upper fence using 1.5 times the interquartile range.",
    answer: "64",
    solution: "40 + 1.5 × (40 − 24)",
    reason: "Investigate values above the fence before removing anything.",
  },
  {
    id: "statistics-7",
    skill: "Statistics",
    level: 2,
    title: "Conversion interval",
    prompt:
      "A random sample has 200 conversions in 1,000 independent trials. Use the normal approximation with 1.96 to find the upper 95% endpoint as a percentage to two decimals.",
    answer: "22.48",
    solution: "100 × (0.2 + 1.96 × √(0.2 × 0.8 / 1000))",
    reason:
      "The estimated standard error is about 0.01265. Both expected outcome counts are large here.",
  },
  {
    id: "statistics-8",
    skill: "Statistics",
    level: 2,
    title: "Multiple testing",
    prompt:
      "A team runs 20 independent tests at 5% significance, all nulls true. What is the probability in percent of at least one false positive? Round to two decimals.",
    answer: "64.15",
    solution: "100 × (1 − 0.95²⁰)",
    reason:
      "Use the complement of no false positives. Plan a primary outcome or adjust the family of tests.",
  },
  {
    id: "statistics-9",
    skill: "Statistics",
    level: 2,
    title: "Power planning",
    prompt:
      "A pilot has standard error 4 with 100 independent observations. Holding population spread fixed, how many total observations would give standard error 1?",
    answer: "1600",
    solution: "100 × (4 / 1)²",
    reason:
      "Standard error scales with one over the square root of sample size. A fourfold reduction needs sixteen times as many observations.",
  },
  {
    id: "power-1",
    skill: "Power BI",
    level: 0,
    title: "Card check",
    prompt:
      "Load orders.csv into Power BI. Create a measure for total revenue and place it on a card with no filters. Enter the amount.",
    answer: "29197",
    solution: "Sales = SUM(orders[revenue])",
    reason:
      "Use a numeric type and turn off automatic display units to see the exact total.",
  },
  {
    id: "power-2",
    skill: "Power BI",
    level: 0,
    title: "Filtered measure",
    prompt:
      "Set a channel slicer to Retail. What value should a total cost card display?",
    answer: "6675",
    solution: "Cost = SUM(orders[cost])",
    reason:
      "The slicer supplies filter context. Clearing the filter should show 22,207.",
  },
  {
    id: "power-3",
    skill: "Power BI",
    level: 0,
    title: "Dimension check",
    prompt:
      "Relate customers to orders and show a distinct buyer count from the fact table with no filters. Enter the count.",
    answer: "59",
    solution: "Buyers = DISTINCTCOUNT(orders[customer_id])",
    reason: "Counting IDs from customers includes people who made no purchase.",
  },
  {
    id: "power-4",
    skill: "Power BI",
    level: 1,
    title: "Override a filter",
    prompt:
      "A report is filtered to Retail and Q2. Write a measure that ignores only channel. How much revenue should it show?",
    answer: "15342",
    solution:
      "All Channels = CALCULATE([Sales], REMOVEFILTERS(orders[channel]))",
    reason:
      "The quarter filter still applies. Removing filters from the entire table would lose that context.",
  },
  {
    id: "power-5",
    skill: "Power BI",
    level: 1,
    title: "Contribution to sales",
    prompt:
      "On a channel matrix with both quarters included, find Web revenue as a share of total revenue. Enter a percentage to two decimals.",
    answer: "35.98",
    solution:
      "Share = DIVIDE([Sales], CALCULATE([Sales], REMOVEFILTERS(orders[channel])))",
    reason:
      "Web contributes 10,506 of 29,197. Format the measure as a percentage.",
  },
  {
    id: "power-6",
    skill: "Power BI",
    level: 1,
    title: "Model validation",
    prompt:
      "Create a one-to-many relationship from customers.id to orders.customer_id. Filter to West through the dimension. What revenue appears?",
    answer: "7089",
    solution: "Sales = SUM(orders[revenue])",
    reason:
      "A working relationship filters the fact table. If the card stays at 29,197, inspect the relationship and slicer interaction.",
  },
  {
    id: "power-7",
    skill: "Power BI",
    level: 2,
    title: "Calculated profit",
    prompt:
      "Write a SUMX measure that sums order-level revenue minus cost. With Partner selected, enter total profit.",
    answer: "2553",
    solution: "Profit = SUMX(orders, orders[revenue] - orders[cost])",
    reason:
      "The iterator evaluates each visible order. Reconcile against 9,349 minus 6,796.",
  },
  {
    id: "power-8",
    skill: "Power BI",
    level: 2,
    title: "Quarter change",
    prompt:
      "Compare Chair Q2 to Chair Q1 sales while retaining the product filter. Enter the percentage change to two decimals.",
    answer: "37.38",
    solution:
      'Chair Growth = VAR A = CALCULATE([Sales], orders[quarter]="Q1") VAR B = CALCULATE([Sales], orders[quarter]="Q2") RETURN DIVIDE(B-A,A)',
    reason:
      "Use a Chair slicer. The quarter filters replace the fact-table quarter, preserving product. The change is 1,510 over 4,040.",
  },
  {
    id: "power-9",
    skill: "Power BI",
    level: 2,
    title: "Nonadditive totals",
    prompt:
      "A matrix displays distinct buyers per channel. How much does summing the channel rows overstate the correct grand total, in buyers?",
    answer: "86",
    solution:
      "Overlap Excess = SUMX(VALUES(orders[channel]), [Buyers]) - [Buyers]",
    reason:
      "The row totals are 48, 48 and 49. A grand total recalculates 59 distinct buyers. The difference counts excess memberships, not distinct multi-channel people.",
  },
  {
    id: "data-1",
    skill: "Data quality",
    level: 0,
    title: "Duplicate keys",
    prompt:
      "A file contains invoice IDs 8, 8, 9, 10, 10, 10. Each invoice should have one row. How many extra rows need investigation beyond one per ID?",
    answer: "3",
    solution: "6 rows − 3 unique IDs",
    reason:
      "Investigate the extra copy of 8 and two extra copies of 10 before deciding which records to retain.",
  },
  {
    id: "data-2",
    skill: "Data quality",
    level: 0,
    title: "Coverage",
    prompt:
      "A daily extract holds 750 orders and 45 lack costs. What percentage have recorded costs?",
    answer: "94",
    solution: "100 × (750 − 45) / 750",
    reason:
      "A zero cost still counts as recorded. Investigate blanks separately.",
  },
  {
    id: "data-3",
    skill: "Data quality",
    level: 0,
    title: "Normalize categories",
    prompt:
      "Trim ordinary spaces and uppercase these values: “shop”, “Shop ”, “ SHOP”, “web”, “Web”. How many categories remain?",
    answer: "2",
    solution: "UPPER(TRIM(channel))",
    reason:
      "The labels normalize to SHOP and WEB. Review any business aliases separately.",
  },
  {
    id: "data-4",
    skill: "Data quality",
    level: 1,
    title: "Referential integrity",
    prompt:
      "Order customer keys are 2, 3, 4, 4, 5. The dimension has keys 2, 3, 5. How many order rows would an inner join lose?",
    answer: "2",
    solution:
      "SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON c.id=o.customer_id WHERE c.id IS NULL",
    reason:
      "Two orders share the missing customer key. Counting missing distinct keys understates the damage.",
  },
  {
    id: "data-5",
    skill: "Data quality",
    level: 1,
    title: "One-to-many inflation",
    prompt:
      "A $100 order has three tags and a $20 order has two. After joining to tags, how much does summing repeated order totals overstate revenue?",
    answer: "220",
    solution: "(3 × 100 + 2 × 20) − (100 + 20)",
    reason:
      "Count each order once or allocate across tags under an agreed rule.",
  },
  {
    id: "data-6",
    skill: "Data quality",
    level: 1,
    title: "Freshness check",
    prompt:
      "An hourly report loads at 16:10 UTC. The latest source event was 14:42 UTC that day. What is the lag in minutes?",
    answer: "88",
    solution: "60 + 28",
    reason:
      "Measure freshness against event time and confirm whether the source normally produces events every hour.",
  },
  {
    id: "data-7",
    skill: "Data quality",
    level: 2,
    title: "Incremental loads",
    prompt:
      "A table has 500 unique keys. An incoming batch contains 90 rows for 80 distinct keys, of which 25 already exist. After keeping the latest update per key and upserting, how many rows remain?",
    answer: "555",
    solution: "500 + 80 − 25",
    reason:
      "Updates replace existing records. Deduplicate the batch by key and update timestamp before merging.",
  },
  {
    id: "data-8",
    skill: "Data quality",
    level: 2,
    title: "Bounds on missing costs",
    prompt:
      "Revenue is $5,000. Known costs total $3,300. Four missing costs each range from $20 to $90. What is the minimum possible profit in dollars?",
    answer: "1340",
    solution: "5000 − 3300 − 4 × 90",
    reason:
      "The least favorable profit occurs at the highest plausible cost. Also report a maximum of 1,620.",
  },
  {
    id: "data-9",
    skill: "Data quality",
    level: 2,
    title: "Reconcile currencies",
    prompt:
      "A report treats 100 EUR, 200 USD and 50 EUR as a single currency. With a fixed 1.10 USD per EUR rate, by how many USD is the raw numeric sum understated?",
    answer: "15",
    solution: "(100 + 50) × 1.10 + 200 − 350",
    reason:
      "Join on currency and effective date, then aggregate. Preserve original amounts for an audit.",
  },
  {
    id: "business-1",
    skill: "Business cases",
    level: 0,
    title: "Order value",
    prompt:
      "A shop sold 320 orders for $17,600. Find average order value in dollars.",
    answer: "55",
    solution: "17,600 / 320",
    reason: "Use order count, even when some buyers returned more than once.",
  },
  {
    id: "business-2",
    skill: "Business cases",
    level: 0,
    title: "Acquisition cost",
    prompt:
      "A campaign spent $3,600 and acquired 90 first-time customers plus 30 repeat buyers. Enter cost per new customer in dollars.",
    answer: "40",
    solution: "3600 / 90",
    reason: "Only new customers belong in this acquisition denominator.",
  },
  {
    id: "business-3",
    skill: "Business cases",
    level: 0,
    title: "Funnel conversion",
    prompt:
      "Out of 2,400 visitors, 600 add to cart and 180 complete checkout. Enter cart-to-purchase conversion as a percentage.",
    answer: "30",
    solution: "100 × 180 / 600",
    reason: "This step starts at the cart. Overall visitor conversion is 7.5%.",
  },
  {
    id: "business-4",
    skill: "Business cases",
    level: 1,
    title: "Revenue bridge",
    prompt:
      "Orders rise from 500 to 560 while average price falls from $32 to $30. Holding initial price constant, how much revenue does the volume effect add?",
    answer: "1920",
    solution: "(560 − 500) × 32",
    reason:
      "Using final volume for price impact gives −1,120 and a net gain of 800.",
  },
  {
    id: "business-5",
    skill: "Business cases",
    level: 1,
    title: "Break-even sales",
    prompt:
      "A promotion has $1,200 fixed cost. Each additional order earns $35 revenue and costs $23 to fulfill. How many additional orders cover the fixed cost?",
    answer: "100",
    solution: "1200 / (35 − 23)",
    reason:
      "Each additional order contributes $12. This assumes the promotion does not discount existing demand.",
  },
  {
    id: "business-6",
    skill: "Business cases",
    level: 1,
    title: "Cohort retention",
    prompt:
      "A March cohort has 450 customers. In April, 225 return and place 340 orders. In May, 90 original members purchase. Enter month-two retention in percent.",
    answer: "20",
    solution: "100 × 90 / 450",
    reason:
      "Month zero is March. Count unique May buyers from the original cohort regardless of April activity.",
  },
  {
    id: "business-7",
    skill: "Business cases",
    level: 2,
    title: "Refund-adjusted unit economics",
    prompt:
      "A store ships 1,000 items at $50 each. It refunds 8% in full and incurs $28 fulfillment cost per shipped item, including returns. What is total contribution before fixed expense?",
    answer: "18000",
    solution: "1000 × 50 × 0.92 − 1000 × 28",
    reason:
      "Costs remain on refunded units. Check for any separate reverse logistics expense before recommending a change.",
  },
  {
    id: "business-8",
    skill: "Business cases",
    level: 2,
    title: "Incrementality",
    prompt:
      "In a randomized promotion, 600 of 5,000 treated users buy compared with 180 of 2,000 controls. Estimate incremental orders among the treated.",
    answer: "150",
    solution: "600 − 5000 × (180 / 2000)",
    reason:
      "Apply the control rate to the treated population. Quantify uncertainty before budgeting against the estimate.",
  },
  {
    id: "business-9",
    skill: "Business cases",
    level: 2,
    title: "Mix shift",
    prompt:
      "Two regions convert at 10% and 30% in both periods. Traffic changes from a 50/50 split to 80/20 respectively. By how many percentage points does pooled conversion fall? Enter a positive number.",
    answer: "6",
    solution: "(50% × 10% + 50% × 30%) − (80% × 10% + 20% × 30%)",
    reason:
      "Pooled conversion falls from 20% to 14%, even though both regional rates are stable. Show segment weights alongside rates.",
  },
];
