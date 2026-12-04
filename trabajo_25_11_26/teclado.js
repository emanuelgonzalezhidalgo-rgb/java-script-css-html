/* 
Eventos del Teclado: Keypress, Keyup, Keydown
Cada tecla tiene asignado un código ASCII, el cual es un número que representa a cada tecla
*/ 

let texto1 = document.getElementById("mitexto");

function verNumero(event){
    if(event.keyCode < 48 || event.keyCode > 57){
        // Propiedad obsoleta, no se recomienda su uso, pero funciona en todos los navegadores,
        event.preventDefault();
    };
};

texto1.addEventListener("keydown", verNumero);

// El carácter es un número pero es imprimible, se previene su entrada con preventDefault().
let numeros = document.getElementById("mynumber");
function verificarNumero(event){
    const regex = /^[0-9]$/;
    if(!regex.test(event.key) && event.key.length === 1){
        event.preventDefault();
    }
};

numeros.addEventListener("keydown", verificarNumero);

// Función validar campos numéricos, permita borrar y mover el cursor con las flechas..
let documentoNUIP = document.getElementById("identificacion");
function validarNUIP(event){
    const teclasPermitidas = ["Backspace", "Delete", "Arrowleft", "ArrowRight", "Tab"];
    if ((event.key < '0' || event.key > '9') && !teclasPermitidas.includes(event.key)) {
        event.preventDefault();
    }
}
documentoNUIP.addEventListener("keydown", validarNUIP);

// Función para verificar las teclas que oprimió el usuario.

documentoNUIP.addEventListener("keyup", function(event){
    console.log("Tecla oprimida: ", event.target.value);
// Con esto se obtiene el valor del input en el momento que se suelta la tecla, es decir, después de que se oprime se suelta.
});

documentoNUIP.addEventListener("keypress", function(event){
    console.log("Carácter ingresado por el usuario: ", event.key);
// Con esto se obtiene el carácter que se ingresó en el input, es decir, después de que se oprime se suelta.
});

// Funciones para capturar las teclas pulsadas por el usuario.
let textArea = document.getElementById("catchKey");
let textUser = "";
let readOnlyArea = document.getElementById("readKey");

function validarTexto(event){
const regex = /^[a-zA-Z\s]$/; // Letras Mayúsculas, minúsculas y espacios.
const teclasPermitidas = ["Backspace", "Delete", "Arrowleft", "ArrowRight", "Tab", "Enter"];

// Bloquear la entrada de caracteres que no sean letras, espacios o teclas permitidas
if (!regex.text(event.key) && !teclasPermitidas.includes(event.key)) {
    event.preventDefault();
    }
}

// Escuchar el evento keydown para capturar las teclas pulsadas
textArea.addEventListener("keydown", validarTexto),

textArea.addEventListener("keyup", function(event){
    textUser = event.target.value; // Almacenar las entradas de teclas del usuario.
    console.log("Texto ingresado por el usuario: ", event.target.value);
    readOnlyArea.value = textUser; // Mostrar el texto ingresado en el área de solo lectura.
});

// Mostrar la tecla presionada en tiempo real
textArea.addEventListener("keypress", function(event){
    console.log("Caracter ingresado por el usuario", event.key);
});