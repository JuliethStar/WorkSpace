// Ejercicio 3.3 — Búsqueda en strings
// --------------------------------------------
console.log("\n--- Ejercicio 3.3: Búsqueda en strings ---");

let email = "usuario@dominio.com";

// includes(): devuelve true/false si encuentra el texto
console.log("¿Incluye '@'?", email.includes("@"));            // true

// indexOf(): devuelve la posición donde empieza el texto (o -1 si no existe)
console.log("Índice de 'dominio':", email.indexOf("dominio")); // 8

// endsWith(): devuelve true/false si el string termina con ese texto
console.log("¿Termina con '.com'?", email.endsWith(".com"));   // true

// (También existe startsWith() para comprobar el inicio)