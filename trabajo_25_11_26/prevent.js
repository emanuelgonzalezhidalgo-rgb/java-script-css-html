/* 
Target prevent default

event.target
event.preventDefault()
event.currentTarget
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
    alert(event.target);
    // event.target: es el elemnt que disparo el evento, en este caso el botom
}
boton.addEventListener("click", mostrarMensaje);
//El mendaje de alerta mostrara el elemto que disparo el evento, en este caso el boton
// el mensaje mostrara algo como  algo como [ object HTMLButtonElement]

let div = document.getElementById("divBtn2");
function readMenssage(e) {
    alert(e.currentTarget); //utiliza el parametro para encender a currentTarget
}
div.addEventListener("click", readMenssage);
//el medanje de alerta se mostrar el elemto al que se le asigno el evento, en este caso el div
//el mensaje mostrara algo como [ object HTMLDivElement]

let enlace = document.getElementById("link");
function blocklink(event){
    event.preventDefault();
    //evita que se ejecute la accion predeterminado del elace, que es redirigir a google
    alert("El enlace ha sdi bloqueada. No se redigiria a googlr");
}
enlace.addEventListener("click", blocklink);
// Al dar click al enlace, se mostrara un mensaje de alerta indicando que el enlace ha sido vbloqueado y no se redigira a googlr.