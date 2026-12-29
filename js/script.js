// ACT Exercise 1 — Light the Bulb
// JavaScript moved out of the HTML into this file.
// JavaScript changes the src (source) attribute of the bulb image.

// Bulb images (SVG files inside assets/images/)
const bulbOn = "assets/images/bulb-on.svg";
const bulbOff = "assets/images/bulb-off.svg";

const img = document.getElementById("myImage");
const statusEl = document.getElementById("status");
let lit = false;

function renderBulb() {
  img.src = lit ? bulbOn : bulbOff;
  document.body.classList.toggle("lit", lit);
  statusEl.textContent = lit ? "Light is ON" : "Light is OFF";
  statusEl.className = "status " + (lit ? "on" : "off");
}

function turnOn()  { lit = true;  renderBulb(); }
function turnOff() { lit = false; renderBulb(); }
function toggleLight() { lit = !lit; renderBulb(); }

document.getElementById("btn-on").addEventListener("click", turnOn);
document.getElementById("btn-off").addEventListener("click", turnOff);
document.getElementById("btn-toggle").addEventListener("click", toggleLight);

// Extra interaction: press the L key to toggle the light
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "l") toggleLight();
});

// Start with the light off
renderBulb();
