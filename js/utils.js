/**
 * @param {number} min
 * @param {number} max
 * @param {boolean} [shouldReturnFloat=false]
 * @returns {number}
 */
export function random(min, max, shouldReturnFloat = false) {
  if (min > max) {
    throw new Error(
      `Invalid arguments. max=${max} should be greater than or equal to min=${min}.`
    );
  }

  if (min == max) return min;
  var diff = max - min;
  var addition = diff * Math.random();
  var result = min + addition;

  if (shouldReturnFloat) {
    // Round upto 2 decimal places
    return Math.round(result * 100) / 100;
  }

  return Math.round(result);
}

/**
 * @param {number} value
 * @param {number} currentScaleMin
 * @param {number} currentScaleMax
 * @param {number} [newScaleMin=0]
 * @param {number} [newScaleMax=1]
 * @returns {number}
 */
export function interpolate(
  value,
  currentScaleMin,
  currentScaleMax,
  newScaleMin = 0,
  newScaleMax = 1
) {
  var standardNormalization =
    (value - currentScaleMin) / (currentScaleMax - currentScaleMin);

  return (newScaleMax - newScaleMin) * standardNormalization + newScaleMin;
}

/**
 * @param {number} angle
 * @param {number} distance
 * @returns {[number, number]}
 */
export function convertPolarToCartesian(angle, distance) {
  var angleInRadians = convertDegreesToRadians(angle);
  var x = Math.cos(angleInRadians) * distance;
  var y = Math.sin(angleInRadians) * distance;
  return [x, y];
}

/**
 * @param {number} angle
 * @returns {number}
 */
function convertDegreesToRadians(angle) {
  return (angle * Math.PI) / 180;
}
