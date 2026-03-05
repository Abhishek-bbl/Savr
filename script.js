// Input enable/disable logic
const fromInput = document.getElementById("fromLocation");
const toInput = document.getElementById("toLocation");
const compareBtn = document.getElementById("compareBtn");

compareBtn.disabled = true;

function checkInputs() {
  if (fromInput.value.trim() !== "" && toInput.value.trim() !== "") {
    compareBtn.disabled = false;
  } else {
    compareBtn.disabled = true;
  }
}

fromInput.addEventListener("input", checkInputs);
toInput.addEventListener("input", checkInputs);


// Compare button click logic
document.getElementById("compareBtn").addEventListener("click", function () {

  const from = document.getElementById("fromLocation").value;
  const to = document.getElementById("toLocation").value;

  if (from === "" || to === "") {
    alert("Please enter both locations");
    return;
  }

  // Step 1 — declare resultsDiv here, outside setTimeout
  const resultsDiv = document.getElementById("results");

  // Step 2 — show loading message immediately
  resultsDiv.innerHTML = "<p>Searching rides...</p>";

  // Step 3 — after 1.2 seconds, show actual results
  setTimeout(() => {

    const distance = Math.floor(Math.random() * 15) + 3;

const olaPrice = distance * 14 + Math.floor(Math.random() * 20);
const uberPrice = distance * 16 + Math.floor(Math.random() * 20);
const rapidoPrice = distance * 12 + Math.floor(Math.random() * 20);

    const cheapest = Math.min(olaPrice, uberPrice, rapidoPrice);

    // Step 4 — ALL card HTML is inside setTimeout
    resultsDiv.innerHTML = `
      <h2>Ride Prices</h2>

      <div class="cards">

        <div class="card">
  <img src="images/ola.png" class="logo">
  <h3>Ola</h3>
  <div class="price">₹${olaPrice}</div>
  ${olaPrice === cheapest ? "<span class='tag cheapest'>Cheapest</span>" : ""}
  <button onclick="openApp('ola')">Book Ride</button>
</div>

        <div class="card">
          <img src="images/uber.png" class="logo">
          <h3>Uber</h3>
          <div class="price">₹${uberPrice}</div>
          ${uberPrice === cheapest ? "<span class='tag cheapest'>🟢 Cheapest</span>" : ""}
           <button onclick="openApp('uber')">Book Ride</button>
        </div>

        <div class="card">
          <img src="images/rapido.png" class="logo">
          <h3>Rapido</h3>
          <div class="price">₹${rapidoPrice}</div>
          ${rapidoPrice === cheapest ? "<span class='tag cheapest'>🟢 Cheapest</span>" : ""}
           <button onclick="openApp('rapido')">Book Ride</button>
        </div>

      </div>
    `;

  }, 1200);

});

function openApp(service) {

  if (service === "ola") {
    window.open("https://www.olacabs.com", "_blank");
  }

  if (service === "uber") {
    window.open("https://www.uber.com", "_blank");
  }

  if (service === "rapido") {
    window.open("https://www.rapido.bike", "_blank");
  }

}