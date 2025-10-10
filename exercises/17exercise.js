let personas = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 30 },
  { nombre: "Pedro", edad: 35 },
  { nombre: "Sofía", edad: 28 }
];

let Mayor = null;

for (let i = 0; i < personas.length; i++) {
  if (personas[i].edad > 30) {
    Mayor = personas[i];
    break; 
  }
}

console.log(Mayor);

// en este ejercicio se define un arreglo de objetos, donde cada objeto representa una persona con su nombre y edad.
// se declara una variable vacía para guardar la primera persona que tenga más de 30 años.
// luego, se recorre el arreglo con un ciclo for y cuando se encuentra una persona que cumple la condición,
// se guarda en la variable y se detiene el ciclo con la instrucción break