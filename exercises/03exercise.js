let rol = "guest";

if (rol === "admin") {
  console.log("acceso total");
} else if (rol === "user") {
  console.log("acceso limitado");
} else if (rol === "guest") {
  console.log("Inicia sesión para continuar");
} else {
  console.log("Rol no valido");
}

// primero se declara una variable llamada rol, que guarda un tipo de usuario.
// Se usa el operador === para comparar tanto el valor como el tipo de dato de forma exacta.
// Cada bloque if imprime un mensaje distinto segun el rol que tenga el usuario.