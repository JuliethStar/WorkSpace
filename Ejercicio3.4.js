// Ejercicio 3.4 — Extracción y reemplazo
// --------------------------------------------
console.log("\n--- Ejercicio 3.4: Extracción y reemplazo ---");

let texto = "JavaScript es difícil";

// slice(inicio, fin): extrae desde 'inicio' hasta 'fin' (sin incluirlo).
// "JavaScript es " tiene 14 caracteres, así que "difícil" empieza en el 14.
// Con un solo argumento, extrae hasta el final.
let palabra = texto.slice(14);
console.log("Palabra extraída:", palabra); // "difícil"

// replace(buscar, nuevo): reemplaza la primera coincidencia.
// Devuelve un string nuevo; el original NO cambia (los strings son inmutables).
let textoNuevo = texto.replace("difícil", "poderoso");
console.log("Reemplazo:", textoNuevo); // "JavaScript es poderoso"