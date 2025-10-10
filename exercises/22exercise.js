const palabras = ["sol", "montaña", "mar", "cielo"];

const largas = palabras.filter(function(palabra) {
  return palabra.length > 4;
});

console.log(largas); 

// se usa filter() para crear un nuevo arreglo con las palabras que tienen mas de 4 letras.