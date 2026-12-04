/* Eventos
los eventos mas comunes son: click, mouseover, mouseout, keydown, keyup, load, submit, change, focus, blur

los elemnts don acciones que ocurren en el navegador y que podemos capturar para ejecutar una funcion, como hacer
click en un boton, pasar el mouse por encima de un elemento, presionar una tecla, etc.


*/

// Agrgar un evento escuchar al presionar un boton
let boton = document.getElementById("boton1");
boton.addEventListener("click", function(){
    alert("¡haz hecho click en el boton!");   
}); 

let botonA = document.getElementById("boton2");
function mostrarmensaje() {
    alert("¡haz hecho click en el boton A!");   
}
botonA.addEventListener("click", mostrarmensaje);

//Se AGREGAN UN EVENTO ESCUCHAR AL PASAR EL MAUSE SOBRE EL TITUL CON ID "TITULO"
let pasarEncima = document.getElementById("titulo");
function mostrarEncima() {
    alert("¡haz pasado el mouse por encima del titulo!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);
