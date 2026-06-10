function mostrarDanza(){

    let danza = document.getElementById("danza").value;
    let resultado = document.getElementById("resultado");

    if(danza === ""){
        resultado.innerHTML = "Seleccione una danza.";
    }
    else{
        resultado.innerHTML =
        "Su danza favorita es: " + danza;
    }
}