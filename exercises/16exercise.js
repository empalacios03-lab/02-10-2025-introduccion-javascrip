let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020
};

let { marca, año } = coche;

console.log(marca); 
console.log(año);   

// se reutiliza el objeto coche del ejercicio anterior,
// y con destructuring para obtener directamente las propiedades marca y año.
// esto permite guardar esos valores en variables individuales sin necesidad de acceder al objeto con puntos.