// Aqui estamos exportanddo los objetos del archivo data/ productos.js (que simula una base de datos)
// Ponesmos el nombre de data porque en el archivo original estamos exportando con el nombre de default
// Con eso podemos tener acceso a todos los productos
import productosBase from './data/produtos';

// Referencias a los botones con el mismo data-accion
        // Botones para abrir carrito
                // tenia el error de no cerrar comillas
const botonesAbrirCarrito = document.querySelectorAll('[data-accion="abrir-carrito"]');

// Botones para cerrar carrito
const botonesCerrarCarrito = document.querySelectorAll('[data-accion="cerrar-carrito"]');

// Ventana del carrito
const ventanaCarrito = document.getElementById('carrito');

// Boton de agregar carrito
const btnAgregarCarrito = document.getElementById('agregar-al-carrito');

// Producto (toda la seccion de la pagina que es el proucto)
const producto = document.getElementById('producto');

// Este arreglo va a contener cada producto 
let carrito = [];

// API de js que nos permite formatear numeros a formato moneda
// Intl (clase para formato internacional)
// en los parentesis le pasamos 2 valores, el primero es el idioma, y el segundo es un objeto con el style
// currency es el formato que en este caso sera moneda y MXN es la clave para moneda mexicana
// ahora formatearMoneda es un objeto 
const formatearMoneda = new Intl.NumberFormat('es-MX',{style: 'currency', currency: 'MXN'} );

// notificación emergente del carrito
const notificacionCarrito = document.getElementById('notificacion');


                            // Funciones para la clase remderCarrito
// Esta funion hara que se visualice el carrito y la podemos invocar cada vez que se oprima una con el data-accion antes usado
const remderCarrito = () => {
// Esta función tendra varias tareas, una de ellas es abrir el carrito y revisar que productos tenemos en el carrito
    // Tambien eliminar productos del mismo
        // Agregamos una lista de clase 

// agregar la vantana de active para que esta sea visible		
ventanaCarrito.classList.add('carrito--active');

// Variable para acceder a los productos anteriores
// Esto nos genera un arreglo
const productosAnteriores = ventanaCarrito.querySelectorAll('.carrito__producto')

// Del arreglo llamado 'productosAnteriores' realizamos un forEach y por cada 'producto' (que es como se le llama a cada iteración del forEach)
// Vamos a realizar una funcion llamada 'producto.remove'
// Eliminamos todos los productos anteriores para construir el carrito desde cero
productosAnteriores.forEach(producto => producto.remove());

// Variable que nos genera el total de la compra
let total = 0;

// Vamos a realizar la comprobación para saber si hay productos en el carrito o no para mostrar el mensaje si el carrito esta vacio
if(carrito.length < 1){
// Si esta condición se cumple le vamos a poner la clase de carrito vacio
ventanaCarrito.classList.add('carrito--vacio');
} else {
// En caso de que si haya elementos en el carrito:
ventanaCarrito.classList.remove('carrito--vacio');


// Los productos ya los tenemos guardados en el arreglo carrito
carrito.forEach((productoCarrito)=>{

// data es como llamamos al importar el arreglo completo de data/productos.js
// Productos es el array que esta en el archivo mencionado arriba (como es un array usamos el forEach)	
		productosBase.productos.forEach((productoBaseDatos) =>{
		if (productoBaseDatos.id === productoCarrito.id){	
			// Agregamos la propiedad 'productoCarrito.precio' y la asignamos de la base de datos
			// Esto solamente si el iten de carrito es el mismo que algun producto de la lista
				productoCarrito.precio = productoBaseDatos.precio;
				total += productoBaseDatos.precio * productoCarrito.cantidad;
		}	});

// Obtener la ruta de la foto para el carrito
        // La variable sera de tipo let porque la vamos a sobreescribir más adelante segun el color que seleccione el usuario
        // thumbSrc se le conoce como la ruta de la imagen
			// Al hacer el querySelectorAll no devuleve un arreglo con todas las imagenes del costado izquierdo
			// Elegimos la posición 0 que seria la primera y luego la ruta de la misma con el prefijo 'src'
        let thumbSrc = producto.querySelectorAll('.producto__thumb-img')[0].src;

		// Cambiar las ru tas por las imagenes rojo y amarillo
		if (productoCarrito.color === 'rojo'){
			thumbSrc = './img/thumbs/rojo.jpg'
}	else if (productoCarrito.color === 'amarillo'){
			thumbSrc = './img/thumbs/amarillo.jpg'
}

// Primero debemos de tener el contenedor listo para agregar los elementos del carrito (este es el paso 1)
    // Especificar que tipo de elemento sera, en este caso es un div
    const itemCarrito = document.createElement('div');





// Plantilla HTML para colocar la información del producto agregado al carrito (este es el paso 2)
const plantillaProducto = `
<div class="carrito__producto-info">
								<img src=${thumbSrc} alt="" class="carrito__thumb" />
								<div>
									<p class="carrito__producto-nombre">
										<span class="carrito__producto-cantidad">${productoCarrito.cantidad} x </span>${productoCarrito.nombre}
									</p>
									<p class="carrito__producto-propiedades">
										Tamaño:<span>${productoCarrito.tamaño}</span> Color:<span>${productoCarrito.color}</span>
									</p>
								</div>
							</div>
							<div class="carrito__producto-contenedor-precio">
								<button class="carrito__btn-eliminar-item" data-accion="eliminar-item-carrito">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="16"
										height="16"
										fill="currentColor"
										viewBox="0 0 16 16"
									>
										<path
											d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm3.354 4.646L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708z"
										/>
									</svg>
								</button>
								<p class="carrito__producto-precio">${
									// formatearMoneda lleva el metodo format y dentro va el valor a formatear
									formatearMoneda.format(productoCarrito.precio * productoCarrito.cantidad)
									}</p>
							</div>
`;

// Agregar la plantilla de arriba al div
itemCarrito.innerHTML = plantillaProducto;
 


// asignarle una clase al div que recien creamos
itemCarrito.classList.add('carrito__producto');

// Agregar el elemento al body (al final)
ventanaCarrito.querySelector('.carrito__body').appendChild(itemCarrito);



});


// Este es el cierre del corchete del if donde si el carrito estaba vacio poniamos un mensaje
};

// la clase 'carrito__total' pertenece al elemento que tiene el precio acumulado de todos los productos
ventanaCarrito.querySelector('.carrito__total').innerText =formatearMoneda.format(total);


};



// Abrir carrito
// Asignamos un forEach al grupo de botones para recorrerlos
                // tenia el error de no poner entre parentesis la variable que crea el foreach
botonesAbrirCarrito.forEach((boton) =>{
    boton.addEventListener('click', (e)=>{
        remderCarrito();
    });
});

// Cerrar carrito
// Asignamos un forEach al grupo de botones para recorrerlos
                // tenia el error de no poner entre parentesis la variable que crea el foreach
botonesCerrarCarrito.forEach((boton) =>{
    boton.addEventListener('click', (e)=>{
        ventanaCarrito.classList.remove('carrito--active');
    });
});

// Boton de agregar carrito, a este le daremos la propiedad para agrupar productos
btnAgregarCarrito.addEventListener('click', (e)=>{
// Dataset son atributos personalizados
// El valor del dataset productoId es 1 que coincide con el id del producto 1 en el archivo de base de datos
// el dataset original es (data-producto-id) pero al ser un dataset se hace la conversión automatica
            // el prefijo data- se elimina y el segundo guion se reemplaza por la primera mayuscula de la siguiente palabra, esto en lo hace en los atributos personalizados javascript


// obtener valores del producto			
			const id = producto.dataset.productoId;
    // Aqui se puede usar .innerHTML o innerText
    const nombre = producto.querySelector('.producto__nombre').innerText;
    // el valor que esta en le input de cantidad y como es un id se pone el simbolo #
    const cantidad = parseInt(producto.querySelector('#cantidad').value);
// Asi solamente estamos accediendo al div del color (con el id propiedad-color), pero necesitamos saber cual imput esta seleccionado en ese div
// La propiedad checked nos ayuda a saber cual esta seleccionado pero necesitamos el valor
const color = producto.querySelector('#propiedad-color input:checked').value;
// Para el tamaño haremos lo mismo
const tamaño = producto.querySelector('#propiedad-tamaño input:checked').value;

// Vamos a averiguar si el producto que vamos a agregar coincida con id, nombre, color y tamaño para agrupar
// Se utiliza el if para comprobar que por lo menos exista un elemento en el carrito (se necesita que exista por lo menos uno para que exista una comparación)
	// Preguntamos si hay algun producto en el carrito, si lo hay haremos la compraración en id, nombre, color y tamaño,
if (carrito.length > 0){
	// Vamos a delcararla inicialmente como false declarando que inicialmente el producto no esta en el carrito
	let prodctoEnCarrito = false;

	// Vamos a iterar los productos que ya estan en el carrito mediante el metodo forEach para averiguar cuales coinciden
		// Carrito es el arreglo que ya teniamos e item es como le vamos a llamar a cada iteración
	carrito.forEach(item => {
		// id es el id de la linea de arriba donde guardabamos los valores id mendiate el dataset
if (item.id === id && item.nombre === nombre && item.color === color && item.tamaño === tamaño ){
	// la siguiente linea es, si ya tienes un elemento que coincide solo suma la cantidad a la que ya esta en el carrito
item.cantidad += cantidad;


// la variable prodctoEnCarrito de tipop let se pone true porque asi le indicamos que ese producto ya existe por lo cual se
// Llena el push que esta a continuación 
prodctoEnCarrito = true;

}
});

// El simbolo (!) representa a decir 'Si el prodcuto no se encuentra en el carrito' despues de la comprobacion de arriba
// si no se encuentra, agregalo
if (!prodctoEnCarrito){
carrito.push({
id: id,
nombre: nombre,
cantidad: cantidad,
color: color,
tamaño: tamaño
});  
} 

}else {
// Agregar valores al array carrito que esta vacio con el metodo push es decir que cada producto que se ve 
// en el carrito es un objeto agregado con el metodo push
carrito.push({
id: id,
nombre: nombre,
cantidad: cantidad,
color: color,
tamaño: tamaño
});  
};

// Notificación cuando agregamos algo al carrito

let thumbSrc = producto.querySelectorAll('.producto__thumb-img')[0].src;

		// Cambiar las ru tas por las imagenes rojo y amarillo, aqui solo usamos el color como variable porque no tenemos que acceder a ella como un metodo o llamar a un metodo aparte
		if (color === 'rojo'){
			thumbSrc = './img/thumbs/rojo.jpg'
}	else if (color === 'amarillo'){
			thumbSrc = './img/thumbs/amarillo.jpg'
}

// acceder a la notificación y cambiar la ruta para que se muestre la imagen
// El querySelector hara que 
notificacionCarrito.querySelector('img').src = thumbSrc;

// Mostrar la notificación
notificacionCarrito.classList.add('notificacion--active');

// Cerrarla a los 5 segundos (Usamos un setTimeout el cual recibe un callback)
setTimeout(() => {
notificacionCarrito.classList.remove('notificacion--active');
	// Los 5000 representan 5 segundos
}, 5000)


})

// Botones para eliminar un producto del carrito
ventanaCarrito.addEventListener('click', (e) =>{

	// EL metodo closest sirve principalmente para el DOM, sirve para buscar el ancestro mas cercado que coincida
	// Con el elemento que se agrego a la descripción (.clase, #id, div, etc.), (Si no encuentra ningún ancestro, devuelve null)
	// (?.dataset.accion === 'eliminar-item-carrito') esto significa: si es que este tiene un dataset de tipo accion
	// cuyo nombre sea: 'eliminar-item-carrito' , ejecuta el condicional
	// el dataset real de los botones es: data-accion="eliminar-item-carrito"
// Esto se pone porque hay más botones en la ventanaCarrito y por ello solo queremos aquellos para eliminar productos
if(e.target.closest('button')?.dataset.accion === 'eliminar-item-carrito'){

// El carrito es un arreglo y vamos a manipular los elementos mediante posiciones del arreglo (eliminar posición [0], [1] etc)
// La linea de abajo nos devuleve el elemento padre que tiene la clase .carrito__producto que es un div con todo el producto
const producto = e.target.closest('.carrito__producto');

// Agrupar todos los productos en un nodeList (que nos devuelve el querySelectorAll) 
// Para cambiar el nodeList a un array se usan los brackets y spreets ([] y ...)
// La importancia de usar arrays en lugar de node list es que se pueden usar metodos como indexOff
const indexProducto = [...ventanaCarrito.querySelectorAll('.carrito__producto')].indexOf(producto);

// Carrito es el array que guarda todos los elementos del carrito, el metodo filter nos filtra elementos de una coleccion (array) 
// Este recibe un callback (funcion de tipo flecha) y tras cada iteracion nos devuelve un item (informacion completa) y index (posicion del valor en un arreglo)
	// Lo que haremos sera con el array que devuelve filter sera elegir que se conserven solo aquellos que no tengan el index del que se dio click en el boton
	// y al final sobre escribir el array que estaba en el carrito
carrito = carrito.filter((item, index) => {

// El primer index es el que nos devuelve el propio filter y (!== es diferente de) y el indexProducto es el index que nos devuelve el indexOf de arriba
	// Sie es diferente guardalo en el carrito (return)
if (index !== indexProducto ){
return item;
}

});

// Volvemos a llamar a la funcion de render para actualizar la interfaz
remderCarrito();
}
});

// Boton de enviar carrito o Comprar

// Primero accederemos al carrito 
ventanaCarrito.querySelector('#carrito__btn-comprar').addEventListener('click', ()=>{
	console.log('Enviando petición de compra!');
	console.log(carrito);
})
