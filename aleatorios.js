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


}



