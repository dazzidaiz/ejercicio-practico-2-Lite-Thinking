const values = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };

function romanToArabic(roman) {
  if (typeof roman !== "string" || roman.trim() === "") {
    throw new Error("Entrada inválida");
  }

  roman = roman.toUpperCase();
  let total = 0;

  for (let i = 0; i < roman.length; i++) {
    const current = values[roman[i]];
    const next = values[roman[i + 1]];
    if (!current) throw new Error("Símbolo romano inválido");

    if (next && current < next) total -= current;
    else total += current;
  }
  return total;
}

module.exports = { romanToArabic };


