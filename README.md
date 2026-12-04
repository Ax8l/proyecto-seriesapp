# SeriesMV

## 1. Cómo abrir y usar la aplicación

Yo abro la carpeta `proyecto-JS` en Visual Studio Code y hago clic derecho sobre `index.html`. Después elijo **Open with Live Server**. La aplicación se abrirá en el navegador a través de Live Server.

Desde la página principal puedo ver el catálogo de series. Puedo buscar por nombre, elegir un género, cambiar el orden por nombre o valoración y abrir los detalles de una serie haciendo clic en su tarjeta. Desde el modal puedo añadirla o quitarla de favoritos. El botón de favoritos me lleva a la página de favoritos, donde puedo buscar y ordenar mis series guardadas.

También puedo cambiar entre modo día y noche con el botón **Cambiar tema**. Con el botón **Sorpréndeme** se abre al azar una de las series que aparecen en el catálogo actual.

## 2. Capturas de pantalla

### Catálogo de series

*Espacio reservado para añadir una captura del catálogo.*

### Modal de detalles

*Espacio reservado para añadir una captura del modal.*

### Página de favoritos

*Espacio reservado para añadir una captura de la página de favoritos.*

## 3. Decisiones técnicas

### Datos y asincronía

Yo elegí `async`, `await` y `fetch` para pedir los datos a TVMaze. Me parece más fácil leer el código cuando la petición aparece en orden, además de poder esperar la respuesta antes de continuar. También utilizo `try/catch` para mostrar un mensaje claro si falla la carga.

Descarté encadenar `then()` porque, para este proyecto, hacía el código más difícil de seguir.

### Métodos de array

Elegí `filter` para crear listas de resultados sin modificar los arrays originales. Para recorrer datos y crear tarjetas o botones utilicé `forEach`, `find` para buscar una serie concreta y `includes` para comprobar géneros o favoritos.

Descarté soluciones manuales con bucles y la creación de HTML a partir de cada elemento sin reutilizar el renderizado.

### Funciones y sintaxis moderna

Elegí funciones normales para organizar acciones claras y funciones flecha para los callbacks de eventos y métodos de array. También uso plantillas literales, desestructuración, el operador spread y el operador ternario.

Descarté la concatenación larga con `+` y el uso repetido de nombres largos cuando puedo sacar una propiedad directamente de un objeto.

### Eventos

Elegí eventos específicos como `input`, `change`, `keydown` y `click`. Para las tarjetas utilicé delegación de eventos en el catálogo, porque las tarjetas se crean desde JavaScript y no existen al cargar la página.

Descarté crear un evento individual para cada tarjeta, ya que repetiría código innecesariamente.

### DOM y estado

Elegí trabajar con variables JavaScript para guardar el catálogo, los filtros y el id abierto en el modal. Cuando cambia el estado, vuelvo a renderizar las tarjetas desde el mismo origen de datos.

Descarté guardar el estado principal dentro del HTML, porque sería más difícil mantenerlo sincronizado.

### Persistencia

Elegí `localStorage` para guardar favoritos, tema, género y ordenación. Así los datos siguen estando disponibles al cerrar el navegador.

Descarté `sessionStorage` porque sus datos desaparecen al terminar la sesión de la pestaña.

### Interfaz y estilos

Elegí Bootstrap para los componentes principales y CSS propio para crear los colores, el fondo, la cabecera y los detalles visuales de SeriesMV.

Descarté construir todos los componentes solo con CSS porque Bootstrap me ahorra código para el diseño adaptable y el modal.

## 4. Métodos de array

| Método | Para qué lo utilizo | Si es mutable o inmutable |
|---|---|---|
| `forEach` | Recorro las series para crear tarjetas y géneros, y recorro los botones y listas de favoritos. | No modifica el array por sí mismo |
| `push` | Añade un género nuevo a la lista de géneros y un id a favoritos. | Mutable |
| `includes` | Comprueba si un género existe, si una serie es favorita o si un id está dentro de favoritos. | Inmutable |
| `filter` | Filtra por género, nombre, favoritos y valoraciones. También elimina un favorito. | Inmutable: devuelve un array nuevo |
| `sort` | Ordena una copia del resultado por nombre o por valoración. | Mutable: modifica el array al que se aplica |
| `find` | Busca la serie concreta que corresponde al id abierto en el modal. | Inmutable |
| `reduce` | Suma las valoraciones de las series favoritas para calcular la media. | Inmutable |

Cuando filtro creo nuevos arrays con `filter`, así no voy modificando el catálogo recibido desde la API. Para ordenar hago una copia con el operador spread (`[...peliculasFiltro]`) y después aplico `sort` sobre esa copia. De esta forma no cambio directamente el array original de la API.

## 5. Diseño

Yo elegí una paleta oscura con el rojo como color principal porque encaja con una aplicación relacionada con cine y series: transmite entretenimiento sin distraer de las imágenes. El rojo también sirve para señalar favoritos, enlaces activos y botones importantes.

Utilizo la tipografía Outfit porque tiene una lectura clara y un estilo moderno. Los textos, botones y tarjetas mantienen espacios y tamaños sencillos para que el catálogo sea fácil de revisar.

El logotipo combina las iniciales MV con una claqueta roja. He elegido este recurso para crear una identidad propia y relacionarla directamente con el nombre de la aplicación y el mundo audiovisual.

Las tarjetas tienen una imagen, el título, los géneros, la valoración y un corazón. Los elementos están colocados de forma parecida en todas las tarjetas para facilitar la comparación de las series.

En la cabecera uso una zona fija con el logotipo, el nombre de la aplicación y el acceso a favoritos. Debajo organizo los géneros, el buscador, el orden, el tema y el botón aleatorio. Esta distribución permite encontrar una serie rápidamente.

Combino Bootstrap con CSS propio. Bootstrap me ayuda con la estructura, los formularios y el modal, mientras que mi CSS personaliza la marca, los colores y el comportamiento visual.

La aplicación se adapta a móviles y pantallas pequeñas gracias a las clases de Bootstrap, el tamaño máximo de los controles y la media query de `style.css`. Los géneros pueden ocupar varias filas y tienen desplazamiento limitado en pantallas pequeñas.

## 6. Cómo cambiar la paleta de colores

Los colores principales están definidos como variables CSS en `CSS/global.css`, dentro de `:root`. Puedo cambiar `--color-principal` y `--color-secundario` para modificar el rojo, o las variables de fondo y texto para cambiar la apariencia completa.

La clase `modo-dia` cambia algunas variables al hacer clic en el botón de tema. El código añade o elimina esa clase del `body` y guarda la opción en `localStorage`. Cuando la página vuelve a cargar, el JavaScript vuelve a añadir la clase si el tema guardado era día.

El modal tiene colores oscuros definidos directamente en `style.css` con `.modal-content`, aunque esté activo el modo día. De este modo conserva el mismo contraste al mostrar los detalles de una serie. Las tarjetas mantienen el diseño visual propio de sus clases y no cambian por la clase del modo día.

## 7. Reto personal

He añadido un modo día y noche que recuerda la elección en el navegador. También recuerdo el último género seleccionado y la última opción de ordenación.

Las tarjetas se elevan ligeramente al pasar el ratón. Además, el botón **Sorpréndeme** elige una serie aleatoria entre las tarjetas que se están mostrando, así tienen en cuenta el buscador, el género, el orden y la página de favoritos.

## 8. Uso de la inteligencia artificial

He utilizado ChatGPT como apoyo durante el desarrollo del proyecto, principalmente en las siguientes partes:

- **API:** para entender mejor el funcionamiento de async, await, fetch y las promesas, además de gestionar los errores de la petición.
- **Buscador y filtros:** para resolver problemas al combinar los filtros y generar los géneros dinámicamente sin que se repitan.
- **Favoritos:** para entender cómo guardar y recuperar arrays utilizando localStorage, JSON.parse y JSON.stringify.
- **Modal:** para aprender a utilizar el modal que proporciona Bootstrap, acceder a los datos mediante dataset y reutilizar el código entre las dos páginas.
- **Ordenación:** para entender el funcionamiento de sort, localeCompare y el operador spread.
- **Reto personal:** para implementar el modo día y noche y la recomendación aleatoria utilizando Math.random y Math.floor.
- **Diseño:** para generar el logotipo, consultar diferentes paletas de colores y solucionar algunos problemas visuales.

Durante el desarrollo he hecho especial hincapié en que la IA me fuese explicando el código poco a poco antes de continuar con la siguiente funcionalidad. En varias ocasiones le he pedido que simplificase el código y utilizase métodos que ya habíamos trabajado en clase, ya que algunas soluciones me parecían demasiado complicadas.

En la parte final del proyecto también le he pedido ayuda para completar las funcionalidades pendientes, organizar el código y comentar aquellas partes que necesitaba repasar para la defensa.

Mi intención ha sido utilizar la IA tanto para avanzar en el desarrollo como para aprender y comprender las partes que no sabía hacer por mi cuenta.

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)