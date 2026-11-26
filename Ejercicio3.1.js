// Módulo 3 — Strings
// ============================================

// --------------------------------------------
// Ejercicio 3.1 — Métodos básicos
// --------------------------------------------
console.log("--- Ejercicio 3.1: Métodos básicos ---");

let frase = "  Bienvenidos al taller de JavaScript  ";

// toUpperCase(): convierte todo el texto a mayúsculas
console.log("Mayúsculas:", frase.toUpperCase());

// toLowerCase(): convierte todo el texto a minúsculas
console.log("Minúsculas:", frase.toLowerCase());

// trim(): elimina los espacios al inicio y al final
// (trimStart() y trimEnd() eliminan solo un lado)
let fraseRecortada = frase.trim();
console.log("Sin espacios:", fraseRecortada);

// length: propiedad (sin paréntesis) que da la cantidad de caracteres
console.log("Longitud (recortada):", fraseRecortada.length); // 35
