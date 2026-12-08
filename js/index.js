import * as Utils from "./utils.js";

const MAX_PARTICLE_COUNT = 200;

/**
 * @param {HTMLDivElement} $popcircle
 */
function initPopcircle($popcircle) {
  const className = "-pop";

  $popcircle.addEventListener("POPCIRCLE.POP", function (event) {
    let particleCount = event.detail.particleCount;

    if (particleCount > MAX_PARTICLE_COUNT) {
      particleCount = MAX_PARTICLE_COUNT;
    }

    const scale = Utils.interpolate(particleCount, 0, 200, 0, 30);

    $popcircle.style.setProperty("--popcircle-scale", scale);
    $popcircle.classList.add(className);
  });

  $popcircle.addEventListener("POPCIRCLE.RESET", function () {
    $popcircle.style.setProperty("--popcircle-scale", 0);
    $popcircle.classList.remove(className);
  });
}

/**
 * @param {HTMLButtonElement} $triggerButton
 */
function initTriggerButton($triggerButton) {
  $triggerButton.addEventListener("pointerdown", function () {
    $triggerButton.dispatchEvent(
      new CustomEvent("TRIGGER.PRESS", { bubbles: true }),
    );
  });

  $triggerButton.addEventListener("pointerup", function () {
    $triggerButton.dispatchEvent(
      new CustomEvent("TRIGGER.RELEASE", { bubbles: true }),
    );
  });
}

/**
 * @param {HTMLDivElement} $particleContainer
 */
function init($particleContainer) {
  let state = { intervalId: null };

  let $popcircle = $particleContainer.querySelector("[data-popcircle]");
  let $triggerButton = $particleContainer.querySelector(
    "[data-trigger-button]",
  );

  /**
   * @returns {number}
   */
  function getParticleCount() {
    return $particleContainer.querySelectorAll("[data-particle]").length;
  }

  $particleContainer.addEventListener("PARTICLE.ADD", function () {
    if (getParticleCount() >= MAX_PARTICLE_COUNT) {
      $particleContainer.querySelector("[data-particle]").remove();
    }

    let $particle = document.createElement("div");

    $particle.dataset.particle = "";
    $particle.classList.add("particle");

    const angle = Utils.random(0, 359);
    const distance = Utils.random(72, 240);

    const [translateX, translateY] = Utils.convertPolarToCartesian(
      angle,
      distance,
    );

    $particle.style.setProperty("--particle-translate-x", `${translateX}px`);
    $particle.style.setProperty("--particle-translate-y", `${translateY}px`);

    const size = Utils.random(10, 25);

    $particle.style.setProperty("--particle-size", `${size}px`);

    const twinkleMinOpacity = Utils.random(0.25, 0.5, true);

    $particle.style.setProperty("--twinkle-min-opacity", twinkleMinOpacity);

    const h = Utils.random(0, 359);
    const s = 100;
    const l = Utils.random(85, 100);
    const backgroundColor = `hsl(${h} ${s} ${l})`;

    $particle.style.setProperty("--particle-background-color", backgroundColor);

    const fadeFromTransparentDuration = 300;

    $particle.style.setProperty(
      "--particle-fade-from-transparent-duration",
      `${fadeFromTransparentDuration}ms`,
    );

    const moveToOriginDuration = 750;

    $particle.style.setProperty(
      "--particle-move-to-origin-duration",
      `${moveToOriginDuration}ms`,
    );

    const disperseFromOriginDuration = 300;

    $particle.style.setProperty(
      "--particle-disperse-from-origin-duration",
      `${disperseFromOriginDuration}ms`,
    );

    const disperseFromOriginDelay = Utils.random(0, 150);

    $particle.style.setProperty(
      "--particle-disperse-from-origin-delay",
      `${disperseFromOriginDelay}ms`,
    );

    const twinkleDuration = Utils.random(200, 400);

    $particle.style.setProperty(
      "--particle-twinkle-duration",
      `${twinkleDuration}ms`,
    );

    const twinkleDelay = Utils.random(0, 300);

    $particle.style.setProperty(
      "--particle-twinkle-delay",
      `${twinkleDelay}ms`,
    );

    const fadeToTransparentDuration = Utils.random(300, 600);

    $particle.style.setProperty(
      "--particle-fade-to-transparent-duration",
      `${fadeToTransparentDuration}ms`,
    );

    const fadeToTransparentDelay = Utils.random(1000, 2000);

    $particle.style.setProperty(
      "--particle-fade-to-transparent-delay",
      `${fadeToTransparentDelay}ms`,
    );

    $particleContainer.appendChild($particle);
  });

  $particleContainer.addEventListener("TRIGGER.PRESS", function () {
    const intervalDuration = 50;

    state.intervalId = setInterval(function () {
      $particleContainer.dispatchEvent(new CustomEvent("PARTICLE.ADD"));
    }, intervalDuration);

    $popcircle.dispatchEvent(new CustomEvent("POPCIRCLE.RESET"));
  });

  $particleContainer.addEventListener("TRIGGER.RELEASE", function () {
    clearInterval(state.intervalId);

    const particleCount = getParticleCount();

    $popcircle.dispatchEvent(
      new CustomEvent("POPCIRCLE.POP", {
        detail: { particleCount },
      }),
    );

    $particleContainer.dispatchEvent(
      new CustomEvent("PARTICLES.DISPERSE", {
        detail: { particleCount },
      }),
    );
  });

  $particleContainer.addEventListener("PARTICLES.DISPERSE", function (event) {
    const particleCount = event.detail.particleCount;
    const shouldExplode = particleCount > 10;

    let $particles = $particleContainer.querySelectorAll("[data-particle]");

    if (shouldExplode) {
      const className = "-disperse";

      $particles.forEach(function ($particle) {
        $particle.classList.add(className);
      });
    }

    const cleanupDelay = 5000;

    setTimeout(function () {
      $particleContainer.dispatchEvent(
        new CustomEvent("PARTICLES.CLEANUP", {
          detail: { $particles },
        }),
      );
    }, cleanupDelay);
  });

  $particleContainer.addEventListener("PARTICLES.CLEANUP", function (event) {
    let $particles = event.detail.$particles;

    $particles.forEach(function ($particle) {
      $particle.remove();
    });
  });

  initPopcircle($popcircle);
  initTriggerButton($triggerButton);
}

let $particleContainers = Array.from(
  document.querySelectorAll("[data-particle-container]"),
);

$particleContainers.forEach(init);
