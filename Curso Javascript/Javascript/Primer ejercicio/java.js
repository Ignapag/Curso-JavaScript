nombre=prompt("ingrese su nombre:");
dinero=prompt("ingrese cantidad de dinero:");
dinero=parseInt(dinero);


helado = {
    gusto : "Dulce de leche",
    marca : "Arcor",
    tamaño : "Grande"
}

gusto = helado["gusto"];
marca=helado["marca"];
tamaño=helado["tamaño"];

frase=`el gusto del helado es: ${gusto} <br>
        la marca es: ${marca} <br>
        el tamaño es: ${tamaño}`;


if (dinero >= 0.6 && dinero < 15){
    alert("te alcanza para un helado");
    vuelto= dinero - 0.6;
    document.write("el vuelto de " + nombre + " es de " + vuelto + "<br>" + frase);
}