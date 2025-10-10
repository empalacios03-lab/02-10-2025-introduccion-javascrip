function saludar(nombre = "Visitante") {
  console.log("Hola, " + nombre);
}
saludar();
saludar("Ana");

// en este ejercicio se crea una funcion con un parametro que tiene un valor por defecto,
// esto permite que si no se proporciona ningun nombre, el mensaje muestre "Hola, Visitante".
// si en cambio se pasa un nombre al llamar la funcion, el saludo se personaliza usando ese valor.