const contar = (texto) => {
  let contador = 0; 
  let vocales = "aeiouAEIOU"; 

  for (let letra of texto) {
    if (vocales.includes(letra)) {
      contador = contador + 1;
    }
  }

  return contador;
};

console.log(contar("programacion"));

// en este ejercicio se utiliza una función flecha para contar cuantas vocales hay en una palabra o frase.
// se recorre cada letra del texto con un ciclo y se verifica si está dentro de la lista de vocales con includes().
// cada vez que se encuentra una, se incrementa el contador y al final se retorna la cantidad total de vocales encontradas.