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
    page.setDefaultTimeout(4000);
    await page.clock.install({ time: new Date("2026-01-31T18:29:00Z") });
    await page.goto(pathToFileURL(path.join(__dirname, "index.html")).href);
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
    for (let i = 0; i < 28; i++) {
      await page.evaluate((i) => {
        go(0, i);
        const { answer, hint } = lessons[i];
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
    await page.evaluate(() => go(2));
    await page.locator("input").first().fill("Web");
    await page.locator("input").last().fill("1210");
    for (const field of await page.locator("main textarea").all())
      await field.fill("Test response");
    await page.getByText("Check project").click();
    assert.match(await page.locator("#review").innerText(), /complete!/);
    await page.reload();
    assert.equal(await page.evaluate(() => Object.keys(state.done).length), 28);
    assert.equal(await page.evaluate(() => state.projectDate), "2026-02-01");
    for (let i = 0; i < 5; i++) {
      const event = page.waitForEvent("download");
      await page.evaluate((id) => download(id), i);
      const downloadFile = await event;
      assert.equal(await downloadFile.failure(), null);
    }
    assert.deepEqual(errors, []);
    console.log(
      "Passed lessons, local dates, reviews, mobile width, SQL, project and downloads.",
    );
  } finally {
    await browser.close();
  }
}
verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
