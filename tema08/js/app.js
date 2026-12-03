/*
  Tarea 8 · DWEC · Carlos Posadas Kalman
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  
  if (campo.type === "radio") {
    const grupo = form.querySelector(`[name="${campo.name}"]`);

    grupo.forEach((radio) => {
      radio.classList.remove("is-invalid");
    });

  } else {
    campo.classList.remove("is-invalid");
  }

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");

  aviso.textContent = "";
  aviso.classList.remove("d-block");

}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Introduce tu correo electronico",
  email2: "Repite tu correo electronico",
  nacimiento: "Introduce tu fecha de nacimiento",
  modalidad: "Selecciona una modalidad",
  taller: "Selecciona un taller",
  condiciones: "Tienes que aceptar las condiciones para poder inscribirte."
  };

function mensajeDe(campo) {
  
  const validez = campo.validity;

  if (validez.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }

  if (validez.typeMismatch) {
    return "Introduce un correo electrónico válido.";
  }

   if (validez.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }

  if (validez.patternMismatch || validez.rangeUnderflow || validez.rangeOverflow) {
    return campo.title;
  }

  if (validez.customError) {
    return campo.validationMessage;
  }

  return "Revisa este campo.";

}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================


form.addEventListener("submit", (e) => {
  e.preventDefault();

  comprobarCorreos();

  console.log("Comprobando el formulario");

  const campos = e.target.querySelectorAll("input, select, textarea");

  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity() === true) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));

      console.log("Campo incorrecto:", campo.id);

      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    primerError.focus();

    console.log("El formulario contiene errores");

    return;
  }

  console.log("Formulario correcto. Enviando datos");

  e.target.submit();
});



// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// TODO: el contador de la textarea: con el evento "input" de #comentarios, escribe en #contador
//       cuántos caracteres lleva (value.length).

const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

comentarios.addEventListener("input", (e) => {
  contador.textContent = `${e.target.value.length} de 200 caracteres`;
});


// TODO: el nivel: con el evento "input" de #nivel, escribe su valor en #valorNivel.

 
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

nivel.addEventListener("input", (e) => {
  valorNivel.textContent = e.target.value;
});
 

// TODO: comprobarCorreos(): si #email2 no está vacío y no coincide con #email, ponle un error propio con
//       setCustomValidity("Los dos correos no coinciden."); si coincide, quítaselo con setCustomValidity("").
//       Llámala en el evento "input" de los dos correos y también al empezar la validación del submit.


const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

function comprobarCorreos() {
  if (email2.value !== "" && email.value !== email2.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

function actualizarErrorCorreos() {
  comprobarCorreos();

  if (email2.validity.customError) {
    mostrarError(email2, mensajeDe(email2));
  } else if (email2.checkValidity()) {
    quitarError(email2);
  } else if (email2.classList.contains("is-invalid")) {
    mostrarError(email2, mensajeDe(email2));
  }
}

email.addEventListener("input", () => {
  actualizarErrorCorreos();
});

email2.addEventListener("input", () => {
  actualizarErrorCorreos();
});


// TODO: que el error desaparezca en cuanto se corrige: a cada campo, un "input" que llame a quitarError()
//       si campo.checkValidity() ya es true.


form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", (e) => {
    if (e.target.checkValidity() === true) {
      quitarError(e.target);
    }
  });
});


// TODO: con el evento "reset" del formulario, quita los errores y vuelve a poner el contador a 0 y el nivel a 5.


form.addEventListener("reset", () => {
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    quitarError(campo);
  });

  email2.setCustomValidity("");

  contador.textContent = "0 de 200 caracteres";
  valorNivel.textContent = "5";

  console.log("Formulario borrado");
});



// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// TODO: con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».


const verResumen = document.querySelector("#verResumen");
const resumen = document.querySelector("#resumen");
const avisoResumen = document.querySelector("#avisoResumen");

verResumen.addEventListener("click", () => {
  const datos = new FormData(form);

  resumen.textContent = "";

  let cantidad = 0;

  for (const [campo, valor] of datos) {
    const elemento = document.createElement("li");

    elemento.classList.add("list-group-item");

    elemento.textContent = `${campo}: ${valor || "(vacío)"}`;

    resumen.appendChild(elemento);

    cantidad++;
  }

  avisoResumen.textContent = `${cantidad} datos. Repite el correo no sale porque no tiene name, y las condiciones solo salen si están marcadas.`;

  console.log("Resumen generado:", cantidad, "datos");
});

