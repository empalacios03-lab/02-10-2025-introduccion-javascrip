let frutas = ["manzana", "pera", "uva"];

frutas.splice(1, 0, "naranja");

console.log(frutas);

// en este ejemplo se define un arreglo con tres frutas,
// luego utilizo el método splice() para agregar "naranja" en la posición número 1 del arreglo.
// el primer valor indica la ubicación donde se insertará el nuevo elemento y el segundo valor (0) indica que no se eliminará ningún elemento existente.
// y se imprime.