// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let inputAmigo = document.getElementById ('amigo')
let listaAmigos = [];
let ulListaAmigos = document.getElementById ('listaAmigos');
let ulResultado = document.getElementById ('resultado');


function agregarAmigo() {
    if(inputAmigo.value == ''){
    alert('Por favor, ingrese un nombre válido.');
        return;
    }
    listaAmigos.push(inputAmigo.value);
    //?ulListaAmigos.innerHTML = ulListaAmigos.innerHTML + inputAmigo.value;
    ulListaAmigos.innerHTML += `<li>${inputAmigo.value}</li>`;
    inputAmigo.value = '';  //limpiar el input después de agregar un nombre
        console.log(listaAmigos)
}


function sortearAmigo() {
    if(listaAmigos.length == 0) {
    alert('No hay amigos en la lista para sortear');
        return;
    }
    let random = Math.floor(Math.random() * listaAmigos.length);
    let amigoSecreto = listaAmigos[random];
    ulResultado.innerHTML += `<li>El amigo secreto es: ${amigoSecreto}</li>`;
    
}
