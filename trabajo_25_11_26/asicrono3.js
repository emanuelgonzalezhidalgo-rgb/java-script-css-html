// promesas
//una promea puede tener tres estados;
// pediente: la operacion aun no se ha completado
// cumplida: la operacion se completo con exito
// rechazada: la operacion fallo

//crear una nueva promesa
let mipromesa = new Promise((resolve, reject) => {
    setTimeout(function() {
        let error = false;
        if (!error) {
            resolve("Operación completada con éxito");
        } else {
            reject("hubo un error en la operación");
        }
    }, 3000);
});

mipromesa
    .then(function(mensaje) {
        console.log(mensaje);
    })
    .catch(function(error){
        console.error(error);
    });