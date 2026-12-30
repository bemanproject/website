const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#nav-menu");
const themeToggles = document.querySelectorAll(".theme-toggle");
const COPIED_ICON_MS = 1500;

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggles.forEach((themeToggle) => {
    const label = `Switch between dark and light mode (currently ${theme} mode)`;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  });
  try {
    window.localStorage.setItem("theme", theme);
  } catch (err) {
    // Ignore storage failures in private browsing contexts.
  }
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("open", !expanded);
  });
}

setTheme(currentTheme());

themeToggles.forEach((themeToggle) => {
  themeToggle.addEventListener("click", () => {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  });
});

function copyOnClick(button, text) {
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(text);
    button.classList.add("copied");
    window.setTimeout(() => {
      button.classList.remove("copied");
    }, COPIED_ICON_MS);
  });
}

document.querySelectorAll(".donate-details").forEach((account) => {
  const lines = [...account.tBodies[0].rows].map((row) => {
    const [name, value] = [...row.cells].map((cell) => cell.textContent);
    copyOnClick(row.querySelector(".copy-button"), value);
    return `${name}: ${value}`;
  });
  copyOnClick(account.tHead.querySelector(".copy-button"), lines.join("\n"));
});
