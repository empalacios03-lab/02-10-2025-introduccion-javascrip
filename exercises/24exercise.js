const valores = [10, 20, 30, 40];

const total = valores.reduce(function(acumulador, valorActual) {
  return acumulador + valorActual;
}, 0);

console.log("Suma total:", total);

// se usa reduce() para sumar todos los elementos del arreglo, iniciando desde 0.