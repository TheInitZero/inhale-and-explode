import * as utils from './utils.js';

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setTranslateXY($particle) {
  var angle = utils.random(0, 359);
  var displacement = utils.random(72, 240);
  var [translateX, translateY] = utils.convertPolarToCartesian(
    angle,
    displacement
  );
  $particle.style.setProperty('--particle-translate-x', `${translateX}px`);
  $particle.style.setProperty('--particle-translate-y', `${translateY}px`);
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setSize($particle) {
  var size = utils.random(10, 25);
  $particle.style.setProperty('--particle-size', `${size}px`);
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setTwinkleMinOpacity($particle) {
  var twinkleMinOpacity = utils.random(0.25, 0.5, true);
  $particle.style.setProperty('--twinkle-min-opacity', twinkleMinOpacity);
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setBackgroundColor($particle) {
  var h = utils.random(0, 359);
  var s = 100;
  var l = utils.random(85, 100);
  var backgroundColor = `hsl(${h} ${s} ${l})`;
  $particle.style.setProperty('--particle-background-color', backgroundColor);
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setFadeFromTransparentDuration($particle) {
  var duration = 300;
  $particle.style.setProperty(
    '--particle-fade-from-transparent-duration',
    `${duration}ms`
  );
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function setMoveToOriginDuration($particle) {
  var duration = 750;
  $particle.style.setProperty(
    '--particle-move-to-origin-duration',
    `${duration}ms`
  );
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function configureDisperseFromOriginAnimation($particle) {
  var duration = 300;
  var delay = utils.random(0, 150);
  $particle.style.setProperty(
    '--particle-disperse-from-origin-duration',
    `${duration}ms`
  );
  $particle.style.setProperty(
    '--particle-disperse-from-origin-delay',
    `${delay}ms`
  );
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function configureTwinkleAnimation($particle) {
  var duration = utils.random(200, 400);
  var delay = utils.random(0, 300);
  $particle.style.setProperty('--particle-twinkle-duration', `${duration}ms`);
  $particle.style.setProperty('--particle-twinkle-delay', `${delay}ms`);
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function configureFadeToTransparentAnimation($particle) {
  var duration = utils.random(300, 600);
  var delay = utils.random(1000, 2000);
  $particle.style.setProperty(
    '--particle-fade-to-transparent-duration',
    `${duration}ms`
  );
  $particle.style.setProperty(
    '--particle-fade-to-transparent-delay',
    `${delay}ms`
  );
  return $particle;
}

/**
 * @param {HTMLDivElement} $particle
 * @returns {HTMLDivElement}
 */
function addDisperseClass($particle) {
  const CLASS = '-disperse';
  $particle.classList.add(CLASS);
  return $particle;
}

/**
 * @returns {HTMLDivElement}
 */
export function createParticle() {
  var $particle = document.createElement('div');
  $particle.classList.add('particle');
  $particle.ariaHidden = 'true';
  setTranslateXY($particle);
  setSize($particle);
  setTwinkleMinOpacity($particle);
  setBackgroundColor($particle);
  setFadeFromTransparentDuration($particle);
  setMoveToOriginDuration($particle);
  configureDisperseFromOriginAnimation($particle);
  configureTwinkleAnimation($particle);
  configureFadeToTransparentAnimation($particle);
  return $particle;
}

/**
 * @param {Array<HTMLDivElement>} $particles
 * @param {number} [maxParticles=200]
 * @returns {Array<HTMLDivElement>}
 */
export function explode($particles, maxParticles = 200) {
  var shouldExplode = $particles.length > 10;
  if (!shouldExplode) return;
  var hasCountExceeded = $particles.length > maxParticles;
  var $particlesToExplode = hasCountExceeded
    ? $particles.slice(0, maxParticles)
    : $particles;
  $particlesToExplode.forEach(addDisperseClass);
}

/**
 * @param {Array<HTMLDivElement>} $particles
 * @param {HTMLDivElement} $particleContainer
 * @param {number} [maxParticles=200]
 * @returns {[Array<HTMLDivElement>, HTMLDivElement]}
 */
export function controlPopulation(
  $particles,
  $particleContainer,
  maxParticles = 200
) {
  var populationExceeded = $particles.length > maxParticles;
  if (!populationExceeded) return [$particles, $particleContainer];
  $particleContainer.removeChild($particles.shift());
  return [$particles, $particleContainer];
}
