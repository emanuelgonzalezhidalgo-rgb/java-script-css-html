//ejemplo de sincronia 
console.log("inicio del codigo sincronico");

for(let f=0; f<10; f++){
    console.log(f);
}
console.log("fin del codigo sincronico");

//ejemplo de sincronia 
console.log("inicio del codigo sincronico");

setTimeout(function(){
    for(let f=0; f<10; f++){
    console.log(f);
    }
}, 1000);
console.log("fin del codigo sincronico");

