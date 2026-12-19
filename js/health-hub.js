/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/health-hub.js
 Purpose : Health Hub: topic filter and article modal
*/

(() => {
  const $ = (x) => document.getElementById(x),
    tags = ["All", ...new Set(ARTS.map((a) => a.tag))];
  let cur = "All";
  function draw() {
    $("chips").innerHTML = tags
      .map(
        (t) =>
          `<button class="chip ${t === cur ? "on" : ""}" data-t="${t}" aria-pressed="${t === cur}">${t}</button>`,
      )
      .join("");
    $("arts").innerHTML = ARTS.filter((a) => cur === "All" || a.tag === cur)
      .map(
        (a) =>
          `<div class="col-md-6 col-lg-4"><div class="card-x"><span class="badge badge-h">${a.tag}</span><h2 class="h5 mt-2">${a.t}</h2><p class="small">By ${a.a}<br>Published ${a.pub}, updated ${a.up}</p><button class="btn btn-sm btn-teal" data-id="${a.id}">Read article</button></div></div>`,
      )
      .join("");
    document.querySelectorAll(".chip").forEach(
      (b) =>
        (b.onclick = () => {
          cur = b.dataset.t;
          draw();
        }),
    );
    document.querySelectorAll("[data-id]").forEach(
      (b) =>
        (b.onclick = () => {
          const a = ARTS[b.dataset.id];
          $("amT").textContent = a.t;
          $("amB").innerHTML =
            `<p class="small text-muted">By ${a.a}, IMD318 team, UiTM. Published ${a.pub}. Updated ${a.up}.</p><p>${a.x}</p><p class="small">General information only, not medical advice.</p>`;
          new bootstrap.Modal($("am")).show();
        }),
    );
  }
  draw();
})();
