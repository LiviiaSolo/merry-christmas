function initNewYearCard() {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      if (!card.classList.contains("is-opened")) {
        // open the card
        card.classList.add("is-opened");

        // auto-close after 5 seconds
        card.autoClose = setTimeout(() => {
          card.classList.remove("is-opened");
        }, 5000);
      } else {
        // if it is already open, close it immediately
        card.classList.remove("is-opened");
        clearTimeout(card.autoClose);
      }
    });
  });
}

// call after DOM loading
initNewYearCard();

// --------

// snowfall as a background
const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");

// make canvas full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// snowflake array
const flakes = [];
for (let i = 0; i < 100; i++) {
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 1,
    d: Math.random() + 1     
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
  }
  ctx.fill();
  updateSnow();
}

function updateSnow() {
  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.y += Math.pow(f.d, 2) + 1; 
    if (f.y > canvas.height) {
      flakes[i] = {
        x: Math.random() * canvas.width,
        y: 0,
        r: f.r,
        d: f.d
      };
    }
  }
}

setInterval(drawSnow, 25);

// adaptation when changing window size
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});


