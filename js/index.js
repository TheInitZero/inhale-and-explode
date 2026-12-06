import * as Particle from './particle.js';
import * as Popcircle from './popcircle.js';

/** @type {HTMLDivElement} */
var $particleContainer = document.querySelector('[data-particle-container]');

/** @type {HTMLDivElement} */
var $popcircle = $particleContainer.querySelector('[data-popcircle]');

/** @type {HTMLButtonElement} */
var $triggerButton = $particleContainer.querySelector('[data-trigger-button]');

var intervalId = null;

/** @type {Array<HTMLDivElement>} */
var $particles = [];

function everyTick() {
  var $particle = Particle.createParticle();
  $particleContainer.append($particle);
  $particles.push($particle);
  Particle.controlPopulation($particles, $particleContainer);
}

/**
 * @param {Array<HTMLDivElement>} $particles
 * @returns {[]}
 */
function initializeCleanup($particles) {
  const CLEANUP_AFTER = 5000;
  var clone = [...$particles];

  function removeNode($particle) {
    $particle.remove();
  }

  function cleanup() {
    clone.forEach(removeNode);
  }

  setTimeout(cleanup, CLEANUP_AFTER);
  return [];
}

function onMouseDown() {
  const INTERVAL_DURATION = 50;
  intervalId = setInterval(everyTick, INTERVAL_DURATION);
  Popcircle.reset($popcircle);
}

function onMouseUp() {
  clearInterval(intervalId);
  Popcircle.pop($popcircle, $particles.length);
  Particle.explode($particles);
  $particles = initializeCleanup($particles);
}

$triggerButton.addEventListener('mousedown', onMouseDown);
$triggerButton.addEventListener('mouseup', onMouseUp);
