// Created by GitHub Copilot

const pageLabels = {
  overview: "Projektübersicht",
  project: "Walkthrough",
  sensor: "DIY · Sensor",
  buoy: "DIY · Boje",
  credits: "Anmerkungen und Danksagungen"
};

const currentPage = document.body.dataset.page;
const pageLabel = pageLabels[currentPage];
const pageContent = document.querySelector("body > main");

if (!pageLabel || !pageContent) {
  throw new Error("Seitenkennung oder Seiteninhalt fehlt.");
}

const layoutUrl = new URL("../layout.html", import.meta.url);
const response = await fetch(layoutUrl);

if (!response.ok) {
  throw new Error(`Layout konnte nicht geladen werden: ${response.status}`);
}

const template = document.createElement("template");
template.innerHTML = await response.text();

const headerLabel = template.content.querySelector(".header-label");
const contentSlot = template.content.querySelector("#page-content");

if (!headerLabel || !contentSlot) {
  throw new Error("Das gemeinsame Layout ist unvollständig.");
}

headerLabel.textContent = pageLabel;

const docsRoot = new URL("../", import.meta.url);
for (const link of template.content.querySelectorAll("a[href]")) {
  link.href = new URL(link.getAttribute("href"), docsRoot).href;
  if (link.dataset.page === currentPage) {
    link.setAttribute("aria-current", "page");
  }
}

contentSlot.replaceWith(pageContent);
document.body.prepend(template.content);

const sidebar = document.querySelector(".sidebar");
const toggleButton = document.querySelector("#toggle-btn");

if (!sidebar || !toggleButton) {
  throw new Error("Sidebar oder Toggle-Button fehlt.");
}

toggleButton.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  const isCollapsed = sidebar.classList.contains("collapsed");
  toggleButton.setAttribute("aria-label", isCollapsed ? "Sidebar ausklappen" : "Sidebar einklappen");
});
