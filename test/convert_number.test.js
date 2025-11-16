const { romanToArabic } = require("../src/conver_number");

describe("Roman to Arabic Converter", () => {
  test("convierte III a 3", () => {
    expect(romanToArabic("III")).toBe(4);
  });

  test("convierte III a 3", () => {
    expect(romanToArabic("III")).toBe(3);
  });

  test("convierte IV a 4", () => {
    expect(romanToArabic("IV")).toBe(4);
  });

  test("convierte IX a 9", () => {
    expect(romanToArabic("IX")).toBe(9);
  });

  test("convierte XL a 40", () => {
    expect(romanToArabic("XL")).toBe(40);
  });

  test("convierte L a 50", () => {
    expect(romanToArabic("L")).toBe(50);
  });

  test("convierte MCMXCIV a 1994", () => {
    expect(romanToArabic("MCMXCIV")).toBe(1994);
  });

  test("convierte X a 10", () => {
  expect(romanToArabic("X")).toBe(10);
  });

  test("lanza error con símbolo inválido", () => {
  expect(() => romanToArabic("A")).toThrow("Símbolo romano inválido");
  });

  test("lanza error con símbolo inválido", () => {
  expect(() => romanToArabic("A")).toThrow("Símbolo romano inválido");
  });

  test("lanza error con entrada vacía", () => {
  expect(() => romanToArabic("")).toThrow("Entrada inválida");
  });

  test("lanza error con repetición inválida (IIII)", () => {
  expect(() => romanToArabic("IIII")).toThrow("Repetición inválida");
  });

  test("lanza error con resta inválida (IL)", () => {
  expect(() => romanToArabic("IL")).toThrow("Resta inválida");
  });

});
