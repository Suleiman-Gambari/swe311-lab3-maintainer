function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number" || Number.isNaN(a) || Number.isNaN(b)) {
    throw new TypeError("Both arguments must be valid numbers");
  }
  return a + b;
}

module.exports = { add };
