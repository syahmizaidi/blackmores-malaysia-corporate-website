/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/health-hub.js
 Purpose : Health Hub: topic filter, article cards that link straight to each source, and APA references
*/

(() => {
  const $ = (x) => document.getElementById(x);
  const tags = ["All", ...new Set(ARTS.map((a) => a.tag))];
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
        (a) => `
      <div class="col-md-6 col-lg-4">
        <article class="card-x d-flex flex-column">
          <span class="badge badge-h align-self-start">${a.tag}</span>
          <h2 class="h5 mt-2">${a.t}</h2>
          <p class="small text-muted mb-2">Source: ${a.org}, ${a.sd}</p>
          <p>${a.sum}</p>
          <ul class="small">${a.pts.map((p) => `<li>${p}</li>`).join("")}</ul>
          <p class="small text-muted mt-auto">Summarised by ${a.a}, IMD318 team, UiTM. ${a.pub}.</p>
          <a class="btn btn-sm btn-teal align-self-start" href="${a.url}" target="_blank" rel="noopener">Read the full article</a>
        </article>
      </div>`,
      )
      .join("");

    document.querySelectorAll(".chip").forEach((b) => {
      b.onclick = () => {
        cur = b.dataset.t;
        draw();
      };
    });
  }

  $("refs").innerHTML = ARTS.map(
    (a) =>
      `<li class="mb-1">${a.ref} <a href="${a.url}" target="_blank" rel="noopener">${a.url}</a></li>`,
  ).join("");
  draw();
})();
