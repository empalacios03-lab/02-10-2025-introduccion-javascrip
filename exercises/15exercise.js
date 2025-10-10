let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,

  info: function() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};

console.log(coche.info());

// en este ejercicio se define un objeto llamado coche con varias propiedades como marca, modelo y año.
// dentro del objeto se incluye un método llamado info() que usa "this" para acceder a las propiedades del mismo objeto.
// finalmente, el método retorna una cadena con la información completa del coche y se muestra con console.log().