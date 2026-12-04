// GetItem recupera un dato guardado en el navegador.
// Si no hay ningún género guardado usamos Todas por defecto.
let generoSeleccionado = localStorage.getItem("genero") || "Todas"

// JSON.parse convierte el texto JSON guardado en un array.
// El || [] hace que usemos un array vacío si no hay favoritos guardados.
let seriesFavoritas = JSON.parse(localStorage.getItem("favoritos")) || []

// Guardamos el id de la película que tenemos abierta en el modal.
// Null indica que inicialmente no tenemos ninguna seleccionada.
let idModal = null


const buscador = document.querySelector(".buscador")
const ordenar = document.querySelector(".ordenar")
const favoritoModal = document.querySelector("#favoritoModal")
const btnTema = document.querySelector(".btn-tema")
const btnRecomendar = document.querySelector(".btn-recomendar")

// New crea una instancia del modal que proporciona Bootstrap
// para poder controlarlo desde JavaScript.
const modal = new bootstrap.Modal(document.querySelector("#modalSerie"))

// Recuperamos la última opción de ordenación guardada.
ordenar.value = localStorage.getItem("orden") || "normal"

// Recuperamos el tema que tenía seleccionado el usuario.
if (localStorage.getItem("tema") == "dia") {
    document.body.classList.add("modo-dia")
}



// RENDERIZAR LAS TARJETAS

function renderizar() {

    // Limpiamos el catálogo para que no se acumulen las tarjetas.
    catalogo.innerHTML = ``

    // Length nos devuelve la cantidad de elementos del array.
    if (peliculasFiltro.length == 0) {

        // Contains comprueba si el body tiene una clase concreta.
        // Es parecido a includes pero se utiliza con classList.

        // El ternario funciona como un if y un else.
        // Si se cumple la condición devuelve lo que hay después del ?,
        // si no se cumple devuelve lo que hay después de los dos puntos.
        const mensaje = document.body.classList.contains("pagina-favoritos")
            ? "No se han encontrado favoritas. Añade alguna desde el inicio."
            : "No se han encontrado series"

        catalogo.innerHTML = `<h3>${mensaje}</h3>`

    }

    // Decisión: uso forEach porque quiero recorrer las películas
    // para generar las tarjetas y no map porque no necesito otro array.

    // La función flecha es un callback que se ejecuta por cada película.
    peliculasFiltro.forEach(pelicula => {

        const div = document.createElement("div")

        // Si la película tiene imagen usamos la de la API.
        // Si no tiene usamos el logo para evitar errores.
        const imagen = pelicula.image
            ? pelicula.image.medium
            : "IMG/Logotipo de cine MV con claqueta roja.png"

        // Decisión: uso template literals porque puedo introducir variables
        // directamente en el HTML con ${} y no concatenar todo con +.

        // Data-id es un atributo personalizado donde guardamos
        // el id de la película para poder identificarla después.

        // El operador ?? utiliza el segundo valor si el primero
        // es null o undefined, en este caso si no tiene valoración.

        div.innerHTML = `
        <div class="card position-relative h-100" style="width: 18rem" data-id="${pelicula.id}">

            <i class="bi bi-heart-fill fs-3 position-absolute end-0 p-1"></i>

            <img src="${imagen}" class="card-img-top" alt="Imagen de ${pelicula.name}">

            <div class="card-body">
                <h4 class="card-title">${pelicula.name}</h4>
                <p class="card-text">${pelicula.genres}</p>
                <p class="card-text">${pelicula.rating.average ?? "Sin valoración"}</p>
                <button class="btn btn-catalogo">Ver detalles</button>
            </div>

        </div>
        `

        // Seleccionamos el corazón de la tarjeta que acabamos de crear.
        const fav = div.querySelector(".bi-heart-fill")

        // Includes comprueba si el id está dentro del array de favoritos.
        // Si está guardado añadimos la clase para poner el corazón rojo.
        if (seriesFavoritas.includes(pelicula.id)) {
            fav.classList.add("favorito")
        }

        fav.addEventListener("click", event => {

            // Event contiene información sobre el evento que ha ocurrido.

            // StopPropagation evita que el evento siga propagándose
            // hacia los elementos padres.
            // Así el click no llega al catálogo y no se abre el modal.
            event.stopPropagation()

            // Pasamos el id de la película a la función de favoritos.
            cambiarFavorito(pelicula.id)

        })

        // Añadimos el div al catálogo.
        catalogo.appendChild(div)

    })

}



// GENERAR LOS BOTONES DE LOS GÉNEROS

function cargarGeneros() {

    const lista = document.querySelector(".generos")

    // Añadimos Todas para poder quitar el filtro de género.
    const generos = ["Todas"]

    // Recorremos todas las películas.
    peliculas.forEach(pelicula => {

        // Cada película tiene un array de géneros,
        // por eso necesitamos otro forEach dentro del anterior.
        pelicula.genres.forEach(genero => {

            // Comprobamos que el género no esté ya en el array.
            // El ! invierte el resultado de includes.
            if (!generos.includes(genero)) {

                // Push añade un elemento al final del array.
                // Es mutable porque modifica el propio array.
                generos.push(genero)

            }

        })

    })

    // Una vez tenemos los géneros sin repetir generamos los botones.
    generos.forEach(genero => {

        const li = document.createElement("li")

        li.innerHTML = `<button class="btn btn-catalogo">${genero}</button>`

        li.addEventListener("click", () => {

            // Guardamos el género del botón que hemos pulsado.
            generoSeleccionado = genero

            // Guardamos el género para recordarlo al recargar la página.
            localStorage.setItem("genero", generoSeleccionado)

            filtrar()

        })

        lista.appendChild(li)

    })

}



// FILTRAR Y ORDENAR

function filtrar() {

    // Value obtiene el contenido del input.
    // ToLowerCase convierte el texto a minúsculas para que
    // no importen las mayúsculas al realizar la búsqueda.
    const busqueda = buscador.value.toLowerCase()

    // Decisión: uso filter porque devuelve un nuevo array con los
    // elementos que cumplen la condición y no forEach porque tendría
    // que crear el array y añadir los elementos manualmente.

    // Si el género es Todas usamos todas las películas.
    // Si no, filtramos las que contienen el género seleccionado.
    peliculasFiltro = generoSeleccionado == "Todas"
        ? peliculas
        : peliculas.filter(pelicula => pelicula.genres.includes(generoSeleccionado))

    // Filtramos el resultado anterior por el nombre de la película.
    // Includes permite encontrar una parte del nombre
    // sin tener que escribirlo entero.
    peliculasFiltro = peliculasFiltro.filter(pelicula => pelicula.name.toLowerCase().includes(busqueda))

    // Comprobamos en qué página estamos mediante la clase del body.
    // Si estamos en favoritos mostramos únicamente las películas
    // cuyo id está dentro del array de favoritos.
    if (document.body.classList.contains("pagina-favoritos")) {

        peliculasFiltro = peliculasFiltro.filter(pelicula => seriesFavoritas.includes(pelicula.id))

    }

    // Spread (...) nos permite copiar los elementos de un array
    // en otro array. Los objetos que contiene siguen siendo los mismos.

    // Decisión: uso spread para crear una copia del array y no ordenar
    // directamente el original porque sort modifica el array.
    peliculasFiltro = [...peliculasFiltro]

    // Sort ordena el array comparando sus elementos.
    // A y b son las dos películas que compara en cada llamada.
    if (ordenar.value == "nombre") {

        // LocaleCompare compara dos textos para ordenarlos alfabéticamente.
        // Devuelve un número negativo si a va antes que b,
        // positivo si va después y 0 si son equivalentes en la comparación.
        peliculasFiltro.sort((a, b) => a.name.localeCompare(b.name))

    }

    if (ordenar.value == "valoracion") {

        // Restamos las valoraciones para ordenar de mayor a menor.
        // Si hacemos a - b se ordenaría de menor a mayor.
        peliculasFiltro.sort((a, b) => b.rating.average - a.rating.average)

    }

    // Seleccionamos todos los botones de los géneros.
    const botones = document.querySelectorAll(".generos button")

    botones.forEach(boton => {

        // Si el texto coincide con el género seleccionado
        // añadimos la clase que cambia el color del botón.
        // Al resto de botones les quitamos esa clase.
        if (boton.textContent == generoSeleccionado) {
            boton.classList.add("genero-activo")
        } else {
            boton.classList.remove("genero-activo")
        }

    })

    // Decisión: guardo los datos en arrays y vuelvo a renderizar
    // cuando cambian, en vez de guardar los datos en el HTML
    // y modificar cada tarjeta manualmente.
    renderizar()

    // Si estamos en favoritos actualizamos también las estadísticas.
    if (document.body.classList.contains("pagina-favoritos")) {
        estadisticas()
    }

}



// AÑADIR Y QUITAR FAVORITOS

// Recibimos como parámetro el id de la película.
// Usamos esta función desde las tarjetas y desde el modal
// para no repetir el mismo código.
function cambiarFavorito(id) {

    // Comprobamos si la película ya está guardada.
    if (seriesFavoritas.includes(id)) {

        // Filter crea un nuevo array con todos los id
        // menos el que queremos eliminar.
        // != significa que los valores son diferentes.
        seriesFavoritas = seriesFavoritas.filter(favorito => favorito != id)

    } else {

        // Si no está guardada añadimos su id al array.
        seriesFavoritas.push(id)

    }

    // Decisión: uso localStorage porque quiero conservar los favoritos
    // al cerrar el navegador y no sessionStorage porque los datos
    // de este último se eliminan al terminar la sesión de la pestaña.

    // LocalStorage solo guarda texto, por eso usamos JSON.stringify
    // para convertir el array en una cadena de texto con formato JSON.
    // SetItem guarda el dato utilizando una clave.
    localStorage.setItem("favoritos", JSON.stringify(seriesFavoritas))

    // Actualizamos las tarjetas para mostrar los cambios.
    filtrar()

}



// ESTADÍSTICAS DE FAVORITOS

function estadisticas() {

    // Obtenemos todas las películas que tenemos en favoritos.
    const favoritas = peliculas.filter(pelicula => seriesFavoritas.includes(pelicula.id))

    // Desestructuración: obtenemos directamente la propiedad rating
    // del objeto en vez de escribir pelicula.rating.
    // Filtramos las películas que tienen valoración para calcular la media.
    const valoradas = favoritas.filter(({ rating }) => rating.average != null)

    // Decisión: uso reduce porque necesito obtener un único resultado
    // sumando todas las valoraciones y no map porque devolvería otro array.

    // Reduce recorre el array acumulando un resultado.
    // Total guarda la suma que llevamos hasta ese momento.
    // Pelicula es el elemento que estamos recorriendo.
    // El 0 indica el valor inicial del total.
    const suma = valoradas.reduce((total, pelicula) => total + pelicula.rating.average, 0)

    // Dividimos la suma entre la cantidad de películas valoradas.
    // ToFixed(2) devuelve el resultado como texto con dos decimales.
    // Si no hay valoraciones mostramos un mensaje para no dividir entre 0.
    const media = valoradas.length > 0
        ? (suma / valoradas.length).toFixed(2)
        : "Sin valoración"

    // Mostramos los resultados en el HTML.
    document.querySelector("#totalFavoritos").textContent = `Total de favoritas: ${favoritas.length}`

    document.querySelector("#mediaFavoritos").textContent = `Puntuación media: ${media}`

}



// EVENTO DEL BUSCADOR

// Decisión: uso input porque quiero filtrar mientras escribimos
// y no change porque esperaría a que se confirme el cambio del input.
buscador.addEventListener("input", () => {

    filtrar()

})



// EVENTO DE TECLADO

// Keydown se ejecuta cuando pulsamos una tecla.
buscador.addEventListener("keydown", event => {

    // Event.key nos indica qué tecla hemos pulsado.
    if (event.key == "Escape") {

        // Vaciamos el contenido del buscador.
        buscador.value = ""

        filtrar()

    }

})



// EVENTO DE ORDENACIÓN

// Change se ejecuta cuando cambiamos la opción del select.
ordenar.addEventListener("change", () => {

    // Guardamos la opción seleccionada para recordarla al recargar.
    localStorage.setItem("orden", ordenar.value)

    filtrar()

})



// ABRIR EL MODAL

// Decisión: uso delegación de eventos porque las tarjetas se generan
// dinámicamente y no un evento de detalles para cada tarjeta
// porque así solo necesito un evento en el catálogo.

// La delegación consiste en poner el evento en el elemento padre
// para detectar los eventos que se propagan desde sus hijos.
catalogo.addEventListener("click", event => {

    // Event.target indica el elemento donde se ha originado el click.

    // Closest busca el elemento más cercano que coincide con el selector.
    // Empieza por el propio elemento y va subiendo por sus padres.
    // Así encontramos la tarjeta que contiene el elemento pulsado.
    const tarjeta = event.target.closest(".card")

    // Si no hemos pulsado una tarjeta, closest devuelve null.
    // Comprobamos que exista antes de acceder a ella.
    if (tarjeta) {

        // Dataset permite obtener los atributos data-* del HTML.
        // Dataset.id recupera el id que guardamos en data-id.
        // Number convierte el texto a número porque los id de la API
        // son números y dataset devuelve texto.
        idModal = Number(tarjeta.dataset.id)

        // Decisión: uso find porque necesito encontrar una película
        // concreta y no filter porque devolvería un array.

        // Find devuelve el primer elemento que cumple la condición.
        // Si no encuentra ninguno devuelve undefined.
        const pelicula = peliculas.find(pelicula => pelicula.id == idModal)

        const imagen = pelicula.image
            ? pelicula.image.medium
            : "IMG/Logotipo de cine MV con claqueta roja.png"

        // TextContent introduce texto e innerHTML permite introducir HTML.
        document.querySelector("#tituloModal").textContent = pelicula.name

        // Introducimos los datos de la película seleccionada en el modal.
        document.querySelector("#contenidoModal").innerHTML = `
            <img src="${imagen}" class="img-fluid">
            <p>Géneros: ${pelicula.genres}</p>
            <p>Valoración: ${pelicula.rating.average ?? "Sin valoración"}</p>
            <p>Estreno: ${pelicula.premiered}</p>
            <p>Idioma: ${pelicula.language}</p>
            ${pelicula.summary ?? "Sin descripción"}
        `

        // Dependiendo de si está guardada o no cambiamos
        // el texto del botón de favoritos.
        favoritoModal.textContent = seriesFavoritas.includes(idModal)
            ? "Quitar de favoritos"
            : "Añadir a favoritos"

        // Show es un método que proporciona Bootstrap para abrir el modal.
        modal.show()

    }

})



// FAVORITOS DESDE EL MODAL

favoritoModal.addEventListener("click", () => {

    // Reutilizamos la función que usamos en las tarjetas
    // pasando el id de la película que tenemos abierta.
    cambiarFavorito(idModal)

    // Actualizamos el texto del botón después del cambio.
    favoritoModal.textContent = seriesFavoritas.includes(idModal)
        ? "Quitar de favoritos"
        : "Añadir a favoritos"

})



// CAMBIAR ENTRE MODO DÍA Y NOCHE

// Comprobamos que el botón existe porque querySelector devuelve null
// si no encuentra el elemento y no podemos añadirle un evento.
if (btnTema) {

    btnTema.addEventListener("click", () => {

        // Toggle añade la clase si no existe y la quita si ya existe.
        // La clase modo-dia cambia los colores de las variables del CSS.
        document.body.classList.toggle("modo-dia")

        // Comprobamos qué tema está activo mediante contains
        // y usamos un ternario para guardar dia o noche.
        const tema = document.body.classList.contains("modo-dia") ? "dia" : "noche"

        // Guardamos el tema para que se mantenga al recargar
        // o al cambiar entre las dos páginas.
        localStorage.setItem("tema", tema)

    })

}



// RECOMENDAR UNA SERIE ALEATORIA

if (btnRecomendar) {

    btnRecomendar.addEventListener("click", () => {

        // Seleccionamos las tarjetas que se están mostrando.
        // Así recomendamos una serie teniendo en cuenta los filtros.
        const tarjetas = catalogo.querySelectorAll(".card")

        // Comprobamos que hay alguna tarjeta para poder recomendar.
        if (tarjetas.length > 0) {

            // Math.random genera un número aleatorio entre 0 y 1,
            // sin incluir el 1.

            // Lo multiplicamos por la cantidad de tarjetas
            // para obtener un número dentro del rango de posiciones.

            // Math.floor redondea hacia abajo para obtener
            // un número entero que podamos usar como posición.
            const numero = Math.floor(Math.random() * tarjetas.length)

            // Click simula que hemos pulsado la tarjeta de esa posición.
            // Gracias a la delegación se abre el modal correspondiente
            // sin tener que volver a escribir el código del modal.
            tarjetas[numero].click()

        }

    })

}



// Cargamos las películas una vez están preparadas
// todas las variables, funciones y eventos.
cargarSeries()
