/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/zoom.js
 Purpose : Click an image to see it full screen (About Us, Products and achievements only)
*/

(() => {
  const SEL = ".about-img img, .p-thumb img, .pm-img img, .ach-img img";
  let box;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image preview");
    box.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close image">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
      '</button><img class="lb-img" alt="">';
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      if (!e.target.classList.contains("lb-img")) close();
    });
  }

  function open(src, alt) {
    if (!box) build();
    const im = box.querySelector(".lb-img");
    im.src = src;
    im.alt = alt || "";
    box.hidden = false;
    document.body.classList.add("lb-open");
    box.querySelector(".lb-close").focus();
    if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
  }

  function close() {
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.classList.remove("lb-open");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  document.addEventListener("click", (e) => {
    const im = e.target.closest(SEL);
    if (im && im.naturalWidth) open(im.currentSrc || im.src, im.alt);
  });
  // Escape closes the image first (not the product window behind it)
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && box && !box.hidden) {
        e.stopImmediatePropagation();
        close();
      }
    },
    true,
  );
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) close();
  });
})();
