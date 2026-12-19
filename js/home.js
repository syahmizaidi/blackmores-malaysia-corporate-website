/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/home.js
 Purpose : Home page: latest articles and daily tip
*/

(() => {
  document.getElementById("latest").innerHTML = ARTS.slice(0, 3)
    .map(
      (a) =>
        `<div class="col-md-4 reveal show"><div class="card-x"><span class="badge badge-h">${a.tag}</span><h3 class="mt-2">${a.t}</h3><p class="small">${a.pub}</p><a href="pages/health-hub.html">Read in Health Hub</a></div></div>`,
    )
    .join("");
  const tips = [
    "Drink water through the day.",
    "Walk 30 minutes, five days a week.",
    "Sleep 7 to 9 hours.",
    "Eat a rainbow of vegetables.",
  ];
  document.getElementById("tipBtn").onclick = () => {
    document.getElementById("tipOut").textContent = tips[Math.floor(Math.random() * tips.length)];
  };
})();
