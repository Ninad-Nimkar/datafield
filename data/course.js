const modules = [
  "Analytics foundations",
  "Spreadsheets",
  "SQL for analysis",
  "Python and pandas",
  "Statistics and exploration",
  "Visualization and BI",
  "Advanced business analysis",
];
const lessons = [
  {
    title: "What is data analytics?",
    intro:
      "Data analytics means using evidence to make a decision. Start with a question, check the data, then compare the results. Let’s try it with a small online store.",
    example:
      "Which channel brings in the most revenue?~Visitors tell us how many people showed up. Orders count purchases. Revenue adds up the money from those purchases. Choose the column that matches the question before you compare rows.",
    question: "Which channel earned the most revenue?",
    answer: "Social;Search;Email",
    hint: "1",
    explanation:
      "Read down the revenue column. Search earned $4,800, even though Social attracted more visitors. We still need costs to compare profit.",
  },
  {
    title: "Questions and metrics",
    intro:
      "Turn a vague goal like “improve the store” into a decision. Name the audience, measure, comparison and time window. For example, should we keep the new checkout if completed orders per visit rise next month?",
    example:
      "Define the denominator~Order rate = orders ÷ visits. For 20 orders from 400 visits, divide 20 by 400 and multiply by 100 to get 5%. Use the same time window for both counts.",
    question:
      "Email generated 60 orders from 800 visits. What was its order rate in %?",
    answer: "7.5",
    hint: "Divide orders by visits, then multiply by 100.",
    explanation:
      "60 ÷ 800 × 100 = 7.5%. This measures orders per visit. Unique buyers per person would be a different metric.",
  },
  {
    title: "Rows, keys and data types",
    intro:
      "The grain of a table tells you what one row represents. A customer can place several orders. An order can contain several products. Counting product rows as orders overstates demand.",
    example:
      "Inspect before adding~An order appears twice, once for a pen and once for a notebook. Both rows show the same $15 order total. Keep the ID as text if leading zeros matter. Store amounts as numbers and dates as dates.",
    question:
      "Which calculation gives the order count for a table with one row per product sold and a shared order ID?",
    answer: "Count rows;Count distinct order IDs;Add order IDs",
    hint: "1",
    explanation:
      "Count each order ID once. To get revenue, sum line amounts or keep one total per order. Equal totals can belong to different orders.",
  },
  {
    title: "Data quality and privacy",
    intro:
      "Check completeness, uniqueness, valid ranges and freshness. Record the original row count. Work on a copy, log each change and reconcile totals afterward. A blank may mean unknown, pending or inapplicable.",
    example:
      "Investigate missing costs~12 of 100 orders have no recorded cost. All 12 came from a new warehouse. Substituting zero makes that location look unusually profitable. Check the source feed and report coverage.",
    question:
      "What should a shared summary for regional managers contain if they only need revenue by region?",
    answer:
      "Customer emails and order values;Regional totals with small groups protected;Full addresses and hashed names",
    hint: "1",
    explanation:
      "Share the minimum needed. Grouping reduces exposure, but very small groups can still identify people. Limit access and flag missing data.",
  },
  {
    title: "Formulas and references",
    intro:
      "Download the store CSV below and open it in Excel or Sheets. Column A is the order ID, F is revenue and G is cost. Type Profit in I1. In I2 subtract cost from revenue, then fill down.",
    example:
      "Relative and fixed references~A formula like =F2-G2 becomes =F3-G3 one row down. Put a fixed fee in K1. Subtract it with =I2-$K$1. Dollar signs lock the column and row when you copy the formula.",
    question:
      "Which formula calculates total profit across all 240 orders after filling I2 through I241?",
    answer: "=SUM(I2:I240);=AVERAGE(I2:I241);=SUM(I2:I241)",
    hint: "2",
    explanation:
      "The first row contains headers. There are 240 values from row 2 through row 241 inclusive. Verify the result against total revenue minus total cost.",
  },
  {
    title: "Cleaning messy columns",
    intro:
      "Keep the original category column. Add a helper column and normalize spaces and case there. Filter the cleaned list for unexpected labels. Check numeric fields using ISNUMBER before you calculate.",
    example:
      "Try a helper formula~Enter “  web ” without quotes in L2. In M2 use =UPPER(TRIM(L2)). Compare the result to WEB. TRIM handles ordinary spaces. Some imported characters need a separate replacement.",
    question:
      "After trimming ordinary spaces and converting to uppercase, how many unique labels remain in “ web ”, “Web”, “Store”, “STORE ”?",
    answer: "2",
    hint: "Write the cleaned versions side by side.",
    explanation:
      "WEB and STORE remain. Inspect counts before merging categories that have different business meanings.",
  },
  {
    title: "Conditional sums and lookups",
    intro:
      "SUMIF checks a range for one condition and adds matching values from another range. SUMIFS supports multiple conditions. Both need aligned rows. A lookup brings a matching value from a reference table.",
    example:
      'Match the key~Put Web in K2 and its target in L2. Use =XLOOKUP(D2,$K$2:$K$4,$L$2:$L$4,"Review") after adding the other channel targets. Check the reference list for duplicate keys first.',
    question:
      "D holds channel, F holds revenue. Which formula sums Web revenue?",
    answer:
      '=SUMIF(D2:D241,"Web",F2:F241);=COUNTIF(D2:D241,"Web");=SUMIF(F2:F241,"Web",D2:D241)',
    hint: "0",
    explanation:
      "The first range supplies labels, the second supplies amounts. COUNTIF returns the number of matching rows.",
  },
  {
    title: "Pivot tables and rates",
    intro:
      "Select the whole dataset including headers. Insert a pivot table. Put channel in Rows, quarter in Columns and revenue in Values. Choose Sum. Add cost as a second sum and compare the grand totals to the original columns.",
    example:
      "Calculate a weighted margin~Margin = total profit ÷ total revenue. One shop earns $20 on $100, another earns $90 on $900. The simple average of 20% and 10% gives equal weight to shops of very different sizes.",
    question: "What is the combined margin in %?",
    answer: "11",
    hint: "Divide $110 by combined revenue.",
    explanation:
      "110 ÷ 1,000 = 11%. Calculate from the two sums beside your pivot. Refresh after changing the source.",
  },
  {
    title: "Select, filter and sort",
    intro:
      "SQL asks a database for rows. SELECT names the fields, FROM names the table and WHERE keeps matching records. Use single quotes for text. ORDER BY sorts, DESC puts larger values first and LIMIT caps the result.",
    example:
      "Read the first five orders~SELECT\n  id,\n  revenue\nFROM\n  orders\nWHERE\n  channel = 'Web'\nORDER BY\n  id\nLIMIT\n  5",
    question:
      "Return id and revenue for the 3 highest revenue Web orders. Break ties by smaller id first.",
    answer: "SQL",
    hint: "SELECT\n  id,\n  revenue\nFROM\n  orders\nWHERE\n  channel = 'Web'\nORDER BY\n  revenue DESC,\n  id\nLIMIT\n  3",
    explanation: "Use a second sort key to make ties predictable.",
  },
  {
    title: "Groups and aggregates",
    intro:
      "GROUP BY collapses rows with the same label. COUNT(*) counts rows. COUNT(cost) skips missing costs. WHERE filters before aggregation and HAVING filters entire groups afterward.",
    example:
      "Count by channel~SELECT\n  channel,\n  COUNT(*)\nFROM\n  orders\nGROUP BY\n  channel\nORDER BY\n  channel",
    question:
      "Return channel and total revenue for each channel, highest total first.",
    answer: "SQL",
    hint: "SELECT\n  channel,\n  SUM(revenue) AS total\nFROM\n  orders\nGROUP BY\n  channel\nORDER BY\n  total DESC",
    explanation:
      "Each order contributes once. Compare the three sums with the pivot table.",
  },
  {
    title: "Joining tables",
    intro:
      "Customers has one row per customer. Orders contains customer_id, which points to customers.id. An INNER JOIN keeps matches. A LEFT JOIN preserves every left row and fills missing right fields with NULL.",
    example:
      "Check your join~SELECT\n  o.id,\n  c.region\nFROM\n  orders o\n  LEFT JOIN customers c ON o.customer_id = c.id\nLIMIT\n  5",
    question:
      "Return region and order count for matched orders only. Sort by region A to Z.",
    answer: "SQL",
    hint: "SELECT\n  c.region,\n  COUNT(*)\nFROM\n  orders o\n  JOIN customers c ON o.customer_id = c.id\nGROUP BY\n  c.region\nORDER BY\n  c.region",
    explanation:
      "The counts should sum to 240. A duplicate customer key would multiply joined orders.",
  },
  {
    title: "CTEs and window functions",
    intro:
      "WITH names an intermediate result called a common table expression. A window calculation keeps individual rows. PARTITION BY restarts it for each group. ORDER BY inside OVER defines sequence.",
    example:
      "Build a running sum~WITH\n  daily AS (\n    SELECT\n      day,\n      SUM(revenue) AS r\n    FROM\n      orders\n    GROUP BY\n      day\n  )\nSELECT\n  day,\n  SUM(r) OVER (\n    ORDER BY\n      day\n  )\nFROM\n  daily\nORDER BY\n  day",
    question:
      "Return id and cumulative revenue for the first 5 orders in id order across all channels. Use the original orders table.",
    answer: "SQL",
    hint: "SELECT\n  id,\n  SUM(revenue) OVER (\n    ORDER BY\n      id\n  )\nFROM\n  orders\nORDER BY\n  id\nLIMIT\n  5",
    explanation:
      "Unique IDs define the sequence. For a running total per channel, add PARTITION BY channel before the window order.",
  },
  {
    title: "Load and inspect data",
    intro:
      "Python stores values in variables. A list holds several values. A pandas DataFrame is a table with labeled columns. Download the practice notebook and run it in Jupyter with pandas installed. It includes the store data.",
    example:
      'Read a table from disk~import pandas as pd\ndf = pd.read_csv("orders.csv")\nprint(df.shape)\nprint(df.head(3))\ndf.info()',
    question: "What does a shape of (240, 8) mean?",
    answer: "8 rows and 240 fields;240 rows and 8 fields;240 nonempty cells",
    hint: "1",
    explanation:
      "Shape lists rows first, columns second. Check the inferred types and missing counts with info() before doing arithmetic.",
  },
  {
    title: "Filter and transform",
    intro:
      "A comparison on a column creates a True or False value per row. Use .loc to keep matching rows and .copy() to work independently. Arithmetic between aligned columns runs row by row.",
    example:
      'Calculate Web profit~web = df.loc[df["channel"] == "Web"].copy()\nweb["profit"] = web["revenue"] - web["cost"]\nprint(web["profit"].sum())',
    question:
      "For revenue [80, 120, 50] and cost [45, 90, 60], what does the profit sum return?",
    answer: "55",
    hint: "Include the loss on the third row.",
    explanation:
      "35 + 30 − 10 = 55. Filtering away losses would bias the result upward.",
  },
  {
    title: "Missing values and duplicates",
    intro:
      "Use isna() to detect missing data. Check duplicates on the business key. Two customers can spend the same amount. Repeated revenue alone gives no reason to delete a row.",
    example:
      'Audit order IDs~print(df.isna().sum())\nprint(df[df.duplicated("id", keep=False)])\nassert df["id"].is_unique',
    question:
      "For IDs [1, 2, 2, 3, 3, 3], how many rows are flagged with keep=False?",
    answer: "5",
    hint: "Every occurrence of a repeated key counts.",
    explanation:
      "Both rows with ID 2 and all three with ID 3 are flagged. Check whether repeated records are corrections before keeping one.",
  },
  {
    title: "Group, merge and export",
    intro:
      "Use named aggregations to document your output columns. Merge orders with customers on the customer key. Validate the relationship and check unmatched rows. Save a clean summary with index=False.",
    example:
      'Build a regional report~j = df.merge(customers, left_on="customer_id", right_on="id", how="left", validate="many_to_one", indicator=True)\nprint(j["_merge"].value_counts())\ns = j.groupby("region", dropna=False).agg(sales=("revenue","sum"))\ns.reset_index().to_csv("regions.csv", index=False)',
    question:
      "What should happen if the customer table has duplicate join keys under many_to_one validation?",
    answer:
      "The merge raises an error;The first match wins;Pandas averages duplicates",
    hint: "0",
    explanation:
      "Validation catches a join that could inflate revenue. Reconcile row counts and totals before exporting.",
  },
  {
    title: "Center and spread",
    intro:
      "The mean shares a total equally. The median is the middle sorted value, averaging the middle pair for an even count. Standard deviation describes spread around the mean. The interquartile range spans the middle half.",
    example:
      "Look for skew~Order values are $10, $12, $15, $18 and $145. The mean is $40. Four customers spent less than that. Show a histogram to see the long right tail before choosing a typical value.",
    question: "What is the median order value in dollars?",
    answer: "15",
    hint: "Sort and find position three.",
    explanation:
      "The middle value is $15. Keep the large order if valid. Use the mean for expected revenue and median for a typical order.",
  },
  {
    title: "Sampling and uncertainty",
    intro:
      "A sample can miss the people you care about. Random selection helps represent the population. More responses reduce random variation but cannot fix a biased sampling process.",
    example:
      "Estimate a range~For independent observations in a large random sample, approximate a 95% interval for a mean by mean ± 1.96 × standard error. Standard error is sample standard deviation divided by the square root of sample size.",
    question:
      "A sample of 100 has mean 50 and standard deviation 20. What is the upper endpoint to two decimals?",
    answer: "53.92",
    hint: "The square root of 100 is 10.",
    explanation:
      "Standard error = 2. Add 1.96 × 2 to 50. In repeated sampling under these assumptions, about 95% of such intervals cover the population mean.",
  },
  {
    title: "Correlation and confounding",
    intro:
      "A scatterplot reveals shape, clusters and unusual observations. Pearson correlation measures linear association from −1 to 1. A value near zero can hide a strong curved relationship.",
    example:
      "Look for a third variable~Ad spend and sales rise together in December. Holiday demand can drive both. Compare similar periods and plot each season separately before interpreting the pooled trend.",
    question: "Which design best estimates incremental sales from ads?",
    answer:
      "Compare December to January;Select the highest spend days;Randomly assign eligible users to ad and holdout groups",
    hint: "2",
    explanation:
      "Random assignment helps balance other influences. Track both groups over the same period and watch for spillover between groups.",
  },
  {
    title: "A/B testing",
    intro:
      "Define a primary metric, meaningful effect, sample size and stopping rule before launch. Randomize by user. Check group sizes and guardrails such as refunds. Repeatedly testing and stopping at the first promising result raises false positives.",
    example:
      "Separate effect from uncertainty~A converts 100 of 1,000 users and B converts 120 of 1,000. The absolute lift is 2 percentage points. A 95% interval for the difference of roughly −0.7 to +4.7 points includes zero.",
    question: "What is the relative lift in %?",
    answer: "20",
    hint: "Divide the change by the original rate.",
    explanation:
      "(12% − 10%) ÷ 10% = 20%. The estimate is positive, but this interval still allows a small decline. A p-value measures how unusual data this extreme would be under the null model.",
  },
  {
    title: "Choose the right chart",
    intro:
      "Use bars for category comparisons, lines for ordered time, histograms for distributions and scatterplots for pairs of numeric measures. Label units and time windows. Start bars at zero because length encodes magnitude.",
    example:
      "Compare two rates~A bar axis starting at 90 makes 98 look twice as long as 94. The actual gap is four points. Use a zero baseline or a labeled dot plot. Include values so color alone never carries the meaning.",
    question:
      "Which chart would reveal whether high revenue orders also have high costs?",
    answer: "Pie chart;Scatterplot of individual orders;Line chart by month",
    hint: "1",
    explanation:
      "Each dot represents an order. Look for clusters and orders above the cost = revenue line.",
  },
  {
    title: "Model a dashboard",
    intro:
      "In Power BI, load orders and customers from the lab downloads. Set both key columns to the same data type. Connect customers.id on the one side to orders.customer_id on the many side with filtering toward orders.",
    example:
      "Use a star schema~The fact table records events and amounts. Dimensions describe those events. Add a region slicer from customers and a card summing orders revenue. Select a region and compare with a SQL join.",
    question: "Which column belongs on the unique side of this relationship?",
    answer: "orders.customer_id;orders.revenue;customers.id",
    hint: "2",
    explanation:
      "Many orders can belong to one customer. Check uniqueness on the dimension side and make sure all order keys find a match.",
  },
  {
    title: "Measures and filter context",
    intro:
      "A DAX measure recalculates under the filters in a visual. Create the measures below one at a time. Format Margin as a percentage. DIVIDE returns blank by default when the denominator is zero.",
    example:
      "Build a margin measure~Sales = SUM(orders[revenue])\nProfit = [Sales] - SUM(orders[cost])\nMargin = DIVIDE([Profit], [Sales])",
    question:
      "A region filter leaves $2,500 sales and $2,000 cost. What margin in % should the card show?",
    answer: "20",
    hint: "Find filtered profit first.",
    explanation:
      "Filtered profit is $500. Divide by $2,500. Check the all-region total after clearing the slicer.",
  },
  {
    title: "Tell a decision story",
    intro:
      "Lead with the decision. Show a headline number, a comparison and the driver behind it. Add a caveat and an action with an owner and review date. Label filters and include a source and refresh date.",
    example:
      "Build one page~Place revenue, profit and margin at the top. Add grouped bars by channel for Q1 and Q2, a region slicer and a table for detail. Test empty filters, totals, contrast and keyboard navigation.",
    question:
      "Revenue rose 10% and profit fell 8%. Which headline helps a manager act?",
    answer:
      "Revenue up 10%, profit down 8% — review costs by channel;Sales update;Advertising caused an 8% profit decline",
    hint: "0",
    explanation:
      "The headline quantifies the tradeoff and suggests where to look. The data alone does not establish the cause.",
  },
  {
    title: "Funnels and retention",
    intro:
      "A funnel follows the same eligible users through ordered events in a fixed window. Deduplicate repeat events. Retention asks how many members of a starting cohort return in a later period.",
    example:
      "Follow a cohort~Of 500 January signups, 300 activate and 90 of those purchase. Activation is 60% and purchase after activation is 30%. Separately, 125 of the original signups return in February.",
    question: "What is February retention for the January signup cohort in %?",
    answer: "25",
    hint: "Keep the original signup count as denominator.",
    explanation:
      "125 ÷ 500 = 25%. Compare cohorts at the same age so new cohorts have enough time to return.",
  },
  {
    title: "Segment and decompose",
    intro:
      "A change in total revenue can come from order volume or average order value. Split the change using the old average for volume and the new volume for the value effect. Repeat by channel to find the main contributor.",
    example:
      "Explain the change~Orders rise from 100 to 120. Average order value falls from $50 to $45. Volume adds (120 − 100) × $50 = $1,000. Lower order value removes 120 × $5 = $600.",
    question: "What is the net revenue change in dollars?",
    answer: "400",
    hint: "Add the positive and negative effects.",
    explanation:
      "$5,400 − $5,000 = $400. This split assigns the interaction to the value effect. State that convention when sharing the analysis.",
  },
  {
    title: "Regression and prediction",
    intro:
      "Linear regression fits a line by minimizing squared residuals. A coefficient gives the predicted change per unit, holding other included features fixed. Inspect residuals for curves and changing spread.",
    example:
      "Read a fitted model~Predicted weekly orders = 40 + 3 × ad spend in hundreds of dollars. For $500, predict 55. If actual orders are 51, the residual is actual minus predicted, or −4.",
    question: "How many orders does the model predict at $800 spend?",
    answer: "64",
    hint: "Convert dollars to hundreds before multiplying.",
    explanation:
      "40 + 3 × 8 = 64. Check whether this spend is within the observed range. The coefficient alone cannot establish the effect of changing spend.",
  },
  {
    title: "Forecasts and validation",
    intro:
      "Keep later dates for testing. Fit transformations on training data only. Using future information during training is leakage. Compare forecasts to a simple baseline such as the previous period or the same month last year.",
    example:
      "Measure forecast error~For actual sales [100, 120, 110] and forecasts [90, 125, 95], absolute errors are [10, 5, 15]. Mean absolute error (MAE) reports a typical miss in the original units.",
    question: "What is the MAE?",
    answer: "10",
    hint: "Average the three absolute errors.",
    explanation:
      "30 ÷ 3 = 10. Repeat with several rolling time windows and compare both models on the same dates. Monitor error after launch and investigate changes in demand.",
  },
];
