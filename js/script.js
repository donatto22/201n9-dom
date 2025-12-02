// usamos querySelector para obtener
// algun elemento y sus propiedades
// - Obtiene la primera coincidencia
// console.log(document.querySelector('p').innerText)
// console.log(document.querySelector('#especial').innerText)
// console.log(document.getElementById('especial').innerText)
//console.log(document.querySelector('.clase').innerText)

// usamos querySelectorAll para obtener todos
// los elementos que coincidan con nuestro elemento
// console.log(document.querySelectorAll('.clase'))
// document.getElementsByClassName('clase')

// ahora vamos a crear elementos
// const elemento = document.createElement('strong')
// elemento.innerText = 'Este es un nuevo texto'
// obteniendo al body que es donde pondremos
// el elemento que acabamos de crear}

// const lista = document.createElement("ul");
// const itemUno = document.createElement("li");
// const itemDos = document.createElement("li");
// const itemTres = document.createElement("li");
// itemUno.textContent = "Tarea 1"
// itemDos.textContent = "Tarea 2"
// itemTres.textContent = "Tarea 3"
// lista.appendChild(itemUno)
// lista.appendChild(itemDos)
// lista.appendChild(itemTres)

// document.body.appendChild(lista)

// obteniendo el valor de un input de un formulario
const input = document.querySelector('#input')

const boton = document.getElementById('boton')

boton.addEventListener('click', () => {
    // mostramos los que hemos escrito en el input
    // usamos input.value para obtener lo que hemos escrito en el input
    document.body.classList.toggle('darkmode')
})

// agregando estilos - forma 1, estilos manuales
document.getElementById('boton').style = 'color: pink; background-color: crimson; border: 0; border-radius: 4px; padding: .4em 1em;'
// agregando estilos - forma 2, estilos ya creados en tu archivo css
// add agrega una clase (puedes agregar varias)
// remove elimina una clase
// toggle (agrega una clase si es que no la tiene, y la elimina si ya la tiene)