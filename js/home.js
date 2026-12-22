/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/home.js
 Purpose : Home page: latest articles and daily tip
*/

(() => {
  document.getElementById("latest").innerHTML = ARTS.slice(0, 3)
    .map(
      (a) =>
        `<div class="col-md-4 reveal show"><div class="card-x"><span class="badge badge-h">${a.tag}</span><h3 class="mt-2">${a.t}</h3><p class="small">Source: ${a.org}</p><a href="${a.url}" target="_blank" rel="noopener">Read the full article</a></div></div>`,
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

  // ---- Looping typewriter text in the hero ----
  const words = ["your heart", "your bones", "your immunity", "every day"];
  const typed = document.getElementById("typed");
  let wi = 0,
    ci = 0,
    erasing = false;
  function tick() {
    const word = words[wi];
    ci += erasing ? -1 : 1;
    typed.textContent = word.slice(0, ci);
    let delay = erasing ? 50 : 100;
    if (!erasing && ci === word.length) {
      erasing = true;
      delay = 1500;
    } else if (erasing && ci === 0) {
      erasing = false;
      wi = (wi + 1) % words.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
})();
