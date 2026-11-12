// Declaramos la variable precio como string
let precio = "350";

console.log("Precio original:", precio);
// Convertimos el string a número
let precioNumero = Number(precio);

console.log("Precio convertido a número:", precioNumero);
// Sumamos 100
precioNumero = precioNumero + 100;
console.log("Resultado de la suma:", precioNumero);

// Convertimos el resultado a string
let precioString = String(precioNumero);
console.log("Resultado convertido a string:", precioString);

// Concatenamos con el texto
let resultado = precioString + " pesos colombianos";
console.log("Resultado final:", resultado);
