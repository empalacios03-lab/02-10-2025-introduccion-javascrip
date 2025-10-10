let numeros = [1, 2, 3, 4, 5, 6];

let resultado = numeros.map(function(num) {
  if (num % 2 === 0) {
    return num * 2;
  } else {
    return num;
  }
});

console.log(resultado);

// en este ejercicio se define un arreglo con varios numeros y se utiliza el metodo map() 
// para generar un nuevo arreglo con los valores modificados. 
// dentro de map() se usa una condición que verifica si el número es par; si lo es, se multiplica por 2,
// y si no, simplemente se mantiene igual sin cambios.