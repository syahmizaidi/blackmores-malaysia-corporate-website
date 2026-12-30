/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/main.js
 Purpose : Shared on every page: theme, text size, share links, counters, scroll reveal
*/

(() => {
  const R = document.documentElement,
    g = (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    s = (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    };
  const $ = (x) => document.querySelector(x);
  function theme(t) {
    t = t === "light" ? "light" : "dark"; // opens in dark theme by default
    s("theme", t);
    R.setAttribute("data-bs-theme", t);
    document.querySelectorAll("[data-theme]").forEach((b) => {
      const on = b.dataset.theme === t;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
  }
  theme(g("theme"));
  document
    .querySelectorAll("[data-theme]")
    .forEach((b) => (b.onclick = () => theme(b.dataset.theme)));
  let fs = parseInt(g("fs") || "100");
  const fVal = $("#fVal");
  function setFs(v) {
    fs = Math.min(150, Math.max(80, v));
    R.style.fontSize = fs + "%";
    if (fVal) fVal.textContent = fs + "%";
    s("fs", fs);
  }
  setFs(fs);
  $("#fPlus").onclick = () => setFs(fs + 10);
  $("#fMinus").onclick = () => setFs(fs - 10);
  $("#fReset").onclick = () => setFs(100);
  const u = encodeURIComponent(location.href),
    T = {
      fb: "https://www.facebook.com/sharer/sharer.php?u=" + u,
      x: "https://x.com/intent/tweet?url=" + u,
      in: "https://www.linkedin.com/shareArticle?mini=true&url=" + u,
      mail: "mailto:?subject=Blackmores%20Malaysia&body=" + u,
    };
  document.querySelectorAll("[data-share]").forEach((a) => {
    a.href = T[a.dataset.share];
    if (a.dataset.share !== "mail") {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
  document.querySelectorAll(".count").forEach((el) => {
    const to = +el.dataset.to,
      st = Math.ceil(to / 60);
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(n + st, to);
      el.textContent = n;
      if (n >= to) clearInterval(t);
    }, 25);
  });
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    }),
  );
  document.querySelectorAll(".reveal").forEach((e) => io.observe(e));

  // ---- Live clock (Malaysia time) in the header ----
  const clk = document.getElementById("clock");
  if (clk) {
    const dFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kuala_Lumpur",
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const tFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kuala_Lumpur",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      const now = new Date();
      clk.querySelector(".clk-date").textContent = dFmt.format(now);
      clk.querySelector(".clk-time").textContent = tFmt.format(now) + " MYT";
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---- Background music (bottom left): off by default, remembers the choice during a visit ----
  const mBtn = $("#musicBtn"),
    mAud = $("#bgMusic"),
    mTxt = $("#musicTxt");
  if (mBtn && mAud) {
    const ss = (k, v) => {
        try {
          sessionStorage.setItem(k, v);
        } catch (e) {}
      },
      sg = (k) => {
        try {
          return sessionStorage.getItem(k);
        } catch (e) {
          return null;
        }
      };
    const ui = (on) => {
      mBtn.classList.toggle("on", on);
      mBtn.setAttribute("aria-pressed", on);
      mTxt.textContent = on ? "Music on" : "Music off";
      mBtn.setAttribute(
        "aria-label",
        on ? "Music on. Press to turn off" : "Music off. Press to turn on music",
      );
    };
    const play = (auto) =>
      mAud
        .play()
        .then(() => {
          ui(true);
          ss("music", "1");
        })
        .catch(() => {
          ui(false);
          if (!auto) ss("music", "0");
        });
    mBtn.addEventListener("click", () => {
      if (mAud.paused) play(false);
      else {
        mAud.pause();
        ui(false);
        ss("music", "0");
      }
    });
    mAud.querySelector("source").addEventListener("error", () => {
      ui(false);
      mBtn.title = "Add audio/music.mp3 to play music";
    });
    if (sg("music") === "1") {
      const t = parseFloat(sg("musicT") || "0");
      mAud.addEventListener(
        "loadedmetadata",
        () => {
          try {
            mAud.currentTime = t;
          } catch (e) {}
        },
        { once: true },
      );
      play(true);
    }
    setInterval(() => {
      if (!mAud.paused) ss("musicT", mAud.currentTime);
    }, 1000);
    window.addEventListener("pagehide", () => ss("musicT", mAud.currentTime || 0));
  }
})();
