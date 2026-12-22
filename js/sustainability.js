/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/sustainability.js
 Purpose : Sustainability: animated progress bars
*/

(() => {
  const y = Math.min(2030, Math.max(2020, new Date().getFullYear()));
  const pct = ((y - 2020) / 10) * 100;
  document.getElementById("jTxt").textContent =
    y +
    ": about " +
    Math.round(pct) +
    "% of the time between the 2020 commitment and the 2030 target has passed.";
  setTimeout(() => {
    document.getElementById("jFill").style.width = pct + "%";
    document.getElementById("jMark").style.left = "calc(" + pct + "% - 2px)";
    document.querySelectorAll("[data-w]").forEach((b) => (b.style.width = b.dataset.w + "%"));
  }, 300);
})();
