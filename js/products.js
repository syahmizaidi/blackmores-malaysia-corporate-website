/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/products.js
 Purpose : Product data, search, filter and detail modal
*/

(() => {
  const C = [
    "Nutritional Oils",
    "Multivitamins",
    "Joint and Bone",
    "Immunity",
    "Stress and Sleep",
    "Digestive Health",
  ];
  const P = [
    ["Omega-3 Complex", "Nutritional Oils", 1],
    ["Omega-3 Complex Gold", "Nutritional Oils", 1],
    ["Omega-3 Fish Oil 1000 mg Odourless", "Nutritional Oils", 1],
    ["Omega-3 Triple Strength 1500 mg", "Nutritional Oils", 1],
    ["Multivitamins Habbatus Sauda Plus", "Multivitamins", 1],
    ["Vitamin C", "Immunity", 1],
    ["Vitamin D", "Joint and Bone", 1],
    ["Magnesium", "Stress and Sleep", 0],
    ["Glucosamine", "Joint and Bone", 1],
    ["Zinc", "Immunity", 1],
    ["Probiotic Gut Care", "Digestive Health", 0],
  ];
  const $ = (x) => document.getElementById(x),
    u = new URLSearchParams(location.search);
  $("cat").innerHTML += C.map((c) => `<option>${c}</option>`).join("");
  $("q").value = u.get("q") || "";
  $("cat").value = u.get("cat") || "";
  function draw() {
    const q = $("q").value.toLowerCase(),
      c = $("cat").value,
      h = $("halal").checked;
    const r = P.map((p, i) => [...p, i]).filter(
      (p) => p[0].toLowerCase().includes(q) && (!c || p[1] === c) && (!h || p[2]),
    );
    $("count").textContent = r.length + " product(s) found";
    $("grid").innerHTML = r.length
      ? r
          .map(
            (p) =>
              `<div class="col-sm-6 col-lg-4"><div class="card-x"><h2 class="h5">${p[0]}</h2><p class="small">${p[1]}</p>${p[2] ? '<span class="badge badge-h">Halal certified</span>' : ""}<div class="mt-2"><button class="btn btn-sm btn-teal" onclick="show(${p[3]})">View details</button></div></div></div>`,
          )
          .join("")
      : "<p>No products match. Clear a filter and try again.</p>";
  }
  function show(i) {
    const p = P[i];
    $("pmT").textContent = p[0];
    $("t1").textContent =
      "Supports your " + p[1].toLowerCase() + " needs as part of a healthy lifestyle.";
    $("t2").textContent = "See the pack label for the full list of ingredients.";
    $("t3").textContent =
      "Always read the label and follow the directions for use. Speak to your pharmacist if unsure.";
    new bootstrap.Modal($("pm")).show();
  }
  window.show = show;
  ["q", "cat", "halal"].forEach((i) => $(i).addEventListener("input", draw));
  draw();
})();
