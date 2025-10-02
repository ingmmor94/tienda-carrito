import './producto.js';
import './carrito.js';

// Aqui solo vamos a importar la class porque la vamos a reutilizar (Tabs)
import Tabs from './tabs.js';

// Tambien se tiene que hacer una nueva instancia para decirle a JS que quiero crear un nuevo componente de pestañas
// dentro de los parentesis podemos pasarle parametros y en este caso sera el id del elemento HTML
// Esto significa que el elemento que tenga el Id mas-información lo vamos a enviar a traves de esta instancia y recibirlo en el constructor del archivo tabs.js 
new Tabs('mas-informacion');

// Para reutilizar el codigo en el supuesto que tuvieramos otro elemento seria asi:
// new Tabs('mas-informacion-2');