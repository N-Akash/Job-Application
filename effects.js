// ======================================================
// Romantic Effects
// ======================================================

let effectsContainer;

// Create the container only once
function createContainer() {
  if (effectsContainer) return;

  effectsContainer = document.createElement("div");
  effectsContainer.id = "effectsContainer";

  document.body.appendChild(effectsContainer);
}

// ------------------------------------------------------

function createParticle(type) {
  const particle = document.createElement("div");

  particle.classList.add("particle");
  particle.classList.add(type);

  particle.style.left = Math.random() * 100 + "vw";
  particle.style.animationDuration = 6 + Math.random() * 4 + "s";
  particle.style.animationDelay = Math.random() * 0.5 + "s";
  particle.style.fontSize = 18 + Math.random() * 18 + "px";
  particle.style.opacity = 0.7 + Math.random() * 0.3;
  particle.style.transform = `rotate(${Math.random() * 360}deg)`;

  effectsContainer.appendChild(particle);

  particle.addEventListener("animationend", () => {
    particle.remove();
  });
}

// ------------------------------------------------------

function rain(type, count, delay) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      createParticle(type);
    }, i * delay);
  }
}

// ======================================================
// Main Reveal
// ======================================================

function startEffects() {
  createContainer();

  // Rose petals first
  rain("rose", 90, 70);

  // Sparkles shortly after
  setTimeout(() => {
    rain("sparkle", 50, 60);
  }, 400);

  // Hearts
  setTimeout(() => {
    rain("heart", 45, 90);
  }, 900);
}
