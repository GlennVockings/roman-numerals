const dictionary = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

function romanNumeralGenerator(int) {
  if (!Number.isInteger(int) || int >= 4000 || int <= 0)
    throw new RangeError("Must be a whole number between 1 and 3999");

  let romanNumeral = "";
  let remaining = int;

  for (let i = 0; i < dictionary.length; i++) {
    if (remaining >= dictionary[i][0]) {
      const copy = Math.floor(remaining / dictionary[i][0]);
      romanNumeral += dictionary[i][1].repeat(copy);
      remaining -= copy * dictionary[i][0];
    }
    if (remaining <= 0) break;
  }

  return romanNumeral;
}

export default romanNumeralGenerator;
