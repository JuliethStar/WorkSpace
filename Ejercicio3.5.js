// Ejercicio 3.5 — Split y Join
// --------------------------------------------
console.log("\n--- Ejercicio 3.5: Split y Join ---");

let csv = "manzana,pera,uva,mango,banano";

// split(separador): convierte el string en un array
let frutas = csv.split(",");
console.log("Array:", frutas); // ['manzana', 'pera', 'uva', 'mango', 'banano']

// length en un array: cantidad de elementos
console.log("Cantidad de elementos:", frutas.length); // 5

// join(separador): une los elementos del array en un string
let unido = frutas.join("-");
console.log("Unido con '-':", unido); // "manzana-pera-uva-mango-banano"