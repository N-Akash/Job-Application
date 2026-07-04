const messages = [
  "Uploading Application...",
  "Verifying Personal Information...",
  "Checking Educational Qualifications...",
  "Validating Experience...",
  "Forwarding to HR Team...",
  "Conducting Initial Assessment...",
  "Generating Offer Letter...",
];

const form = document.getElementById("jobForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  document.getElementById("formContainer").style.display = "none";

  showLoading();
});

function showLoading() {
  document.getElementById("loadingScreen").style.display = "flex";

  let progress = 0;
  let step = 0;

  const progressBar = document.getElementById("progressBar");
  const message = document.getElementById("loadingMessage");

  const interval = setInterval(() => {
    progress += 15;

    progressBar.style.width = progress + "%";

    if (step < messages.length) {
      message.textContent = messages[step];
      step++;
    }

    if (progress >= 100) {
      clearInterval(interval);

      document.getElementById("loadingScreen").style.display = "none";

      document.getElementById("successScreen").style.display = "flex";
    }
  }, 1200);
}

const offerBtn = document.getElementById("offerBtn");

offerBtn.addEventListener("click", () => {
  const successScreen = document.getElementById("successScreen");
  const successCard = document.querySelector(".success-card");
  const loveScreen = document.getElementById("loveScreen");

  // Animate the success card
  successCard.classList.add("fadeShrink");

  // Wait for the animation
  setTimeout(() => {
    successScreen.style.display = "none";

    // Begin rose petals first
    startEffects();
  }, 800);

  // Show the love letter
  setTimeout(() => {
    loveScreen.style.display = "flex";

    loveScreen.classList.add("unfold");
    revealLetter();
  }, 1400);
});

function revealLetter() {
  const lines = document.querySelectorAll(".line");

  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("show");
    }, index * 1400);
  });
}
