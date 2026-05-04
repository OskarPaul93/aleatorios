function generarNumeroAle (){
    return Math.floor(Math.random() * 100) + 1;
}

function generarAleatorios(){
    let aleatorios= [];
    let cantidad = recuperarInt ("txtCantidad");
    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20){
        alert("Debe ingresar un numero entre 5 y 20");
        return;
    }

    for (let i = 0; i < cantidad; i++){
        console.log(i);

        let numero = generarNumeroAle();
        aleatorios.push(numero);
    }

    mostrarResultados(aleatorios);
}

function mostrarResultados(arregloNumeros){
    let div = document.getElementById("divTabla");

    let tabla = "<table><tr><th>NUMERO</th></tr>";

    for (let i = 0; i < arregloNumeros.length; i++){
        tabla += "<tr><td>";
        tabla += arregloNumeros[i];
        tabla += "</td></tr>";
    }

    tabla += "</table>";

    div.innerHTML = tabla;
}


