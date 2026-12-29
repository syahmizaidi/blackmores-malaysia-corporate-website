/*
 Project : IMD318 Group Project, UiTM (student project, not the official Blackmores website)
 File    : js/health-calculator.js
 Purpose : BMI, BMR, daily energy and water calculations
*/

(() => {
  const $ = (x) => document.getElementById(x),
    f = $("calc");
  function band(b) {
    return b < 18.5
      ? ["Underweight", "#3fc1bb"]
      : b < 25
        ? ["Normal weight", "#00857f"]
        : b < 30
          ? ["Overweight", "#d9a21b"]
          : ["Obese", "#c0392b"];
  }
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    f.classList.add("was-validated");
    if (!f.checkValidity()) return;
    const a = +$("age").value,
      h = +$("ht").value,
      w = +$("wt").value,
      male = $("sex").value === "Male",
      act = +$("act").value;
    const bmi = w / (h / 100) ** 2,
      [cat] = band(bmi),
      bmr = 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161),
      tdee = bmr * act,
      water = w * 0.035;
    const pos = Math.max(0, Math.min(100, ((bmi - 15) / 25) * 100));
    $("out").innerHTML = `<div class="card-x res"><h2 class="h5">Your results</h2>
<p class="mb-0">Body Mass Index</p><b>${bmi.toFixed(1)}</b> <span class="fw-bold">${cat}</span>
<div class="bmi-wrap"><div class="bmi-bar"><span style="width:14%;background:#3fc1bb"></span><span style="width:26%;background:#00857f"></span><span style="width:20%;background:#d9a21b"></span><span style="width:40%;background:#c0392b"></span></div><div class="bmi-mark" style="left:${pos}%"></div></div>
<div class="d-flex justify-content-between small"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
<div class="row g-3 mt-2"><div class="col-sm-6"><p class="mb-0">Resting energy (BMR)</p><b>${Math.round(bmr)}</b> kcal/day</div><div class="col-sm-6"><p class="mb-0">Daily energy to maintain weight</p><b>${Math.round(tdee)}</b> kcal/day</div>
<div class="col-sm-6"><p class="mb-0">Suggested water intake</p><b>${water.toFixed(1)}</b> litres/day</div></div></div>`;
  });
  $("rst").onclick = () => {
    f.classList.remove("was-validated");
    $("out").innerHTML =
      '<div class="card-x"><p class="mb-0">Fill in the form to see your results.</p></div>';
  };

  // ---- Daily wellness tip ----
  const tips = [
    "Drink water through the day.",
    "Walk 30 minutes, five days a week.",
    "Sleep 7 to 9 hours each night.",
    "Eat a rainbow of vegetables.",
    "Take a short stretch break every hour you sit.",
    "Switch off screens 30 minutes before bed.",
    "Take a few slow, deep breaths when you feel stressed.",
    "Spend some time outdoors in daylight each day.",
  ];
  let last = -1;
  $("tipBtn").onclick = () => {
    let i;
    do {
      i = Math.floor(Math.random() * tips.length);
    } while (i === last);
    last = i;
    $("tipOut").textContent = tips[i];
  };
})();
