/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/faq.js
 Purpose : FAQ: filters the accordion as the visitor types
*/

(() => {
  const q = document.getElementById("faqQ");
  const items = [...document.querySelectorAll("#fq .accordion-item")];
  const cnt = document.getElementById("faqCount");
  const none = document.getElementById("faqNone");
  function filter() {
    const v = q.value.trim().toLowerCase();
    let n = 0;
    items.forEach((i) => {
      const show = !v || i.textContent.toLowerCase().includes(v);
      i.hidden = !show;
      if (show) n++;
    });
    cnt.textContent = n + " question(s) shown";
    none.hidden = n > 0;
  }
  q.addEventListener("input", filter);
  filter();
})();
