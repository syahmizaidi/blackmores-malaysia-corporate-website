/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/main.js
 Purpose : Shared on every page: theme, text size, language, share links, counters, scroll reveal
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
  R.style.fontSize = fs + "%";
  $("#fPlus").onclick = () => {
    fs = Math.min(150, fs + 10);
    R.style.fontSize = fs + "%";
    s("fs", fs);
  };
  $("#fMinus").onclick = () => {
    fs = Math.max(80, fs - 10);
    R.style.fontSize = fs + "%";
    s("fs", fs);
  };
  let lg = g("lang") || "en";
  function setLang(l) {
    document.querySelectorAll("[data-en]").forEach((e) => (e.textContent = e.dataset[l]));
    R.lang = l === "ms" ? "ms" : "en";
    $("#lang").textContent = l === "ms" ? "EN" : "BM";
  }
  setLang(lg);
  $("#lang").onclick = () => {
    lg = lg === "en" ? "ms" : "en";
    s("lang", lg);
    setLang(lg);
  };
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
})();
