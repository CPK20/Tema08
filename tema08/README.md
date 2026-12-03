# Tarea 8 · Formulario de inscripción

**Autor:** Carlos Posadas Kalman · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 8.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema08`.
> 2. Esta vez el formulario lo maquetas tú: `index.html` solo trae el primer campo, «nombre», como modelo. Los `id` que usa el JavaScript están en el enunciado.
> 3. `js/app.js` trae `mostrarError()` hecha y el resto con `TODO`; `js/recibido.js`, la lectura de un dato como modelo.
> 4. Flechas en los callbacks y, dentro de ellos, `e.target` en vez de `this`. Nada de `alert()`.
> 5. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 6. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

[Una o dos líneas: qué hay en esta carpeta y cómo se ve. Por ejemplo: abrir la carpeta en VS Code, pulsar **Go Live** y probar el formulario con la consola abierta (F12).]

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="Formulario vacío" width="600">

En esta captura se muestra el formulario inicial con mi nombre en la barra de navegación, los dos fieldset y la tarjeta lateral del resumen.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="Validación HTML5" width="600">

Al intentar enviar el formulario vacío, el navegador muestra el mensaje «Completa este campo». Al eliminar el atributo required desde el inspector, pude enviar el nombre vacío. Esto demuestra que también es necesario validar los datos en el servidor.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="Datos recibidos mediante GET" width="600">

Los datos se envían mediante GET y aparecen en la URL. Utilizo URLSearchParams para mostrarlos en una tabla. El segundo correo no aparece porque no tiene name. No enviaría contraseñas mediante GET porque quedarían visibles en la URL y en el historial.

### d) Ejercicio 4: los errores, junto a cada campo

<img src="capturas/d-ej4-errores.png" alt="Validación con JavaScript" width="600">

Los errores aparecen debajo de los campos mediante Bootstrap. Utilizo validity para distinguir los campos vacíos, los formatos incorrectos, las longitudes insuficientes y los valores que incumplen los límites o patrones.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="Eventos y resumen del formulario" width="600">

El contador de caracteres y el nivel de JavaScript se actualizan mediante el evento input. También se comprueba que los correos coincidan y se muestran los datos del formulario mediante FormData.


## Reflexión

La validación con JavaScript permite personalizar los mensajes de error. También permite mostrar varios errores a la vez, los eventos permiten comprobar los campos mientras el usuario escribe. Sin embargo, la validación del cliente puede manipularse desde el navegador. por eso es necesario volver a validar los datos en el servidor.

## Fuentes

- [Título de la página](https://enlace-a-la-fuente)

## Uso de IA

[Si has usado IA: qué herramienta, para qué y qué hiciste después con su respuesta. Si no la has usado, borra este apartado.]
