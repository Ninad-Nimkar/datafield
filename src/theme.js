function applyTheme() {
  const dark = state.theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const toggle = $("#theme");
  toggle.innerHTML = icon(dark ? "sun" : "moon");
  toggle.title = dark ? "Use light theme" : "Use dark theme";
  toggle.setAttribute("aria-label", toggle.title);
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  applyTheme();
  save();
}

function miniWeek() {
  const today = localDate();
  const week = Array.from({ length: 7 }, (_, i) => offsetDay(today, i - 6));
  return `<div class="miniWeek">${week
    .map((day) => {
      const count = entriesFor(day).length;
      const label =
        formatDate(day, { day: "numeric", month: "short" }) +
        " · " +
        count +
        " completed";
      return `<button title="${label}" aria-label="${label}" class="${day === today ? "current" : ""}" onclick="go(3);showActivity('${day}')">
    ${formatDate(day, { weekday: "narrow" })}
    <span>${count ? icon("check") : day.slice(-2)}</span></button>`;
    })
    .join("")}</div>`;
}
