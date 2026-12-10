// funcion "avanzafila" que simula elavance de una fila de espera
function avanzarfila(callback0){

    //"sitTimeout" simula un retraso de 3 segundos antes de ejecutar la funcion de calback

    setTimeout(function(){
        console.log("avanzando fila");// imprime el mesnsaje del uusario
        callback0();// se ejecuta la funcion callback proporcionada despues del retraso
    }, 3000);
} 

//funcion llmada

function llamada(){
    console.log("llamada")
}

console.log ("toma tu turno ");

avanzarfila(llamada);

console.log("comprastes un cafe"); // imprime el mensaje indicado que se ha compradoun cafe

