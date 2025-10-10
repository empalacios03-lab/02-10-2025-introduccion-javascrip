let nombres = ["ana", "luis", "pedro", "sol", "andres"];

let resultado = nombres.filter(function(nombre) {
  return nombre.length > 4 && nombre.includes("a");
});

console.log(resultado);

// aca utilizamos el método filter() para crear un nuevo arreglo con los nombres que cumplan dos condiciones:
// que tengan mas de 4 letras y que además contengan la letra "a".
// de esta forma, solo se guardan en el nuevo arreglo los nombres que cumplan ambas reglas.