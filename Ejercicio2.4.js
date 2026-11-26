// Ejercicio 2.4 — Incremento y decremento
// --------------------------------------------
console.log("\n--- Ejercicio 2.4: Incremento y decremento ---");

let contador = 10;

// POSTFIJO (contador++): primero DEVUELVE el valor actual y DESPUÉS incrementa.
console.log("contador++ :", contador++);   // imprime 10 (valor anterior)
console.log("contador ahora vale:", contador); // 11

// PREFIJO (++contador): primero INCREMENTA y DESPUÉS devuelve el valor.
console.log("++contador :", ++contador);   // imprime 12 (valor ya incrementado)
console.log("contador ahora vale:", contador); // 12

// POSTFIJO (contador--): devuelve el valor actual y después decrementa.
console.log("contador-- :", contador--);   // imprime 12
console.log("contador ahora vale:", contador); // 11

// PREFIJO (--contador): primero decrementa y luego devuelve el valor.
console.log("--contador :", --contador);   // imprime 10
console.log("contador ahora vale:", contador); // 10

// En resumen: el valor final de la variable es el mismo en ambos casos,
// la diferencia está en QUÉ valor devuelve la expresión en ese momento.
