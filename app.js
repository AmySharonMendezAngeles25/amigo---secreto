// El principal objetivo de este desafio es fortalecer tus habilidades en logica de programacion. Aqui deberas desarrolar la logica para resolver el problema.
let amigos = [];

nuevosAmigos = document.getElementById("amigo");


function agregarAmigo() {
    nuevoAmigo = nuevosAmigos.value;
    if (nuevoAmigo !== ""){
        amigos.push(nuevoAmigo);
        //limpiar campo
        nuevosAmigos.value = "";
        console.log(amigos);
        // Actualizar la lista visual
        mostrarAmigos();
    }else {
        alert("campo vacío")
    }
    return amigos;
}

function mostrarAmigos() {
    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = "";
    
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        listaAmigos.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length > 0){
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[indiceAleatorio];
        document.getElementById("resultado").textContent = amigoSorteado;
    
    }
}