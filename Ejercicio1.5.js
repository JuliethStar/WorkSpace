// Declaramos una variable fuera del bloque
let x = 10;

// Creamos un bloque
{
    // Declaramos una variable dentro del bloque
    let y = 20;

    console.log("Dentro del bloque, x:", x);
    console.log("Dentro del bloque, y:", y);
}

// Intentamos imprimir las variables fuera del bloque
console.log("Fuera del bloque, x:", x);

// console.log("Fuera del bloque, y:", y);
// Esto produce un error porque y fue declarada dentro del bloque.