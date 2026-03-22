function openMenu() {
  document.getElementById("sideMenu").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function closeMenu() {
  document.getElementById("sideMenu").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

/* Menu Actions */
function menuAction(action) {
  closeMenu();
  if (action === "settings") openSettings();
  if (action === "logout") window.location.href = "/logout";
}

/* Settings Modal */
function openSettings() {
  document.getElementById("settingsModal").classList.add("show");
}

function closeSettings() {
  document.getElementById("settingsModal").classList.remove("show");
}

/* Theme Logic */
document.addEventListener("DOMContentLoaded", () => {
  const themeSelect = document.getElementById("themeSelect");
  if (!themeSelect) return; // 🔑 IMPORTANT

  function applyTheme(theme) {
    document.documentElement.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }

  themeSelect.addEventListener("change", () => {
    applyTheme(themeSelect.value);
  });

  const savedTheme = localStorage.getItem("theme") || "dark";
  themeSelect.value = savedTheme;
  applyTheme(savedTheme);
});


/* Card navigation */
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const target = card.getAttribute("data-target");
    if (target) window.location.href = target;
  });
});

