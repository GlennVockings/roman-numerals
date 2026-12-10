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
  if (int >= 4000)
    throw new RangeError({ message: "Number must be below 4000" });

  let romanNumerals = "";

  const res = modulo(int);

  for (let i = 0; i < res.length; i++) {
    romanNumerals += numeralToString(res[i]);
  }

  return romanNumerals;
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

function modulo(int, res = [], factor = 1) {
  if (int) {
    const val = (int % 10) * factor;
    res.unshift(val);
    return modulo(Math.floor(int / 10), res, factor * 10);
  }
  return res;
}

export default romanNumeralGenerator;
