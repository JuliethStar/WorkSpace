// Ejercicio 2.2 — Comparación
// --------------------------------------------
console.log("\n--- Ejercicio 2.2: Comparación ---");

let x = 10;
let y = 7;

console.log("x == y:", x == y);     // false (igualdad con conversión de tipos)
console.log("x === y:", x === y);   // false (igualdad estricta)
console.log("x != y:", x != y);     // true  (desigualdad con conversión de tipos)
console.log("x !== y:", x !== y);   // true  (desigualdad estricta)
console.log("x > y:", x > y);       // true
console.log("x < y:", x < y);       // false
console.log("x >= y:", x >= y);     // true
console.log("x <= y:", x <= y);     // false

// Comparación entre número y string
console.log("5 == '5':", 5 == "5");     // true
console.log("5 === '5':", 5 === "5");   // false

// DIFERENCIA:
// `==` (igualdad débil) convierte los valores al mismo tipo antes de
// comparar. Por eso el string "5" se convierte al número 5 y da true.
// `===` (igualdad estricta) NO convierte tipos: compara valor Y tipo.
// Como 5 es number y "5" es string, da false.
// Buena práctica: usar siempre === y !== para evitar resultados inesperados.