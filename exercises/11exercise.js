function puedeVotar(edad) {
  if (edad >= 18) {
    return true;
  } else {
    return false;
  }
}

console.log(puedeVotar(25)); 
console.log(puedeVotar(12));

// en esta funcion se evalua la edad que se recibe como parametro,
// si es mayor o igual a 18 devuelve true, indicando que la persona puede votar,
// y si es menor devuelve false.