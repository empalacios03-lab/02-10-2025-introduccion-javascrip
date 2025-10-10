const nombres = ["ana", "luis", "pedro"];

const Mayus = nombres.map(function(nombre) {
  return nombre.toUpperCase(); 
});

console.log(Mayus); 

// se usa map() para recorrer el arreglo y convertir cada nombre a mayusculas con toUpperCase().