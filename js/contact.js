/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/contact.js
 Purpose : Contact form validation, character counter, localStorage and modal
*/

(() => {
  const f = document.getElementById("cf"),
    m = document.getElementById("m");
  m.addEventListener(
    "input",
    () => (document.getElementById("cnt").textContent = m.value.length + "/500"),
  );
  f.addEventListener("submit", (ev) => {
    ev.preventDefault();
    f.classList.add("was-validated");
    if (!f.checkValidity()) return;
    try {
      localStorage.setItem(
        "lastMessage",
        JSON.stringify({
          name: f.n.value,
          email: f.e.value,
          topic: f.t.value,
          message: m.value,
          at: new Date().toISOString(),
        }),
      );
    } catch (x) {}
    new bootstrap.Modal(document.getElementById("ok")).show();
    f.reset();
    f.classList.remove("was-validated");
    document.getElementById("cnt").textContent = "0/500";
  });
})();
