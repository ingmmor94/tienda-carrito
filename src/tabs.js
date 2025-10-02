// En este espacio vamos a programar las tabs mediante la clase 
// Trabajaremos con clases para reutilizar codigo y crear instancias por cada objeto

export default class Tabs {
// Aqui adentro podemos poner propiedades y metodos para nuestra clase u objetos

// Tambien se necesita un metodo constructor que va a recibir lo que enviamos desde index.HTML como tabs
constructor (IdElemento){
   // Para tener acceso a las tabs necesitamos crear una propiedad 
   // 'tabs' es la propiedad que estamos definiendo
   // this es como llamar al objeto por si mismo
   // El id ya lo tenemos definido en la variable 'IdElemento'
this.tabs = document.getElementById(IdElemento);

// 'nav' es otra propiedad que estamos creando
// Usamos this.tabs como referencia al documento para hacer el codigo más limpio, de lo contrario tendrias que 
// acceder nuevamente al elemento completo y luego por clase 
// Las variables dentro de las clases se le llaman propiedades
this.nav = this.tabs.querySelector('.tabs');

this.nav.addEventListener('click', (e)=>{
    // Al solicitar la classList nos devuelve el tokenList con todas las clases activas de donde se hizo el click
    // El metodo includes sirve para los arreglos y lo que hace es comprobar si incluye en este caso la clase tabs__buton y este nos devuelve true o false segun si la tiene o no
   // Comprobaremos que el click se hizo en un boton 
    if([...e.target.classList].includes('tabs__button')){
// Obtenemos a que boton queremos mostrar 
// en este caso la el dataset (tab) es el atributo personalizado que en el HTML se llama data-tab="envio" o "reseñas" o "caracteristicas"
// mismo que guardaremos en la variable tab
const tab = e.target.dataset.tab;

// accedemos al elemento que tiene la clase active
// Tambien comprobamos si es que hay algun elemento con esta clase activa y cuando queremos quitarla para que muestre otro banner lo hace
if (this.tabs.querySelector('.tab--active')){
        this.tabs.querySelector('.tab--active').classList.remove('tab--active');
}

// Haremos lo mismo con el boton
if (this.tabs.querySelector('.tabs__button--active')){
        this.tabs.querySelector('.tabs__button--active').classList.remove('tabs__button--active');
}


// Agregamos la clase activa al tab
this.tabs.querySelector(`#${tab}`).classList.add('tab--active');

// Agregamos la clase activa al boton
e.target.classList.add('tabs__button--active');

    }
});
    };
};