// Select HTML elements
const form = document.getElementById("sim-form");
const yukseklikInput = document.getElementById("yukseklik");
const yercekimiSelect = document.getElementById("yercekimi");
const kutleInput = document.getElementById("kutle");
const esneklikInput = document.getElementById("esneklik");
const sifirlaBtn = document.getElementById("sifirla-btn");

const topElementi = document.getElementById("top");
const zamanOut = document.getElementById("zaman");
const hizOut = document.getElementById("hiz");
const kalanYOut = document.getElementById("kalan-y");
const enerjiOut = document.getElementById("enerji");
const momentumOut = document.getElementById("momentum");
const sonucNotu = document.getElementById("sonuc-notu");

let zamanlayici = null;
const maxPiksel = 240;

// Start simulation on form submit
form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearInterval(zamanlayici);

  const ilkYukseklik = parseFloat(yukseklikInput.value);
  const g = parseFloat(yercekimiSelect.value);
  const m = parseFloat(kutleInput.value);
  const esneklik = parseFloat(esneklikInput.value);

  let y = ilkYukseklik;  // Current height (m)
  let v = 0;             // Current velocity (m/s)
  let t = 0;             // Elapsed time (s)
  const dt = 0.01;       // Time step (s)
  let ilkCarpma = false;

  sonucNotu.textContent = "";

  zamanlayici = setInterval(function () {
    v = v + g * dt;
    y = y - v * dt;
    t = t + dt;

    // Ground collision check
    if (y <= 0) {
      y = 0;
    
      if (!ilkCarpma) {
        const teorikSure = Math.sqrt((2 * ilkYukseklik) / g);
        const carpmaHizi = Math.abs(v);
        const carpmaEnerji = 0.5 * m * carpmaHizi * carpmaHizi;
        const carpmaMomentum = m * carpmaHizi;

        sonucNotu.innerHTML =
          "<strong>İlk Çarpma Sonuçları:</strong><br>" +
          "Süre: " + t.toFixed(2) + " s (Teorik: " + teorikSure.toFixed(2) + " s)<br>" +
          "Çarpma Hızı: " + carpmaHizi.toFixed(2) + " m/s<br>" +
          "Çarpma Enerjisi: " + carpmaEnerji.toFixed(2) + " J<br>" +
          "Çarpma Momentumu: " + carpmaMomentum.toFixed(2) + " kg·m/s";

        ilkCarpma = true;
      }


      // Reverse velocity using user-defined bounce factor
      v = -v * esneklik;

      // Stop if bounce speed is very small (e = 1 will bounce forever until reset)
      if (Math.abs(v) < 0.8) {
        v = 0;
        clearInterval(zamanlayici);
      }
    }

    // Calculate visual position and prevent going above the top edge
    let dusulenOran = (ilkYukseklik - y) / ilkYukseklik;
    if (dusulenOran < 0) {
      dusulenOran = 0;
    }
    topElementi.style.top = (dusulenOran * maxPiksel) + "px";

    // Calculate speed magnitude, kinetic energy, and momentum
    const hizBuyuklugu = Math.abs(v);
    const kinetikEnerji = 0.5 * m * hizBuyuklugu * hizBuyuklugu;
    const momentum = m * hizBuyuklugu;

    // Update screen outputs
    zamanOut.textContent = t.toFixed(2);
    hizOut.textContent = hizBuyuklugu.toFixed(2);
    kalanYOut.textContent = y.toFixed(2);
    enerjiOut.textContent = kinetikEnerji.toFixed(2);
    momentumOut.textContent = momentum.toFixed(2);
  }, 10);
});

// Reset simulation
sifirlaBtn.addEventListener("click", function () {
  clearInterval(zamanlayici);
  topElementi.style.top = "0px";
  zamanOut.textContent = "0.00";
  hizOut.textContent = "0.00";
  kalanYOut.textContent = parseFloat(yukseklikInput.value).toFixed(2);
  enerjiOut.textContent = "0.00";
  momentumOut.textContent = "0.00";
  sonucNotu.textContent = "";
});
