const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(function(numero) {
  return numero === 7;
});

if (encontrado !== undefined) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}

// se usa find() para buscar el primer numero que cumpla la condicion, y muestra si se encontro o no.