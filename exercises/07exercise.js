let notas = [3.8, 4.0, 2.2, 3.7, 4.2];

let total = 0;

for (let i = 0; i < notas.length; i++) {
  total += notas[i];
}

let promedio = total / notas.length;

console.log("El promedio final de las notas es: " + promedio);

// en este ejercicio inicio con un arreglo que tiene 5 notas diferentes,
// luego utilizo un ciclo for para recorrer cada valor y sumarlos poco a poco,
// al final divido la suma total entre la cantidad de notas (notas.length) para obtener el promedio.