// Olivar de la Sierra · Práctica UD3 · Esqueleto

var totalCarrito = 0;

// Añade un producto al carrito y actualiza el contador
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById("carrito").textContent = totalCarrito;
}

// Valida el formulario de contacto
// Muestra u oculta el error de un campo
function marcarError(campo, idError, mensaje) {
  var error = document.getElementById(idError);
  if (mensaje) {
    campo.setAttribute("aria-invalid", "true");
    error.textContent = "Error: " + mensaje;
    error.hidden = false;
  } else {
    campo.removeAttribute("aria-invalid");
    error.textContent = "";
    error.hidden = true;
  }
}

// Valida el formulario de contacto
function enviar() {
  var nombre = document.getElementById("nombre");
  var correo = document.getElementById("correo");
  var estado = document.getElementById("estado-formulario");
  var primerError = null;

  if (nombre.value.trim() === "") {
    marcarError(nombre, "error-nombre", "escribe tu nombre.");
    primerError = primerError || nombre;
  } else {
    marcarError(nombre, "error-nombre", "");
  }

  var valorCorreo = correo.value.trim();
  if (valorCorreo === "") {
    marcarError(correo, "error-correo", "escribe tu correo electrónico.");
    primerError = primerError || correo;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorCorreo)) {
    marcarError(
      correo,
      "error-correo",
      "el correo debe tener @ y un dominio, por ejemplo nombre@correo.es.",
    );
    primerError = primerError || correo;
  } else {
    marcarError(correo, "error-correo", "");
  }

  if (primerError) {
    estado.textContent =
      "El formulario tiene errores. Revisa los campos marcados.";
    primerError.focus();
    return;
  }

  estado.textContent = "Mensaje enviado correctamente.";
}
