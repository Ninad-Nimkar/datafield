const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

async function verify() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 1380, height: 932 },
      timezoneId: "Asia/Kolkata",
    });
    const errors = [];
    page.on("pageerror", (error) => {
      console.error(error);
      errors.push(error);
    });
    page.setDefaultTimeout(process.env.LIVE ? 15000 : 5000);
    await page.clock.install({ time: new Date("2026-01-31T18:29:00Z") });
    const target = process.env.LIVE
      ? "https://ninad-nimkar.github.io/datafield/"
      : pathToFileURL(path.join(__dirname, "index.html")).href;
    await page.goto(target);
    if (process.env.PREVIEW) await page.screenshot({ path: "desktop.png" });
    await page.locator(".answer").nth(1).click();
    await page.locator(".quiz .primary").click();
    await page.clock.fastForward(120000);
    await page.locator(".quiz .primary").click();
    await page.locator("#next button").click();
    await page.locator("input").fill("7.5");
    await page.locator(".quiz .primary").click();
    await page.reload();
    await page.getByText("Daily progress", { exact: true }).click();
    assert.deepEqual(await page.locator(".totals strong").allTextContents(), [
      "1",
      "2",
      "2",
    ]);
    assert.match(
      await page.locator(".history > .topic").innerText(),
      /Questions and metrics/,
    );
    await page.locator(".week button").nth(5).click();
    assert.match(
      await page.locator(".history > .topic").innerText(),
      /What is data analytics/,
    );
    await page.setViewportSize({ width: 375, height: 810 });
    if (process.env.PREVIEW) await page.screenshot({ path: "activity.png" });
    const total = await page.evaluate(() => lessons.length);
    assert.equal(total, 64);
    assert.equal(await page.evaluate(() => workshops.length), 16);
    for (let i = 0; i < total; i++) {
      await page.evaluate((i) => {
        go(0, i);
        const { answer, hint, explanation } = lessons[i];
        if (document.querySelector("main").textContent.includes(explanation))
          throw new Error("Explanation visible in lesson " + i);
        solution();
        if (!document.querySelector("dialog").textContent.includes(explanation))
          throw new Error("Missing explanation in lesson " + i);
        document.querySelector("dialog").close();
        if (answer === "SQL") {
          document.querySelector(".code").value = hint;
          runSQL();
        } else {
          if (answer.includes(";")) choose(Number(hint));
          else document.querySelector("input").value = answer;
          grade();
        }
      }, i);
      await page.waitForFunction((i) => !!state.done[i], i);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow in lesson " + i,
      );
    }
    await page.locator("#notes").click();
    await page.locator("dialog textarea").fill("Practice again");
    await page.locator("dialog button").last().click();
    await page.keyboard.press("Escape");
    await page.evaluate(() => go(1));
    await page.locator(".primary").click();
    await page.waitForSelector("#result tbody");
    assert.equal(await page.locator("#result tbody tr").count(), 10);
    const sqlDownload = page.waitForEvent("download");
    await page.getByText("Export results", { exact: true }).click();
    assert.equal((await sqlDownload).suggestedFilename(), "results.csv");
    await page.evaluate(() => go(2));
    await page.locator("input").first().fill("Web");
    await page.locator("input").last().fill("1210");
    for (const field of await page.locator("main textarea").all())
      await field.fill("Test response");
    await page.getByText("Check project").click();
    assert.match(await page.locator("#review").innerText(), /complete!/);
    await page.reload();
    assert.equal(
      await page.evaluate(() => Object.keys(state.done).length),
      total,
    );
    assert.equal(await page.evaluate(() => state.projectDate), "2026-02-01");
    for (let i = 0; i < 9; i++) {
      if (i === 5) continue;
      const event = page.waitForEvent("download");
      await page.evaluate((id) => download(id), i);
      const downloadFile = await event;
      assert.equal(await downloadFile.failure(), null);
    }
    // Verify the practice page via its controls, including the small-screen menu.
    await page.evaluate(() => go(0, 3));
    await page.fill("#workshopNotes", "My project brief");
    await page.click("#modelAnswer");
    assert.match(await page.locator("dialog").innerText(), /13,855/);
    await page.keyboard.press("Escape");
    await page.reload();
    assert.equal(await page.inputValue("#workshopNotes"), "My project brief");
    await page.locator("#theme").click();
    const chosenTheme = await page.getAttribute("html", "data-theme");
    await page.reload();
    assert.equal(await page.getAttribute("html", "data-theme"), chosenTheme);
    await page.getByRole("button", { name: "Practice", exact: true }).click();
    await page.selectOption("#level", "2");
    assert.equal(await page.locator(".problemList button").count(), 6);
    await page.click(".problemToggle");
    await page.getByText("Product share", { exact: true }).click();
    await page.locator(".code").fill("SELECT 1");
    await page.locator(".problem .primary").click();
    await page.waitForSelector("#feedback .feedback");
    assert.match(await page.locator("#feedback").innerText(), /Try again/);
    await page.getByText("Show solution", { exact: true }).click();
    assert.match(await page.locator("dialog pre").innerText(), /WITH\s+totals/);
    await page.keyboard.press("Escape");
    assert.equal(
      await page.evaluate(() => Object.keys(state.solved).length),
      0,
    );
    await page.selectOption("#skill", "Python");
    await page.locator("#workpad").fill("df.isna().sum().sum()");
    await page.locator("#response").fill("0");
    await page.locator(".problem .primary").click();
    assert.match(await page.locator("#feedback").innerText(), /Correct/);
    await page.reload();
    await page.getByRole("button", { name: "Practice", exact: true }).click();
    assert.equal(await page.inputValue("#workpad"), "df.isna().sum().sum()");
    await page.selectOption("#skill", "SQL");
    await page.selectOption("#level", "2");
    if (process.env.PREVIEW) await page.screenshot({ path: "problem.png" });
    await page.setViewportSize({ width: 1380, height: 920 });
    if (process.env.PREVIEW) await page.screenshot({ path: "practice.png" });
    await page.evaluate(() => go(0, 0));
    if (process.env.PREVIEW) await page.screenshot({ path: "dark.png" });
    await page.locator(".mod").nth(15).click();
    assert(
      await page
        .locator(".item")
        .first()
        .evaluate(
          (el) => el.getBoundingClientRect().bottom < window.innerHeight,
        ),
    );
    await page.setViewportSize({ width: 360, height: 810 });
    const ids = await page.evaluate(() => exercises.map((item) => item.id));
    assert.equal(ids.length, 72);
    for (const id of ids) {
      const ok = await page.evaluate((id) => {
        openProblem(id);
        const item = currentExercise();
        const hidden =
          !document.querySelector("dialog").open &&
          (!document
            .querySelector("main")
            .textContent.includes(item.solution) ||
            state.drafts[id]);
        solution();
        const revealed = document
          .querySelector("dialog pre")
          .textContent.includes(item.solution);
        document.querySelector("dialog").close();
        if (state.skill === "SQL") {
          document.querySelector(".code").value = item.solution;
          runSQL();
        } else {
          document.querySelector("#response").value = item.answer;
          checkPractice();
        }
        return (
          hidden &&
          revealed &&
          document.documentElement.scrollWidth <= innerWidth
        );
      }, id);
      assert(ok, "Solution visibility or overflow " + id);
      await page.waitForFunction((id) => !!state.solved[id], id);
    }
    await page.reload();
    assert.equal(
      await page.evaluate(() => Object.keys(state.solved).length),
      72,
    );
    await page.evaluate(() => go(3));
    assert.equal(await page.locator(".history > .topic").count(), total + 72);
    await page
      .locator(".history > .topic")
      .filter({ hasText: "Product share" })
      .click();
    assert.equal(
      await page.locator(".problem h2").innerText(),
      "Product share",
    );

    assert.deepEqual(errors, []);
    console.log(
      "Passed 64 lessons, 72 practice problems, local dates, theme, solutions, workbook, mobile width, SQL, project and downloads.",
    );
  } finally {
    await browser.close();
  }
}
verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
