/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/sustainability.js
 Purpose : Sustainability: time bar and scroll-triggered score counters
*/

(() => {
  // ---- Time elapsed between the 2020 commitment and the 2030 target ----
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
  }, 300);

  // ---- Counters that count up when scrolled into view ----
  function countUp(el) {
    const to = parseFloat(el.dataset.to);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const start = performance.now();
    const dur = 1400;
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const els = document.querySelectorAll(".count-up");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          countUp(e.target);
          io.unobserve(e.target);
        }
      });
    });
    els.forEach((el) => {
      el.textContent = (0).toFixed(parseInt(el.dataset.dec || "0", 10));
      io.observe(el);
    });
  }
})();
