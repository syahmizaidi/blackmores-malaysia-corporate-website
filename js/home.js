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

  // ---- Welcome screen: plays once per visit, then slides away ----
  const splash = document.getElementById("splash");
  const root = document.documentElement;
  if (splash && root.classList.contains("splash-active")) {
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("splashSeen", "1");
      } catch (e) {}
      root.classList.add("splash-leaving");
      splash.classList.add("leaving");
      setTimeout(() => {
        root.classList.remove("splash-active", "splash-leaving");
        splash.remove();
      }, 900);
    };
    splash.querySelector(".splash-skip").addEventListener("click", end);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") end();
    });
    setTimeout(end, 3600);
  } else if (splash) {
    splash.remove();
  }

  // ---- Video carousel: five 9:16 videos, the one in the middle plays ----
  const stage = document.getElementById("vidStage");
  if (stage) {
    const tiles = [...stage.querySelectorAll(".vid-tile")];
    const dots = [...document.querySelectorAll("#vidDots button")];
    const count = document.getElementById("vidCount");
    const n = tiles.length;
    let cur = 0;
    function go(next) {
      cur = (next + n) % n;
      tiles.forEach((t, i) => {
        const o = ((i - cur + n + 2) % n) - 2; // -2 .. 2 around the centre
        const v = t.querySelector("video");
        t.dataset.o = o;
        t.style.order = o + 2;
        t.setAttribute("aria-hidden", o === 0 ? "false" : "true");
        v.controls = o === 0; // native controls include full screen
        if (o !== 0) v.pause();
      });
      dots.forEach((d, i) => {
        d.classList.toggle("on", i === cur);
        d.setAttribute("aria-current", i === cur ? "true" : "false");
      });
      count.textContent = "Video " + (cur + 1) + " of " + n;
    }
    stage.querySelector(".vid-prev").addEventListener("click", () => go(cur - 1));
    stage.querySelector(".vid-next").addEventListener("click", () => go(cur + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    tiles.forEach((t, i) =>
      t.addEventListener("click", () => {
        if (t.dataset.o !== "0") go(i);
      }),
    );
    document.getElementById("videos").addEventListener("keydown", (e) => {
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") go(cur - 1);
      if (e.key === "ArrowRight") go(cur + 1);
    });
    tiles.forEach((t) => {
      t.querySelector("source").addEventListener("error", () => t.classList.add("missing"));
    });
    go(0);
  }
})();
