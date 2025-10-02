// accedemos a todo el contenido del produto
const producto = document.getElementById('producto');

// ahora de entre todo el contenido buscaremos el elemento en particular para trabajar por medio de su clase
const produtoImagen = producto.querySelector('.producto__imagen'); 

// Accedemos a las thumbs
const thumbs = producto.querySelector('.producto__thumbs');

// Funcionalidad de color (se pone el simbolo de # porque es una propiedad lo que estamos buscando)
const propiedadColor = producto.querySelector('#propiedad-color');

// Funcionalidad de cantidad
const btnDisminuir = producto.querySelector('#disminuir-cantidad');
const btnAumentar = producto.querySelector('#incrementar-cantidad');
const inputCantidad = producto.querySelector('#cantidad');





// Funcionalidad del modulo de la izquierda (fotos d elos tennis)
thumbs.addEventListener('click', (e)=>{

    // Este if es para que solo reaccione cuando seleccionamos una elemento con equitea tipo 'IMG' que serian
    // imagenes (el metodo .tagName saca este dato)
    if(e.target.tagName === 'IMG'){
        // //src es la propiedad que tiene la ruta
        const imagenSrc = e.target.src;

        // Usando el metodo anterior  tenemos como resultado una cadena de texto con toda la ruta, parecido a lo siguiente:
        // http://127.0.0.1:5500/img/thumbs/2.jpg
        // Por ello necesitamos solo el final despues de la ultima diagonal 

        // Usaremos el metodo lastIndexOF(), dicho metodo sirve para 
        // Este metodo nos permite conocer la ultima diagonal (o lo que lleve los parentesis) que encuentre.
        // y con ese dato devolver lo que vine despues de esa ultima diagonal (en teoria seria la ubicación de la imagen)


        const lastIndex = imagenSrc.lastIndexOf('/')

        // Lo siguiente lo cortaremos con un metodo llamado substring(), lo que hace este metodo es cortar la cadena
        // de texto a partir de una posición, en este caso usaremos la que nos dio el metodo 'lastIndexOf'

        // Como substring trabaja con una cadena de texto hace algo similar como si fuera un arreglo
        // por ello al usar el (+1) nos referimos a que tendra una posición más adelante
        // Sin el +1 (/casio.jpg)
        // Con el +1 (casio.jgp)
// En este caso nos ayuda obtener el nombre de la imagen para poder reemplazarla en el contenedor principal 
        const nombreImagen = imagenSrc.substring(lastIndex +1 );
        
// En esta linea de codigo se reemplaza la imagen principal
        produtoImagen.src = `./img/tennis/${nombreImagen}`;       
    };
}); 



// Funcionalidad de cambiar colores de tennis
propiedadColor.addEventListener('click', (e) =>{

// En este caso cada boton tiene dos respuestas al click (el input que tiene las propiedades del boton y el parrafo)
// Con la siguiente linea buscaremos que al click solo nos responda por la input porque es la que tiene la 
// indormación que necesitamos.

if (e.target.tagName === 'INPUT'){
// Con esta linea obtenemos en cadena de texto el value de la imagen que luego nos servira para cambiar la imagen 
// principal segun el color que elijamos.
    const colorImagen = e.target.value;
    produtoImagen.src = `./img/tennis/${colorImagen}.jpg`; 
};
});




// Funcionalidad del contador de productos que queremos poner en el carrito
// Agregando Event Lisener a cada boton de aumentar cantidad

btnAumentar.addEventListener('click', ()=>{
    inputCantidad.value =  parseInt(inputCantidad.value)+1;
});

// Boton de disminuir 
btnDisminuir.addEventListener('click', ()=>{
    if (parseInt(inputCantidad.value) > 1){
    inputCantidad.value =  parseInt(inputCantidad.value)-1;
    }
});
