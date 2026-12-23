function editor(k) {
  return /* HTML */ `<details>
      <summary>Table reference</summary>
      <b>orders</b> · 240 rows
      <p>id, day, quarter, channel, customer_id, revenue, cost, product</p>
      <b>customers</b> · 60 rows
      <p>id, region</p>
      Join orders.customer_id to customers.id. Revenue and cost are in US
      dollars.
    </details>
    <textarea
      class="code"
      aria-label="SQL query"
      spellcheck="false"
      rows="5"
      oninput="state.sql['${k}']=this.value;save()"
    >
${escapeHtml(state.sql[k] ?? (k === "lab" ? "SELECT * FROM orders LIMIT 10" : "SELECT "))}</textarea>
    <div class="actions">
      ${button(icon("play") + (k === "lab" ? "Run query" : "Run & check"), "runSQL()", "primary")}${k === "lab" ? "" : button(icon("lightbulb") + "Show solution", "solution()")}
    </div>
    <div id="result"></div>`;
}

function solution() {
  modal(
    "Worked query",
    "<pre>" +
      escapeHtml(lessons[state.idx].hint) +
      "</pre><p>" +
      lessons[state.idx].explanation +
      "</p>",
  );
}

function lab() {
  return /* HTML */ `<section class="lab">
    <div class="tag">Practice workspace</div>
    <h2>SQL lab</h2>
    <p>
      Explore 240 fictional orders from January to June 2025. Run a SQLite
      SELECT or WITH query. Each run starts with the original data.
    </p>
    ${editor("lab")}
    <h3>Practice files</h3>
    <p>
      Open CSV files in a spreadsheet. The notebook runs in Jupyter with pandas
      and includes both tables.
    </p>
    ${files()}
  </section>`;
}

function queryWorker() {
  onmessage = async ({ data: [o, c, query, solution] }) => {
    try {
      let SQL = await initSqlJs(),
        db = new SQL.Database();
      for (let [data, name, types] of [
        [
          o,
          "orders",
          "id INTEGER,day TEXT,quarter TEXT,channel TEXT,customer_id INTEGER,revenue INTEGER,cost INTEGER,product TEXT",
        ],
        [c, "customers", "id INTEGER,region TEXT"],
      ]) {
        db.run("CREATE TABLE " + name + " (" + types + ")");
        let st = db.prepare(
          "INSERT INTO " +
            name +
            " VALUES (" +
            types
              .split(",")
              .map(() => "?")
              .join(",") +
            ")",
        );
        for (let line of data.split("\n").slice(1)) st.run(line.split(","));
        st.free();
      }
      db.run("PRAGMA query_only=ON");
      if (
        !/^\s*(SELECT|WITH)\b/i.test(query) ||
        query.trim().replace(/;$/, "").includes(";")
      )
        throw Error("Run one SELECT or WITH statement at a time.");
      function get(s) {
        let st = db.prepare(s),
          cols = st.getColumnNames(),
          rows = [];
        while (rows.length < 501 && st.step()) rows.push(st.get());
        st.free();
        return { cols, rows };
      }
      let r = get(query);
      postMessage({
        ...r,
        pass:
          solution &&
          JSON.stringify(r.rows) === JSON.stringify(get(solution).rows),
      });
    } catch (e) {
      postMessage({ error: e.message });
    }
  };
}

function runSQL() {
  let out = $("#result"),
    sql = page === 0,
    i = state.idx;
  out.textContent = "Running…";
  if (job) job.terminate();
  let url = URL.createObjectURL(
    new Blob([sqliteSource, "\n;(", queryWorker.toString(), ")()"], {
      type: "text/javascript",
    }),
  );
  let w = (job = new Worker(url)),
    t = setTimeout(
      () => end({ error: "Time limit reached. Try a smaller query." }),
      8000,
    );
  function end({ cols, rows, error, pass }) {
    clearTimeout(t);
    w.terminate();
    URL.revokeObjectURL(url);
    if (!out.isConnected || job !== w) return;
    if (error) {
      out.textContent = error;
      return;
    }
    lastResults = [cols, ...rows.slice(0, 500)]
      .map((r) =>
        r
          .map((v) => '"' + String(v ?? "").replaceAll('"', '""') + '"')
          .join(","),
      )
      .join("\n");
    out.innerHTML =
      "<b>" +
      (rows.length > 500 ? "First 500 rows" : rows.length + " rows") +
      "</b>" +
      table(cols, rows.slice(0, 500)) +
      button("Export results", "download(5)");
    if (sql)
      feedback(
        pass,
        pass
          ? lessons[i].explanation
          : "Check the fields, row count and sort order. Column names can differ.",
      );
  }
  w.onmessage = (e) => end(e.data);
  w.onerror = (e) =>
    end({ error: e.message || "Query unavailable in this browser." });
  w.postMessage([
    orders,
    customers,
    $(".code").value,
    sql ? lessons[i].hint : null,
  ]);
}
