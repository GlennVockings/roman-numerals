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
  if (int >= 4000 || int <= 0)
    throw new RangeError("Number must be between 1 and 3999");

  return numeralToString(int);
}

function numeralToString(int, str = "") {
  for (let i = 0; i < dictionary.length; i++) {
    if (int >= dictionary[i][0]) {
      int -= dictionary[i][0];
      str += dictionary[i][1];

      if (int > 0) return numeralToString(int, str);
    }
  }

  return str;
}

export default romanNumeralGenerator;
