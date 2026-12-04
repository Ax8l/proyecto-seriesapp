const catalogo = document.querySelector(".catalogo")

// Guardamos las películas originales de la API.
let peliculas = []

// Guardamos las películas que queremos mostrar en cada momento.
let peliculasFiltro = []


// Async indica que la función es asíncrona, devuelve una promesa
// y nos permite utilizar await dentro de ella.
async function cargarSeries() {

    // Try intenta ejecutar el código. Si ocurre un error pasa al catch.
    try {

        catalogo.innerHTML = "<h3>Cargando series...</h3>"

        // Fetch realiza una petición HTTP a la API para obtener los datos.
        // Await espera a que llegue la respuesta antes de continuar
        // con la función, sin bloquear el resto de la página.

        // Decisión: uso async y await porque me resulta más fácil leer
        // el código en orden y no then porque tendría que encadenar funciones.
        const respuesta = await fetch("https://api.tvmaze.com/shows?page=0")

        // Ok devuelve true si la respuesta HTTP es correcta (200-299).
        // El ! significa que comprobamos lo contrario.
        if (!respuesta.ok) {

            // Throw nos permite lanzar un error manualmente
            // para que lo recoja el catch.
            throw new Error("Error al cargar las series")

        }

        // Json convierte el contenido JSON de la respuesta en datos
        // de JavaScript, en este caso un array de objetos.
        // Usamos await porque esta operación también es asíncrona.
        peliculas = await respuesta.json()

        peliculasFiltro = peliculas

        // Una vez tenemos las películas generamos los géneros.
        cargarGeneros()

        // Aplicamos los filtros y renderizamos las tarjetas.
        filtrar()

    } catch (error) {

        // Catch recoge los errores que se producen dentro del try.

        // Decisión: muestro un mensaje en el catálogo y no solo en consola
        // porque el usuario necesita saber que ha ocurrido un error.
        catalogo.innerHTML = "<h3>Error al cargar las series</h3>"

        console.log(error)

    }

}

