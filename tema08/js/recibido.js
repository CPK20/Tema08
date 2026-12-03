/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));


// Seleccionamos los elementos de la página

const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");

// Mostramos la consulta de la URL

consulta.textContent = location.search || "(nada)";

// Recorremos los datos recibidos

for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const nombreCampo = document.createElement("th");
  const valorCampo = document.createElement("td");

  nombreCampo.textContent = campo;
  valorCampo.textContent = valor;

  fila.appendChild(nombreCampo);
  fila.appendChild(valorCampo);
  datos.appendChild(fila);

  console.log(campo, valor);
}

// Avisamos si no hemos recibido datos 

if (parametros.size === 0) {
  consulta.textContent = "(nada). No se han recibido datos.";
  console.log("No se han recibido datos");
}
