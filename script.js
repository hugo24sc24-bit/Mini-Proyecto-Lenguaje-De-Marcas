/*Funcionamiento de los botones y calculadora*/

/* 1. Funcionamiento del menú*/

/*Primero buscamos el ID menuOculto y le añadimos una función*/
document.getElementById('menuOculto').addEventListener('click', function() {

/*Segundo creamos una variable llamada caja y buscamos el ID main Nav*/
    let caja = document.getElementById('mainNav');

/*Tercero alternamos esa caja ocultandola o mostrandola*/
    caja.classList.toggle('ocultar'); 
});

/* 2. Galería: Función para cambiar la imagen principal */

/*Primero creamos la función*/
function cambiarImagen(nuevaImagen) {

/*Segundo buscamos el ID imagenGrande y la cambiamos por otra nueva */
    document.getElementById('imgGrande').src = nuevaImagen;
}

/* 3. Función de la Calculadora*/
document.getElementById('Calcular').addEventListener('click', function(event) {

    /*Primero evito que el formulario se envie antes de ver la respuesta*/
    event.preventDefault(); 

    /*Segundo creo 2 variables*/
    
    /*parseFloat: convierto el texto a número con decimales (precio)*/
    /*parseInt: convierto el texto a un número entero (cantidad)*/
    
    let precioUnitario = parseFloat(document.getElementById('tipoJuego').value);
    let cantidad = parseInt(document.getElementById('cantidad').value);

   /*Tercero compruebo que es un numero correcto*/
   
   /*Si la cantidad es menor o igual a 0 manda una alerta y vuelve donde estaba*/
   
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Introduce una cantidad válida de juegos.");
        return;
    }

    /* Cuarto hacemos el cálculo*/
    /* Cálculo: Precio total + IVA (21%)*/
    
    let total = precioUnitario * cantidad;
    let totalConIva = total * 1.21; 
    
    /*Quinto buscamos el ID resultado y lo cambiamos a texto*/
    /*Convertimos el resultado de totalConIva redondeado a 2 decimales*/
    
    document.getElementById('resultado').innerText = "Total con IVA (21%): " + totalConIva.toFixed(2) + "€";
});

/* 4. Función del formulario */
/* Primero buscamos  el ID formRegistro y le añadimos una función solo al darle enviar*/
document.getElementById('formRegistro').addEventListener('submit', function(e) {

/* Creamos la función que hace que no se refresque la página y se pueda mostrar el mensaje de agradecimiento*/
    e.preventDefault();
    
/* Creamos el mensaje de agradecimiento*/
    alert("¡Gracias por registrarte en ChavenGames!");
});