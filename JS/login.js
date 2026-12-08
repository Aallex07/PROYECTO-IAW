const formulario = document.getElementById("form-acceso");
const socio = document.getElementById("socio");
const clave = document.getElementById("clave");
const errorSocio = document.getElementById("error-socio");
const errorClave = document.getElementById("error-clave");
const mensajeOk = document.getElementById("mensaje-ok");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const numero = socio.value.trim();
  const password = clave.value;
  let valido = true;

  errorSocio.textContent = "";
  errorClave.textContent = "";
  mensajeOk.hidden = true;

  if (numero === "") {
    errorSocio.textContent = "Introduce tu número de socio.";
    valido = false;
  } else if (!/^\d+$/.test(numero)) {
    errorSocio.textContent = "El número de socio solo puede contener dígitos.";
    valido = false;
  } else if (numero.length < 4 || numero.length > 8) {
    errorSocio.textContent = "El número de socio debe tener entre 4 y 8 dígitos.";
    valido = false;
  }

  if (password === "") {
    errorClave.textContent = "Introduce tu contraseña.";
    valido = false;
  } else if (password.length < 6) {
    errorClave.textContent = "La contraseña debe tener al menos 6 caracteres.";
    valido = false;
  }

  if (!valido) {
    return;
  }

  mensajeOk.hidden = false;
  mensajeOk.textContent = "Datos correctos. Bienvenido, socio " + numero + ".";
  window.location.href = "panel.html";
});
