import * as utils from './utils.js';

const CLASS = '-pop';

/**
 * @param {HTMLDivElement} $popcircle
 * @param {number} particlesCount
 * @param {number} [maxParticles=200]
 * @returns {HTMLDivElement}
 */
function setScale($popcircle, particlesCount, maxParticles = 200) {
  var minParticles = 0;
  var minScale = 0;
  var maxScale = 30;
  var scale = utils.interpolate(
    particlesCount > maxParticles ? maxParticles : particlesCount,
    minParticles,
    maxParticles,
    minScale,
    maxScale
  );
  $popcircle.style.setProperty('--popcircle-scale', scale);
  return $popcircle;
}

/**
 * @param {HTMLDivElement} $popcircle
 * @param {number} particlesCount
 * @returns {HTMLDivElement}
 */
export function pop($popcircle, particlesCount) {
  $popcircle.classList.add(CLASS);
  setScale($popcircle, particlesCount);
  return $popcircle;
}

/**
 * @param {HTMLDivElement} $popcircle
 * @returns {HTMLDivElement}
 */
export function reset($popcircle) {
  $popcircle.classList.remove(CLASS);
  $popcircle.style.setProperty('--popcircle-scale', 0);
  return $popcircle;
}
