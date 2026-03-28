document.addEventListener("DOMContentLoaded", function(){

window.mostrar = function(id){
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("oculto"));
    document.getElementById(id).classList.remove("oculto");
}

let datos = [];

document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let casco = document.getElementById("casco").value;

    datos.push({nombre, casco});

    document.getElementById("mensaje").textContent = "Gracias " + nombre;

    actualizar();
});

function actualizar(){
    document.getElementById("total").textContent = datos.length;

    let sinCasco = datos.filter(d => d.casco === "No usa casco").length;
    document.getElementById("sinCasco").textContent = sinCasco;
}

/* JUEGO */
let preguntas = [
    "¿Conducir sin casco?",
    "¿Exceso de velocidad?",
    "¿Sobrecupo?"
];

let actual = 0;
let puntos = 0;

function cargarPregunta(){
    document.getElementById("pregunta").textContent = preguntas[actual];
}

window.respuesta = function(tipo){
    if(tipo === "bien"){
        puntos++;
    }

    actual++;

    if(actual >= preguntas.length){
        document.getElementById("puntos").textContent = "Resultado: " + puntos;
    } else {
        cargarPregunta();
    }
}

cargarPregunta();

});