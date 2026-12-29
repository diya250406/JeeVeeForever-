// =================================
// PREMIUM WEDDING INVITATION
// OPENING ANIMATION
// =================================

const openButton = document.getElementById("openButton");
const invitationCard = document.querySelector(".invitation-card");
const coupleReveal = document.getElementById("coupleReveal");
const weddingMusic = document.getElementById("weddingMusic");

let invitationOpened = false;
document.body.classList.add("invitation-locked");

openButton.addEventListener("click", function () {
  // Prevent multiple clicks
  if (invitationOpened) {
    return;
  }

  invitationOpened = true;
  weddingMusic.volume = 0.5;
  weddingMusic.play().catch(error => {
    console.log("Music could not start:", error);
});

  // Disable button
  openButton.disabled = true;

  // Start envelope opening animation
  invitationCard.classList.add("opened");

  // Reveal couple names after envelope animation
  setTimeout(function () {
  coupleReveal.classList.add("show");
  document.body.classList.remove("invitation-locked");
  }, 1000);
});

// =================================
// WEDDING COUNTDOWN
// =================================

const weddingDate = new Date("February 10, 2027 00:00:00").getTime();

function updateCountdown() {
const now = new Date().getTime();
const difference = weddingDate - now;

if (difference <= 0) {
document.getElementById("countdown").innerHTML =
"<h3>Today is the Wedding Day!</h3>";
return;
}

const days = Math.floor(difference / (1000 * 60 * 60 * 24));
const hours = Math.floor(
(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
);
const minutes = Math.floor(
(difference % (1000 * 60 * 60)) / (1000 * 60)
);
const seconds = Math.floor((difference % (1000 * 60)) / 1000);

document.getElementById("days").textContent = String(days).padStart(2, "0");
document.getElementById("hours").textContent = String(hours).padStart(2, "0");
document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =================================
// SCRATCH CARD
// =================================

const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCtx = scratchCanvas.getContext("2d");

function setupScratchCard() {
const rect = scratchCanvas.getBoundingClientRect();
const dpr = window.devicePixelRatio || 1;

scratchCanvas.width = rect.width * dpr;
scratchCanvas.height = rect.height * dpr;

scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

scratchCtx.globalCompositeOperation = "source-over";

const gradient = scratchCtx.createLinearGradient(
0, 0, rect.width, rect.height
);

gradient.addColorStop(0, "#762c3d");
gradient.addColorStop(0.5, "#c99b70");
gradient.addColorStop(1, "#762c3d");

scratchCtx.fillStyle = gradient;
scratchCtx.fillRect(0, 0, rect.width, rect.height);

scratchCtx.fillStyle = "#fff8ed";
scratchCtx.font = "bold 18px Georgia";
scratchCtx.textAlign = "center";
scratchCtx.fillText("A SPECIAL INVITATION", rect.width / 2, 105);

scratchCtx.font = "15px Georgia";
scratchCtx.fillText("✦ Scratch Here ✦", rect.width / 2, 140);

scratchCtx.globalCompositeOperation = "destination-out";
}

let scratchDistance = 0;
let revealButtonShown = false;

const scratchButton = document.createElement("button");
scratchButton.textContent = "Tap to Reveal";
scratchButton.className = "scratch-reveal-button";
scratchButton.style.display = "none";

document.querySelector(".scratch-card-area").appendChild(scratchButton);

let isScratching = false;

function scratch(e) {
if (!isScratching) return;

const rect = scratchCanvas.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

scratchCtx.beginPath();
scratchCtx.arc(x, y, 22, 0, Math.PI * 2);
scratchCtx.fill();
scratchDistance += 1;

if (scratchDistance >= 35 && !revealButtonShown) {
    revealButtonShown = true;
    scratchButton.style.display = "block";
}
}

scratchCanvas.addEventListener("pointerdown", (e) => {
isScratching = true;
scratchCanvas.setPointerCapture(e.pointerId);
scratch(e);
});

scratchCanvas.addEventListener("pointermove", scratch);

scratchCanvas.addEventListener("pointerup", () => {
isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
isScratching = false;
});

scratchButton.addEventListener("click", function () {
    scratchCanvas.style.transition = "opacity 0.6s ease";
    scratchCanvas.style.opacity = "0";

    setTimeout(function () {
        scratchCanvas.style.display = "none";
        scratchButton.style.display = "none";
    }, 600);
});

setupScratchCard();