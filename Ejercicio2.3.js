// Ejercicio 2.3 — Lógicos
// --------------------------------------------
console.log("\n--- Ejercicio 2.3: Lógicos ---");

let esMayorDeEdad = true;
let tieneDocumento = false;
let esColombia = true;

// && (AND): true solo si AMBAS condiciones son true
console.log("esMayorDeEdad && tieneDocumento:", esMayorDeEdad && tieneDocumento); // false

// || (OR): true si AL MENOS UNA condición es true
console.log("esMayorDeEdad || esColombia:", esMayorDeEdad || esColombia);         // true

// ! (NOT): invierte el valor booleano
console.log("!tieneDocumento:", !tieneDocumento);      