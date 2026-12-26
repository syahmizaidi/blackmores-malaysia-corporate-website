/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/products.js
 Purpose : The 33 halal certified products: search, category filter and detail modal with tabs
*/

(() => {
  const OFFICIAL = "https://www.blackmores.com/en-my/products/";
  const CATS = {
    oils: "Nutritional Oils",
    multi: "Multivitamin & Antioxidants",
    immune: "Cold, Flu & Immunity",
    joint: "Arthritis, Joint, Bone & Muscles",
    heart: "Heart & Circulation",
    stress: "Stress, Energy & Sleep Support",
    digest: "Digestive & Gut Health",
    eye: "Eye Health",
    skin: "Hair, Skin & Nails",
    kids: "Kids' Health",
    men: "Men's Health",
    women: "Women's Health",
    preg: "Preconception, Pregnancy & Breastfeeding",
  };
  // General, cautious wording per category. Full claims are on the official product page and label.
  const BEN = {
    oils: [
      "heart",
      "Supports heart, brain and eye health with high-quality omega-3 oils.",
      ["Supports heart health", "Helps brain function", "Maintains healthy eyes"],
    ],
    multi: [
      "leaf",
      "Helps top up the nutrients your body needs every day.",
      [
        "Supports general health and wellbeing",
        "Helps fill nutrient gaps in everyday diets",
        "Easy to add to a daily routine",
      ],
    ],
    immune: [
      "shield",
      "Supports your body's natural defences as part of a healthy lifestyle.",
      [
        "Supports immune health",
        "Helps maintain general wellbeing",
        "Best with a balanced diet, sleep and exercise",
      ],
    ],
    joint: [
      "leaf",
      "Supports bone and joint health as part of an active lifestyle.",
      [
        "Supports healthy bones and joints",
        "Supports mobility and movement",
        "Works best with a balanced diet and regular exercise",
      ],
    ],
    heart: [
      "heart",
      "Supports heart and circulatory health as part of a healthy lifestyle.",
      [
        "Supports heart health",
        "Supports healthy circulation",
        "Best with a heart-healthy diet and exercise",
      ],
    ],
    stress: [
      "bolt",
      "Supports energy and the body's response to everyday demands.",
      [
        "Supports energy levels",
        "Supports the body during stressful periods",
        "Part of a balanced daily routine",
      ],
    ],
    digest: [
      "leaf",
      "Supports digestive wellbeing as part of a healthy diet.",
      [
        "Supports digestive wellbeing",
        "Supports liver health as part of a healthy lifestyle",
        "Best with a balanced diet",
      ],
    ],
    eye: [
      "eye",
      "Supports eye health as part of a healthy lifestyle.",
      [
        "Supports healthy eyes",
        "Supports eye wellbeing every day",
        "Best with a balanced diet and regular eye checks",
      ],
    ],
    skin: [
      "leaf",
      "Supports healthy hair, skin and nails from within.",
      [
        "Supports skin health",
        "Supports healthy hair and nails",
        "Part of a healthy beauty routine",
      ],
    ],
    kids: [
      "leaf",
      "Made to support children's everyday health.",
      ["Supports children's wellbeing", "Easy-to-take chewable format", "Part of a balanced diet"],
    ],
    men: [
      "leaf",
      "Supports men's health as part of a healthy lifestyle.",
      [
        "Supports men's health",
        "Supports general wellbeing",
        "Best with a balanced diet and regular check-ups",
      ],
    ],
    women: [
      "leaf",
      "Supports women's health as part of a healthy lifestyle.",
      [
        "Supports women's wellbeing",
        "Supports general health",
        "Best with a balanced diet and regular check-ups",
      ],
    ],
    preg: [
      "leaf",
      "Made for the nutritional needs of pregnancy and breast-feeding.",
      [
        "Supports the nutrition of mum and baby",
        "Formulated for pregnancy and breast-feeding",
        "Speak to your health professional first",
      ],
    ],
  };
  const ICON = {
    heart:
      '<path d="M32 56S8 42 8 25a12 12 0 0 1 24-3 12 12 0 0 1 24 3c0 17-24 31-24 31z"/><path d="M12 32h12l5-9 7 18 5-9h11"/>',
    shield:
      '<path d="M32 6l20 8v16c0 14-9 24-20 28C21 54 12 44 12 30V14z"/><path d="M22 32l8 8 14-16"/>',
    leaf: '<path d="M12 52C8 28 22 12 52 10c2 28-12 42-34 40"/><path d="M12 52C22 38 32 28 44 20"/>',
    bolt: '<path d="M36 6L14 36h16l-4 22 24-32H34z"/>',
    eye: '<path d="M4 32c8-12 18-18 28-18s20 6 28 18c-8 12-18 18-28 18S12 44 4 32z"/><circle cx="32" cy="32" r="9"/>',
    list: '<rect x="12" y="8" width="40" height="48" rx="4"/><path d="M22 22h20M22 32h20M22 42h12"/>',
  };
  // [name, slug on blackmores.com/en-my/products/, pack, category]
  const P = [
    ["B+C", "b-and-c", "2 sizes available", "stress"],
    ["Bio C", "bio-c", "3 sizes available", "immune"],
    ["Bio E 250", "bio-e-250", "60 caps", "multi"],
    ["Bio E 500", "bio-e-500", "30 caps", "multi"],
    ["Buffered C Sustained Release", "buffered-c", "3 sizes available", "immune"],
    ["Calcium + D3", "calcium-and-d3", "3 sizes available", "joint"],
    ["Celery 7000", "celery-7000", "2 sizes available", "joint"],
    ["CoQ10 150 mg", "coq10-150-mg", "30 caps", "heart"],
    ["CoQ10 50 mg", "coq10-50-mg", "2 sizes available", "heart"],
    ["Daily Protect Chewable", "daily-protect-chewable", "2 sizes available", "immune"],
    ["Echinacea Forte 3000", "echinacea-forte-3000", "120 tabs", "immune"],
    ["Evening Primrose Oil 1000 mg", "evening-primrose-oil-1000-mg", "2 sizes available", "women"],
    [
      "Evening Primrose Oil and Fish Oil",
      "evening-primrose-oil-and-fish-oil",
      "2 sizes available",
      "women",
    ],
    ["Executive B", "executive-b", "3 sizes available", "stress"],
    ["Garlic Oil", "garlic-oil", "180 caps", "heart"],
    ["Glow Glutathione Plus", "glow-glutathione-plus", "30 caps", "skin"],
    ["Glucosamine 1500", "glucosamine-1500", "30 tabs", "joint"],
    ["Grape Seed Forte", "grape-seed-forte", "30 tabs", "multi"],
    ["Horseradish + Garlic", "horseradish-and-garlic", "60 tabs", "immune"],
    [
      "Koalakids Multivitamin and Mineral",
      "koalakids-multivitamin-and-mineral",
      "60 chewable tablets",
      "kids",
    ],
    ["Lecithin 1200 mg", "lecithin-1200", "100 caps", "heart"],
    ["Milk Thistle", "milk-thistle", "60 tabs", "digest"],
    ["Multi B", "multi-b", "2 sizes available", "stress"],
    ["Multivitamin + Mineral", "multivitamin-and-mineral", "3 sizes available", "multi"],
    [
      "Multivitamins + Habbatus Sauda Plus",
      "multivitamins-habbatus-sauda-plus",
      "30 capsules",
      "multi",
    ],
    ["Omega-3 Complex", "omega-3-complex", "2 sizes available", "oils"],
    [
      "Omega-3 Triple Strength Fish Oil 1500 mg",
      "omega-3-triple-strength-fish-oil-1500-mg",
      "2 sizes available",
      "oils",
    ],
    ["Optiblu", "optiblu", "60 tabs", "eye"],
    ["Plant-Based Omega-3 ALA+DHA & EPA", "plant-based-omega-3", "30 caps", "oils"],
    [
      "Pregnancy and Breast-Feeding Gold",
      "pregnancy-and-breast-feeding-gold",
      "2 sizes available",
      "preg",
    ],
    ["Proseren", "proseren", "60 caps", "men"],
    ["Vitamin C 500 mg", "vitamin-c-500", "2 sizes available", "immune"],
    ["Vitamin D3 1000 IU", "vitamin-d3-1000-iu", "2 sizes available", "joint"],
  ];
  const $ = (x) => document.getElementById(x);
  const u = new URLSearchParams(location.search);
  const svg = (inner) => `<svg viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
  const check =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  $("cat").innerHTML += Object.entries(CATS)
    .map(([k, v]) => `<option value="${k}">${v}</option>`)
    .join("");
  $("q").value = u.get("q") || "";

  function draw() {
    const q = $("q").value.toLowerCase();
    const c = $("cat").value;
    const r = P.map((p, i) => [...p, i]).filter(
      (p) => p[0].toLowerCase().includes(q) && (!c || p[3] === c),
    );
    $("count").textContent = r.length + " of " + P.length + " halal certified products";
    $("grid").innerHTML = r.length
      ? r
          .map(
            (p) => `
      <div class="col-sm-6 col-lg-4">
        <article class="card-x pcard">
          <div class="store-img p-thumb"><span>Add image</span><img src="../images/products${p[4] + 1}.jpg" alt="${p[0]}" loading="lazy" onload="this.previousElementSibling.hidden=true;this.parentElement.classList.add('loaded')" onerror="this.remove()"></div>
          <span class="badge badge-h align-self-start">Halal certified</span>
          <h2 class="h5 mt-2">${p[0]}</h2>
          <p class="small mb-1">${CATS[p[3]]}</p>
          <p class="small text-muted">${p[2]}</p>
          <button class="btn btn-sm btn-teal align-self-start mt-auto" onclick="show(${p[4]})">View details</button>
        </article>
      </div>`,
          )
          .join("")
      : "<p>No products match. Clear a filter and try again.</p>";
  }

  function show(i) {
    const [name, slug, pack, cat] = P[i];
    const [, intro, bullets] = BEN[cat];
    const url = OFFICIAL + slug;
    $("pmT").textContent = name;
    $("pmName").textContent = name;
    $("pmDesc").textContent =
      "Supports your " + CATS[cat].toLowerCase() + " needs as part of a healthy lifestyle.";
    const img = $("pmImg"),
      ph = $("pmPh");
    ph.hidden = false;
    img.hidden = true;
    img.onload = () => {
      ph.hidden = true;
      img.hidden = false;
    };
    img.onerror = () => {
      ph.hidden = false;
      img.hidden = true;
    };
    img.alt = name;
    img.src = "../images/products" + (i + 1) + ".jpg";
    const pane = (icon, title, body) =>
      `<div class="pm-pane"><span class="pm-ico">${svg(ICON[icon])}</span><div><h4>${title}</h4>${body}</div></div>`;
    $("t1").innerHTML = pane(
      "heart",
      "Benefits",
      `<p>${intro}</p><ul class="pm-checks">${bullets.map((b) => `<li>${check}${b}</li>`).join("")}</ul>`,
    );
    $("t2").innerHTML = pane(
      "leaf",
      "Ingredients",
      `<p>Pack: ${pack}. Halal certified.</p><p>See the full ingredient list on the pack label and on the <a href="${url}" target="_blank" rel="noopener">official product page</a>.</p>`,
    );
    $("t3").innerHTML = pane(
      "list",
      "Directions",
      `<p>Always read the label and follow the directions for use. If symptoms persist, talk to your healthcare professional.</p><p>Full directions and warnings: <a href="${url}" target="_blank" rel="noopener">official product page</a>.</p>`,
    );
    bootstrap.Tab.getOrCreateInstance(document.querySelector('[data-bs-target="#t1"]')).show();
    bootstrap.Modal.getOrCreateInstance($("pm")).show();
  }
  window.show = show;

  ["q", "cat"].forEach((i) => $(i).addEventListener("input", draw));
  draw();
})();
