/**
 * Keep a number within inclusive bounds. Infinite values and bounds are allowed.
 * Throws TypeError for NaN arguments and RangeError for reversed bounds.
 */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value) || Number.isNaN(min) || Number.isNaN(max)) {
    throw new TypeError("clamp: arguments must not be NaN");
  }
  if (min > max) {
    throw new RangeError("clamp: min must not exceed max");
  }

  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
