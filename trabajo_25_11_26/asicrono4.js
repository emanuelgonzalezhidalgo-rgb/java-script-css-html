// codigo async 
async function obtenerContenido() {
    console.log("Iniciando la obtención de contenido...");

    let datosGasolina = null;
    try{
        const res = await fetch("https://www.datos.gov.co/resource/gt2j-8ykr.json");
        if (!res.ok) throw new Error(`HTTP:  ${res.status}`);
        
        datosGasolina = await res.json();
    } catch (error) {
        console.warn("Error al obtener el contenido:", error.message);
    }

    console.log ("codigo intermedio");

    let datosDollar = null;
    try{
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok)  throw new Error(`HTTP:  ${res.status}`);
        
        datosDollar = await res.json();
    } catch (error) {
        console.warn("dOLAR NO DISPONIBLE:", error.message);
    }

    console.log ("codigo FINAL"),
    console.log("Datos de gasolina:", datosGasolina);
    console.log("Datos del dólar:", datosDollar);

}

obtenerContenido();
console.log("Codigo Final del Script")